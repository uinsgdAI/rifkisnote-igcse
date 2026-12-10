import type { SubjectCode, TopicalPaperPack } from '../types/syllabus';
import {
  buildPdfByteCandidateUrls,
  fetchPdfBytesWithFallback,
  hasActiveHighPriorityPdfFetch,
  hasCachedPdfBytes,
  waitForHighPriorityPdfFetches,
} from './pdfAnnotations';

export interface WarmupQueueItem {
  packId: string;
  kind: 'Q' | 'A';
  candidates: string[];
}

function getTopicalPdfBytesUrlInline(rawUrl: string): string {
  const cleanUrl = rawUrl.split('#')[0];
  return `/api/papacambridge/pdf?url=${encodeURIComponent(cleanUrl)}`;
}

/**
 * Queues ONLY Q + A PDFs belonging to the single active topicId.
 * Never preloads the full catalog of topical PDFs automatically.
 */
export function buildTopicalWarmupQueue(
  packs: TopicalPaperPack[],
  activeTopicId?: string
): WarmupQueueItem[] {
  if (!activeTopicId) return [];

  const queue: WarmupQueueItem[] = [];
  const seen = new Set<string>();

  const pushUrl = (packId: string, kind: 'Q' | 'A', url: string) => {
    if (!url || seen.has(url)) return;
    seen.add(url);
    queue.push({
      packId,
      kind,
      candidates: buildPdfByteCandidateUrls(getTopicalPdfBytesUrlInline(url), url),
    });
  };

  for (const pack of packs) {
    if (pack.topicIds.includes(activeTopicId)) {
      pushUrl(pack.id, 'Q', pack.questionsUrl);
      if (pack.answersUrl) {
        pushUrl(pack.id, 'A', pack.answersUrl);
      }
    }
  }

  return queue;
}

export const PDFJS_WARM_ASSETS = [
  '/pdfjs/wasm/openjpeg.wasm',
  '/pdfjs/wasm/openjpeg_nowasm_fallback.js',
  '/pdfjs/wasm/qcms_bg.wasm',
];

let warmupStarted = false;
let warmupPaused = false;
const warmupResumeResolvers: Array<() => void> = [];

export function setBackgroundWarmupPaused(paused: boolean): void {
  warmupPaused = paused;
  if (!paused) {
    while (warmupResumeResolvers.length > 0) {
      const resolve = warmupResumeResolvers.shift();
      resolve?.();
    }
  }
}

export function isBackgroundWarmupPaused(): boolean {
  return warmupPaused;
}

function waitWhileBackgroundWarmupPaused(): Promise<void> {
  if (!warmupPaused) return Promise.resolve();
  return new Promise((resolve) => {
    warmupResumeResolvers.push(resolve);
  });
}

function scheduleIdleWork(task: () => void, timeoutMs: number): () => void {
  if (typeof window === 'undefined') return () => {};
  const win = window as Window & {
    requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    cancelIdleCallback?: (id: number) => void;
  };
  if (typeof win.requestIdleCallback === 'function') {
    const idleId = win.requestIdleCallback(task, { timeout: timeoutMs });
    return () => win.cancelIdleCallback?.(idleId);
  }
  const timer = window.setTimeout(task, timeoutMs);
  return () => window.clearTimeout(timer);
}

function waitIdleDelay(delayMs: number, cancelledRef: () => boolean): Promise<boolean> {
  return new Promise((resolve) => {
    if (cancelledRef()) {
      resolve(false);
      return;
    }
    if (typeof window === 'undefined') {
      resolve(false);
      return;
    }
    let cancelIdle: (() => void) | null = null;
    const timer = window.setTimeout(() => {
      if (cancelledRef()) {
        resolve(false);
        return;
      }
      cancelIdle = scheduleIdleWork(() => {
        resolve(!cancelledRef());
      }, 1500);
    }, delayMs);

    const checkCancelled = () => {
      if (cancelledRef()) {
        window.clearTimeout(timer);
        cancelIdle?.();
        resolve(false);
      }
    };
    void checkCancelled;
  });
}

export function isDataSaverEnabled(): boolean {
  if (typeof navigator === 'undefined') return false;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  if (nav.connection?.saveData) return true;
  const type = nav.connection?.effectiveType;
  return type === 'slow-2g' || type === '2g';
}

export function buildWarmupStagePlan(options: {
  initialView: string;
  activeSubject: SubjectCode;
  dataSaver: boolean;
  online: boolean;
  hasActiveTopic: boolean;
}): {
  prioritySiblingView: 'notes' | 'dashboard';
  otherSubject: SubjectCode;
  shouldWarmPdfEngine: boolean;
  shouldWarmWasmAssets: boolean;
  shouldWarmActiveTopicPdfs: boolean;
} {
  const activeSubject = options.activeSubject === '0606' ? '0606' : '0580';
  const otherSubject: SubjectCode = activeSubject === '0580' ? '0606' : '0580';
  const prioritySiblingView = options.initialView === 'dashboard' ? 'notes' : 'dashboard';
  const allowNetworkExtras = options.online && !options.dataSaver;

  return {
    prioritySiblingView,
    otherSubject,
    shouldWarmPdfEngine: options.online,
    shouldWarmWasmAssets: allowNetworkExtras,
    shouldWarmActiveTopicPdfs: allowNetworkExtras && options.hasActiveTopic,
  };
}

export function startBackgroundAppWarmup(options: {
  initialView?: string;
  activeSubject?: SubjectCode;
  activeTopicId?: string;
  preloadLightViews: () => Promise<void>;
  preloadPdfEngine?: () => Promise<void>;
  preloadOtherSubject?: (subject: SubjectCode) => Promise<void>;
}): () => void {
  if (typeof window === 'undefined' || warmupStarted) {
    return () => {};
  }
  warmupStarted = true;
  let cancelled = false;
  const isCancelled = () => cancelled;

  // Defer warmup until AFTER initial Dashboard / Study Notes paint + settle (~900ms idle)
  const cancelInitialIdle = scheduleIdleWork(() => {
    void (async () => {
      if (!(await waitIdleDelay(900, isCancelled))) return;

      const plan = buildWarmupStagePlan({
        initialView: options.initialView || 'notes',
        activeSubject: options.activeSubject || '0580',
        dataSaver: isDataSaverEnabled(),
        online: typeof navigator === 'undefined' || navigator.onLine !== false,
        hasActiveTopic: Boolean(options.activeTopicId),
      });

      // Stage 1: Lightweight UI views + sibling syllabus/view chunks (no PDF engine blocking)
      try {
        await options.preloadLightViews();
      } catch {
        // ignore transient UI preload failures
      }
      if (cancelled) return;

      // Quietly warm the other subject syllabus (0580 <-> 0606) during Stage 1->2 transition
      if (options.preloadOtherSubject && !isDataSaverEnabled()) {
        if (!(await waitIdleDelay(450, isCancelled))) return;
        try {
          await options.preloadOtherSubject(plan.otherSubject);
        } catch {
          // ignore
        }
      }

      if (!plan.shouldWarmPdfEngine || cancelled) return;

      // Stage 2: Heavy PDF engine (PastPapersView + 1.27MB pdf.worker + WASM) AFTER UI views are ready
      if (!(await waitIdleDelay(900, isCancelled))) return;
      if (warmupPaused) {
        await waitWhileBackgroundWarmupPaused();
      }
      if (hasActiveHighPriorityPdfFetch()) {
        await waitForHighPriorityPdfFetches();
      }
      if (cancelled) return;

      if (options.preloadPdfEngine) {
        try {
          await options.preloadPdfEngine();
        } catch {
          // ignore
        }
      }

      if (plan.shouldWarmWasmAssets && !cancelled) {
        for (const assetUrl of PDFJS_WARM_ASSETS) {
          if (cancelled) return;
          if (warmupPaused) {
            await waitWhileBackgroundWarmupPaused();
          }
          try {
            await fetch(assetUrl, { cache: 'force-cache' });
          } catch {
            // ignore
          }
        }
      }

      // Stage 3: Active topic Q+A topical PDFs (lowest background priority)
      if (!plan.shouldWarmActiveTopicPdfs || cancelled || !options.activeTopicId) {
        return;
      }
      const activeSubject = options.activeSubject || '0580';
      if (activeSubject !== '0580') {
        return;
      }
      if (!(await waitIdleDelay(600, isCancelled))) return;

      try {
        const { TOPICAL_PAPERS_0580 } = await import('../data/topicalPapers0580');
        if (cancelled) return;
        const queue = buildTopicalWarmupQueue(TOPICAL_PAPERS_0580, options.activeTopicId);
        for (const item of queue) {
          if (cancelled) return;
          if (warmupPaused) {
            await waitWhileBackgroundWarmupPaused();
          }
          if (hasActiveHighPriorityPdfFetch()) {
            await waitForHighPriorityPdfFetches();
          }
          if (cancelled) return;
          try {
            const alreadyCached = await hasCachedPdfBytes(item.candidates);
            if (!alreadyCached && !cancelled && !warmupPaused) {
              await fetchPdfBytesWithFallback(item.candidates, {
                priority: 'background',
              });
            }
          } catch {
            // ignore transient background prefetch errors silently
          }
        }
      } catch {
        // ignore
      }
    })();
  }, 1400);

  return () => {
    cancelled = true;
    cancelInitialIdle();
  };
}
