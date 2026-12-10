export const CHUNK_RECOVERY_STORAGE_KEY = 'rn_chunk_recovery_ts';
export const CHUNK_RECOVERY_COOLDOWN_MS = 15_000;
export const CHUNK_RELOAD_PARAM = '__reload';
const PRESERVED_CACHE_PREFIX = 'rifkisnote-pdf-bytes';

const CHUNK_ERROR_PATTERNS: RegExp[] = [
  /failed to fetch dynamically imported module/i,
  /importing a module script failed/i,
  /error loading dynamically imported module/i,
  /chunkloaderror/i,
  /loading chunk [\w-]+ failed/i,
  /loading css chunk [\w-]+ failed/i,
  /unable to preload css/i,
  /expected a javascript module script/i,
];

function extractErrorText(error: unknown): string {
  if (!error) return '';
  if (typeof error === 'string') return error;
  if (error instanceof Error) {
    return `${error.name || ''} ${error.message || ''}`.trim();
  }
  if (typeof error === 'object') {
    const record = error as { name?: unknown; message?: unknown };
    const name = typeof record.name === 'string' ? record.name : '';
    const message = typeof record.message === 'string' ? record.message : '';
    return `${name} ${message}`.trim();
  }
  return String(error);
}

export function isDynamicChunkLoadError(error: unknown): boolean {
  const text = extractErrorText(error);
  if (!text) return false;
  return CHUNK_ERROR_PATTERNS.some((pattern) => pattern.test(text));
}

export function buildCacheBustedUrl(href: string, nowMs = Date.now()): string {
  try {
    const parsed = new URL(href);
    parsed.searchParams.set(CHUNK_RELOAD_PARAM, String(nowMs));
    return parsed.toString();
  } catch {
    const [base, hash] = href.split('#');
    const sep = base.includes('?') ? '&' : '?';
    return `${base}${sep}${CHUNK_RELOAD_PARAM}=${nowMs}${hash ? `#${hash}` : ''}`;
  }
}

export function stripReloadQueryParam(href: string): string | null {
  try {
    const parsed = new URL(href);
    if (!parsed.searchParams.has(CHUNK_RELOAD_PARAM)) {
      return null;
    }
    parsed.searchParams.delete(CHUNK_RELOAD_PARAM);
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return null;
  }
}

export function shouldAttemptChunkReload(
  nowMs = Date.now(),
  storage?: Pick<Storage, 'getItem' | 'setItem'> | null,
  href?: string
): boolean {
  const targetHref =
    href ?? (typeof window !== 'undefined' ? window.location.href : '');
  if (targetHref) {
    try {
      const urlParam = new URL(targetHref).searchParams.get(CHUNK_RELOAD_PARAM);
      const urlTs = Number(urlParam);
      if (
        Number.isFinite(urlTs) &&
        urlTs > 0 &&
        nowMs - urlTs < CHUNK_RECOVERY_COOLDOWN_MS
      ) {
        return false;
      }
    } catch {
      // ignore invalid URL fallback
    }
  }

  let resolvedStorage = storage;
  if (resolvedStorage === undefined && typeof window !== 'undefined') {
    try {
      resolvedStorage = window.sessionStorage;
    } catch {
      resolvedStorage = null;
    }
  }

  if (resolvedStorage) {
    try {
      const raw = resolvedStorage.getItem(CHUNK_RECOVERY_STORAGE_KEY);
      const lastTs = Number(raw);
      if (
        Number.isFinite(lastTs) &&
        lastTs > 0 &&
        nowMs - lastTs < CHUNK_RECOVERY_COOLDOWN_MS
      ) {
        return false;
      }
      resolvedStorage.setItem(CHUNK_RECOVERY_STORAGE_KEY, String(nowMs));
      return true;
    } catch {
      // fall through when storage quota/access is blocked
    }
  }

  return true;
}

export async function clearNonPdfCachesAndServiceWorkers(): Promise<void> {
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
    } catch {
      // ignore SW unregister failures
    }
  }

  if (typeof caches !== 'undefined') {
    try {
      const cacheNames = await caches.keys();
      await Promise.all(
        cacheNames
          .filter((name) => !name.startsWith(PRESERVED_CACHE_PREFIX))
          .map((name) => caches.delete(name))
      );
    } catch {
      // ignore CacheStorage access failures
    }
  }
}

export async function clearStaleBrowserCachesAndReload(options?: {
  clearAppLocalStorage?: boolean;
}): Promise<void> {
  if (typeof window === 'undefined') return;

  if (options?.clearAppLocalStorage) {
    try {
      const keysToClear: string[] = [];
      for (let i = 0; i < window.localStorage.length; i += 1) {
        const key = window.localStorage.key(i);
        if (
          key &&
          (key.startsWith('rifkis_notes_') ||
            key.startsWith('rifkis_practice_') ||
            key.startsWith('cambridge_') ||
            key.startsWith('pdf_annotator_'))
        ) {
          keysToClear.push(key);
        }
      }
      keysToClear.forEach((key) => window.localStorage.removeItem(key));
    } catch {
      // ignore localStorage access failures
    }

    try {
      window.sessionStorage.removeItem(CHUNK_RECOVERY_STORAGE_KEY);
    } catch {
      // ignore sessionStorage access failures
    }
  }

  await clearNonPdfCachesAndServiceWorkers();

  // Best-effort revalidation request so browser drops any cached index HTML before navigation
  try {
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 1200);
    await fetch(window.location.href, {
      cache: 'reload',
      credentials: 'same-origin',
      signal: controller.signal,
    }).finally(() => {
      window.clearTimeout(timer);
    });
  } catch {
    // proceed directly to cache-busted navigation
  }

  window.location.replace(buildCacheBustedUrl(window.location.href));
}

export function importWithChunkRecovery<T>(
  importer: () => Promise<T>
): Promise<T> {
  return importer().catch((error: unknown) => {
    if (
      typeof window !== 'undefined' &&
      isDynamicChunkLoadError(error) &&
      shouldAttemptChunkReload()
    ) {
      void clearStaleBrowserCachesAndReload();
      return new Promise<T>((_resolve, reject) => {
        window.setTimeout(() => reject(error), 4000);
      });
    }
    throw error;
  });
}
