import type {
  PracticeQuestion,
  SubjectCode,
  SyllabusChapter,
} from '../types/syllabus';
import { PRACTICE_QUESTION_BANK } from '../data/practiceBank';
import { PRACTICE_QUESTION_BANK_0606 } from '../data/practiceBank0606';
import { generateMockExamQuestions } from './questionGenerator';
import { generate0606MockQuestions } from './questionGenerator0606';

export type PracticeMethodId = 'blank-solve' | 'pyramid-build' | 'retrieval-48h';
export type ScratchpadPaperPattern = 'grid' | 'dots' | 'blank';
export type SelfAuditOutcome = 'mastered' | 'slip' | 'gap';
export type PyramidTierNumber = 1 | 2 | 3;
export type PyramidTierStatus = 'locked' | 'active' | 'mastered';
export type RetrievalItemBucket = 'due' | 'cooling' | 'retained';

export const HOUR_MS = 60 * 60 * 1000;
export const FORTY_EIGHT_HOURS_MS = 48 * HOUR_MS;
export const SEVEN_DAYS_MS = 7 * 24 * HOUR_MS;

export const PRACTICE_WORKSPACE_STORAGE_KEY = 'rifkis_practice_session_workspace_v1';
export const PYRAMID_PROGRESS_STORAGE_KEY = 'rifkis_pyramid_build_progress_v1';
export const RETRIEVAL_48H_STORAGE_KEY = 'rifkis_48h_retrieval_store_v1';
export const PRACTICE_TUTORIAL_SEEN_STORAGE_KEY = 'rifkis_practice_session_tutorial_seen_v1';

export interface DoingMathPrompts {
  knownsPlaceholder: string;
  strategyPrompt: string;
  strategyTags: string[];
  reflectionPrompt: string;
}

export interface BlankSolveProblem {
  question: PracticeQuestion;
  signature: string;
  wasMcqMasked: boolean;
  answerHint: string;
  prompts: DoingMathPrompts;
}

export interface PyramidTierCard {
  tier: PyramidTierNumber;
  label: string;
  subtitle: string;
  reasoningFocus: string;
  question: PracticeQuestion;
  signature: string;
  status: PyramidTierStatus;
}

export interface ChapterPyramidProgress {
  masteredTiers: PyramidTierNumber[];
  freeAscentUnlocked: boolean;
  diagnosticDropToTier: PyramidTierNumber | null;
  lastUpdatedAt: string;
}

export type PyramidProgressMap = Record<string, ChapterPyramidProgress>;

export interface RetrievalItemRecord {
  id: string; // `${subject}:${topicId}`
  subject: SubjectCode;
  chapterId: number;
  topicId: string;
  topicTitle: string;
  lastQuestionPrompt: string;
  lastSourceRef: string;
  lastPracticedAtMs: number;
  dueAtMs: number;
  cycle: 1 | 2 | 3; // 1: awaiting 48h check, 2: passed 48h check (7d check), 3: retained mastery
  lastOutcome: SelfAuditOutcome;
  attemptCount: number;
  lastReasoningNote: string;
}

export interface RetrievalStoreState {
  version: 1;
  simulatedOffsetMs: number;
  items: RetrievalItemRecord[];
}

export interface RetrievalClassification {
  bucket: RetrievalItemBucket;
  remainingMs: number;
  overdueMs: number;
  countdownLabel: string;
  statusLabel: string;
}

export interface PracticeWorkspacePrefs {
  method: PracticeMethodId;
  paperPattern: ScratchpadPaperPattern;
  chapterBySubject: Record<SubjectCode, number>;
  topicBySubject: Record<SubjectCode, string | 'all'>;
}

export function getPyramidChapterKey(subject: SubjectCode, chapterId: number): string {
  return `${subject}:ch:${chapterId}`;
}

export function getRetrievalItemId(subject: SubjectCode, topicId: string): string {
  return `${subject}:${topicId}`;
}

export function buildDoingMathPrompts(
  question: Pick<PracticeQuestion, 'chapterId' | 'topicId' | 'topicTitle' | 'paperType'>,
  subject: SubjectCode
): DoingMathPrompts {
  const titleLower = `${question.topicTitle}`.toLowerCase();

  if (
    titleLower.includes('trig') ||
    titleLower.includes('circle') ||
    titleLower.includes('geometry') ||
    titleLower.includes('mensuration') ||
    titleLower.includes('vector') ||
    titleLower.includes('radian') ||
    titleLower.includes('bearing')
  ) {
    return {
      knownsPlaceholder:
        'List given lengths, angles, units, domain constraints, and what quantity you need to find...',
      strategyPrompt:
        'Which sketch or geometric theorem bridges the given data to the target?',
      strategyTags: [
        'Sketch Labelled Diagram',
        'Angle / Theorem Link',
        'Select Exact Formula',
        'Check Units & Deg/Rad',
      ],
      reflectionPrompt:
        'Were your initial sketch and theorem choice sound without guessing values?',
    };
  }

  if (
    titleLower.includes('different') ||
    titleLower.includes('integrat') ||
    titleLower.includes('calculus') ||
    titleLower.includes('kinematic') ||
    titleLower.includes('function') ||
    titleLower.includes('quadratic') ||
    titleLower.includes('logarithm') ||
    titleLower.includes('polynomial')
  ) {
    return {
      knownsPlaceholder:
        'Write down the initial function/expression, domain, boundary conditions, and goal...',
      strategyPrompt:
        'Which algebraic rewrite or calculus rule comes first, and why?',
      strategyTags: [
        'Check Domain & Bounds',
        'Rewrite Algebraic Form',
        subject === '0606' ? 'Chain / Product Rule' : 'Factorise / Complete Square',
        'Back-Substitute & Verify',
      ],
      reflectionPrompt:
        'Where did the algebraic form change? Verify every equivalence step is valid.',
    };
  }

  if (
    titleLower.includes('probab') ||
    titleLower.includes('stat') ||
    titleLower.includes('permutation') ||
    titleLower.includes('combination') ||
    titleLower.includes('histogram') ||
    titleLower.includes('cumulative')
  ) {
    return {
      knownsPlaceholder:
        'Identify the sample space, class widths/frequencies, or replacement/independence conditions...',
      strategyPrompt:
        'Which visual representation prevents counting slips (tree, Venn, table, or cases)?',
      strategyTags: [
        'Draw Tree / Case Table',
        'Check With / Without Replacement',
        'Complement (1 - P)',
        'Check Total Probability = 1',
      ],
      reflectionPrompt:
        'Are all cases mutually exclusive with zero double-counting?',
    };
  }

  return {
    knownsPlaceholder:
      'Write key given values from the question, what you are solving for, and required accuracy/units...',
    strategyPrompt:
      'What mathematical principle connects the given information to the final result?',
    strategyTags: [
      'Form Equation / Model',
      question.paperType === 'Non-Calculator'
        ? 'Exact Non-Calculator Work'
        : 'Estimate Reasonable Range',
      'Break Into Sub-Steps',
      'Sanity-Check Result',
    ],
    reflectionPrompt:
      'Why does your chosen method work here, and what is the common exam trap?',
  };
}

function getPoolForSubject(
  subject: SubjectCode,
  chapterId?: number | 'all',
  topicId?: string,
  attemptNumber = 1,
  avoidSignatures?: Set<string>
): { questions: PracticeQuestion[]; signatures: string[] } {
  if (subject === '0606') {
    const generated = generate0606MockQuestions({
      mode: 'topical',
      attemptNumber,
      chapterId: chapterId ?? 'all',
      topicId: topicId && topicId !== 'all' ? topicId : undefined,
      avoidSignatures,
    });
    const bankFiltered = PRACTICE_QUESTION_BANK_0606.filter((q) => {
      if (topicId && topicId !== 'all') return q.topicId === topicId;
      if (typeof chapterId === 'number') return q.chapterId === chapterId;
      return true;
    });
    const mergedQuestions = [...generated.questions];
    const mergedSignatures = [...generated.signatures];
    for (const q of bankFiltered) {
      const sig = `bank:${q.id}`;
      if (!mergedQuestions.some((existing) => existing.id.startsWith(q.id))) {
        mergedQuestions.push({ ...q, id: `${q.id}-v${attemptNumber}` });
        mergedSignatures.push(sig);
      }
    }
    return { questions: mergedQuestions, signatures: mergedSignatures };
  }

  const generated = generateMockExamQuestions({
    mode: 'topical',
    attemptNumber,
    chapterId: chapterId ?? 'all',
    topicId: topicId && topicId !== 'all' ? topicId : undefined,
    avoidSignatures,
  });

  const bankFiltered = PRACTICE_QUESTION_BANK.filter((q) => {
    if (topicId && topicId !== 'all') return q.topicId === topicId;
    if (typeof chapterId === 'number') return q.chapterId === chapterId;
    return true;
  });

  const mergedQuestions = [...generated.questions];
  const mergedSignatures = [...generated.signatures];
  for (const q of bankFiltered) {
    const sig = `bank:${q.id}`;
    if (!mergedQuestions.some((existing) => existing.id.startsWith(q.id))) {
      mergedQuestions.push({ ...q, id: `${q.id}-v${attemptNumber}` });
      mergedSignatures.push(sig);
    }
  }
  return { questions: mergedQuestions, signatures: mergedSignatures };
}

export function buildBlankSolveProblem(params: {
  subject: SubjectCode;
  chapterId?: number | 'all';
  topicId?: string;
  attemptNumber?: number;
  avoidSignatures?: Set<string>;
}): BlankSolveProblem {
  const {
    subject,
    chapterId = 'all',
    topicId,
    attemptNumber = 1,
    avoidSignatures,
  } = params;

  const { questions, signatures } = getPoolForSubject(
    subject,
    chapterId,
    topicId,
    attemptNumber,
    avoidSignatures
  );

  // Prefer open derivation / multi-mark questions over short MCQs when available
  const openCandidates: Array<{ q: PracticeQuestion; sig: string }> = [];
  const allCandidates: Array<{ q: PracticeQuestion; sig: string }> = [];

  questions.forEach((q, idx) => {
    const sig = signatures[idx] ?? `item:${q.id}`;
    const entry = { q, sig };
    allCandidates.push(entry);
    if (q.questionType !== 'mcq') {
      openCandidates.push(entry);
    }
  });

  const prioritized = openCandidates.length > 0 ? openCandidates : allCandidates;
  const pickIndex =
    prioritized.length > 0
      ? Math.abs((attemptNumber - 1) % prioritized.length)
      : 0;
  const chosen = prioritized[pickIndex] ?? allCandidates[0];

  const fallbackQuestion =
    subject === '0606'
      ? PRACTICE_QUESTION_BANK_0606[0]
      : PRACTICE_QUESTION_BANK[0];
  const rawQuestion = chosen?.q ?? fallbackQuestion;
  const signature = chosen?.sig ?? `fallback:${rawQuestion.id}`;
  const wasMcqMasked = rawQuestion.questionType === 'mcq';

  // If the question phrasing asks to identify a value among candidates (e.g. "Which value..."),
  // append the candidates as unshuffled neutral items to evaluate so the question stays self-contained.
  const needsCandidateList =
    wasMcqMasked &&
    Array.isArray(rawQuestion.options) &&
    rawQuestion.options.length > 0 &&
    /\bwhich\b/i.test(rawQuestion.question);

  // In Blank Solve, mask MCQ radio selection so the student reasons from first principles first
  const question: PracticeQuestion = wasMcqMasked
    ? {
        ...rawQuestion,
        question: needsCandidateList
          ? `${rawQuestion.question} (Candidates: ${rawQuestion.options!.join(' ; ')})`
          : rawQuestion.question,
        questionType: 'text',
        options: undefined,
      }
    : rawQuestion;

  const answerHint =
    rawQuestion.unit
      ? `Final value (unit: ${rawQuestion.unit})`
      : typeof rawQuestion.numericAnswer === 'number'
        ? 'Number or fraction (e.g. 7.5 or 15/2)'
        : 'Concise expression or final value';

  return {
    question,
    signature,
    wasMcqMasked,
    answerHint,
    prompts: buildDoingMathPrompts(question, subject),
  };
}

export function classifyQuestionPyramidTier(
  question: Pick<PracticeQuestion, 'marks' | 'tier' | 'questionType' | 'markScheme'>
): PyramidTierNumber {
  const schemeSteps = question.markScheme?.length ?? 1;
  if (question.marks >= 4 || schemeSteps >= 4) {
    return 3;
  }
  if (question.marks === 3 || (question.marks === 2 && question.tier === 'Extended' && question.questionType !== 'mcq')) {
    return 2;
  }
  return 1;
}

const PYRAMID_TIER_META: Record<
  PyramidTierNumber,
  { label: string; subtitle: string; reasoningFocus: string }
> = {
  1: {
    label: 'Tier 1 · Base Concept',
    subtitle: 'Core definitions, initial setup & pure intuition',
    reasoningFocus: 'Lock in the underlying definition and variable setup before computing.',
  },
  2: {
    label: 'Tier 2 · Connected Method',
    subtitle: 'Linking 2–3 exam techniques smoothly',
    reasoningFocus: 'Chain intermediate methods cleanly and keep algebraic/numeric working exact.',
  },
  3: {
    label: 'Tier 3 · Peak Synthesis',
    subtitle: 'Multi-concept reasoning, proof & boundary traps',
    reasoningFocus: 'Justify domain restrictions, full modelling assumptions, and check reasonableness.',
  },
};

export function buildChapterPyramidSet(params: {
  subject: SubjectCode;
  syllabus: SyllabusChapter[];
  chapterId: number;
  attemptNumber?: number;
  progress?: ChapterPyramidProgress;
}): PyramidTierCard[] {
  const { subject, syllabus, chapterId, attemptNumber = 1, progress } = params;
  const chapter = syllabus.find((c) => c.id === chapterId) ?? syllabus[0];
  const effectiveChapterId = chapter?.id ?? chapterId;

  const poolRes = getPoolForSubject(subject, effectiveChapterId, 'all', attemptNumber);
  const poolWithSigs = poolRes.questions.map((q, idx) => ({
    q,
    sig: poolRes.signatures[idx] ?? `pyr:${q.id}`,
    naturalTier: classifyQuestionPyramidTier(q),
  }));

  // Guarantee fallback items from subject pool if a narrow chapter has fewer than 3 distinct entries
  if (poolWithSigs.length < 3) {
    const globalRes = getPoolForSubject(subject, 'all', 'all', attemptNumber + 7);
    globalRes.questions.forEach((q, idx) => {
      if (!poolWithSigs.some((p) => p.q.id === q.id)) {
        poolWithSigs.push({
          q,
          sig: globalRes.signatures[idx] ?? `pyr-global:${q.id}`,
          naturalTier: classifyQuestionPyramidTier(q),
        });
      }
    });
  }

  // Sort non-MCQ derivation/numeric items before MCQs, then ascending marks -> Base to Peak gradient
  const sorted = [...poolWithSigs].sort((a, b) => {
    const aMcq = a.q.questionType === 'mcq' ? 1 : 0;
    const bMcq = b.q.questionType === 'mcq' ? 1 : 0;
    if (aMcq !== bMcq) return aMcq - bMcq;
    if (a.naturalTier !== b.naturalTier) return a.naturalTier - b.naturalTier;
    if (a.q.marks !== b.q.marks) return a.q.marks - b.q.marks;
    return (a.q.markScheme?.length ?? 1) - (b.q.markScheme?.length ?? 1);
  });

  const usedIds = new Set<string>();
  const pickForTier = (targetTier: PyramidTierNumber): { q: PracticeQuestion; sig: string } => {
    const exactOpen = sorted.find(
      (item) =>
        item.naturalTier === targetTier &&
        item.q.questionType !== 'mcq' &&
        !usedIds.has(item.q.id)
    );
    if (exactOpen) {
      usedIds.add(exactOpen.q.id);
      return { q: exactOpen.q, sig: exactOpen.sig };
    }
    const exactMatch = sorted.find(
      (item) => item.naturalTier === targetTier && !usedIds.has(item.q.id)
    );
    if (exactMatch) {
      usedIds.add(exactMatch.q.id);
      return { q: exactMatch.q, sig: exactMatch.sig };
    }
    const orderedSearch =
      targetTier === 3 ? [...sorted].reverse() : sorted;
    const unusedFallback = orderedSearch.find((item) => !usedIds.has(item.q.id));
    if (unusedFallback) {
      usedIds.add(unusedFallback.q.id);
      return { q: unusedFallback.q, sig: unusedFallback.sig };
    }
    const backup = sorted[Math.min(targetTier - 1, sorted.length - 1)] ?? sorted[0];
    return { q: backup.q, sig: backup.sig };
  };

  const masteredSet = new Set<PyramidTierNumber>(progress?.masteredTiers ?? []);
  const freeUnlock = Boolean(progress?.freeAscentUnlocked);

  const resolveStatus = (tier: PyramidTierNumber): PyramidTierStatus => {
    if (masteredSet.has(tier)) return 'mastered';
    if (tier === 1 || freeUnlock) return 'active';
    if (tier === 2) return masteredSet.has(1) ? 'active' : 'locked';
    return masteredSet.has(2) ? 'active' : 'locked';
  };

  const tiers: PyramidTierNumber[] = [1, 2, 3];
  return tiers.map((tier) => {
    const picked = pickForTier(tier);
    const meta = PYRAMID_TIER_META[tier];
    const isMcq = picked.q.questionType === 'mcq';
    const needsCandidates =
      isMcq &&
      Array.isArray(picked.q.options) &&
      picked.q.options.length > 0 &&
      /\bwhich\b/i.test(picked.q.question);
    const question: PracticeQuestion = isMcq
      ? {
          ...picked.q,
          question: needsCandidates
            ? `${picked.q.question} (Candidates: ${picked.q.options!.join(' ; ')})`
            : picked.q.question,
          questionType: 'text',
          options: undefined,
        }
      : picked.q;
    return {
      tier,
      label: meta.label,
      subtitle: meta.subtitle,
      reasoningFocus: meta.reasoningFocus,
      question,
      signature: picked.sig,
      status: resolveStatus(tier),
    };
  });
}

export function createEmptyChapterPyramidProgress(): ChapterPyramidProgress {
  return {
    masteredTiers: [],
    freeAscentUnlocked: false,
    diagnosticDropToTier: null,
    lastUpdatedAt: new Date(0).toISOString(),
  };
}

export function applyPyramidTierResult(params: {
  progressMap: PyramidProgressMap;
  subject: SubjectCode;
  chapterId: number;
  tier: PyramidTierNumber;
  outcome: SelfAuditOutcome;
  nowIso?: string;
}): PyramidProgressMap {
  const {
    progressMap,
    subject,
    chapterId,
    tier,
    outcome,
    nowIso = new Date().toISOString(),
  } = params;
  const key = getPyramidChapterKey(subject, chapterId);
  const current = progressMap[key] ?? createEmptyChapterPyramidProgress();
  const nextMastered = new Set<PyramidTierNumber>(current.masteredTiers);
  let diagnosticDropToTier: PyramidTierNumber | null = null;

  if (outcome === 'mastered' || outcome === 'slip') {
    nextMastered.add(tier);
    diagnosticDropToTier = null;
  } else {
    // 'gap' on Tier 2/3 prompts a structured step down to reinforce the underlying tier
    diagnosticDropToTier = tier > 1 ? ((tier - 1) as PyramidTierNumber) : 1;
  }

  return {
    ...progressMap,
    [key]: {
      ...current,
      masteredTiers: Array.from(nextMastered).sort((a, b) => a - b) as PyramidTierNumber[],
      diagnosticDropToTier,
      lastUpdatedAt: nowIso,
    },
  };
}

export function togglePyramidFreeAscent(params: {
  progressMap: PyramidProgressMap;
  subject: SubjectCode;
  chapterId: number;
  unlocked: boolean;
}): PyramidProgressMap {
  const { progressMap, subject, chapterId, unlocked } = params;
  const key = getPyramidChapterKey(subject, chapterId);
  const current = progressMap[key] ?? createEmptyChapterPyramidProgress();
  return {
    ...progressMap,
    [key]: {
      ...current,
      freeAscentUnlocked: unlocked,
      lastUpdatedAt: new Date().toISOString(),
    },
  };
}

export function createDefaultRetrievalStore(): RetrievalStoreState {
  return {
    version: 1,
    simulatedOffsetMs: 0,
    items: [],
  };
}

export function getEffectiveNowMs(
  store: Pick<RetrievalStoreState, 'simulatedOffsetMs'>,
  realNowMs: number = Date.now()
): number {
  const offset = Number.isFinite(store.simulatedOffsetMs) ? store.simulatedOffsetMs : 0;
  return realNowMs + offset;
}

export function formatDurationCompact(ms: number): string {
  const safeSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(safeSeconds / 86400);
  const hours = Math.floor((safeSeconds % 86400) / 3600);
  const mins = Math.floor((safeSeconds % 3600) / 60);
  const secs = safeSeconds % 60;
  if (days > 0) {
    return `${days}d ${String(hours).padStart(2, '0')}h`;
  }
  return `${String(hours).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function classifyRetrievalItem(
  item: Pick<RetrievalItemRecord, 'dueAtMs' | 'cycle'>,
  effectiveNowMs: number
): RetrievalClassification {
  if (item.cycle >= 3) {
    return {
      bucket: 'retained',
      remainingMs: 0,
      overdueMs: 0,
      countdownLabel: 'Retained',
      statusLabel: 'Retained (Passed 48h + Review)',
    };
  }

  const diff = item.dueAtMs - effectiveNowMs;
  if (diff <= 0) {
    const overdueMs = Math.abs(diff);
    return {
      bucket: 'due',
      remainingMs: 0,
      overdueMs,
      countdownLabel: 'Ready to retest',
      statusLabel:
        item.cycle === 2
          ? 'Due Now · 7-Day Reinforcement Check'
          : 'Due Now · 48-Hour Rule Reached',
    };
  }

  if (item.cycle === 2) {
    return {
      bucket: 'retained',
      remainingMs: diff,
      overdueMs: 0,
      countdownLabel: formatDurationCompact(diff),
      statusLabel: 'Passed 48h · Next check in ' + formatDurationCompact(diff),
    };
  }

  return {
    bucket: 'cooling',
    remainingMs: diff,
    overdueMs: 0,
    countdownLabel: formatDurationCompact(diff),
    statusLabel: `Cooling down (48h) · ${formatDurationCompact(diff)}`,
  };
}

export function scheduleTopicFor48hRetrieval(
  store: RetrievalStoreState,
  params: {
    subject: SubjectCode;
    chapterId: number;
    topicId: string;
    topicTitle: string;
    questionPrompt: string;
    sourceRef: string;
    outcome: SelfAuditOutcome;
    reasoningNote?: string;
  },
  realNowMs: number = Date.now()
): RetrievalStoreState {
  const nowMs = getEffectiveNowMs(store, realNowMs);
  const id = getRetrievalItemId(params.subject, params.topicId);
  const existing = store.items.find((it) => it.id === id);

  const nextRecord: RetrievalItemRecord = {
    id,
    subject: params.subject,
    chapterId: params.chapterId,
    topicId: params.topicId,
    topicTitle: params.topicTitle,
    lastQuestionPrompt: params.questionPrompt,
    lastSourceRef: params.sourceRef,
    lastPracticedAtMs: nowMs,
    dueAtMs: nowMs + FORTY_EIGHT_HOURS_MS,
    cycle: 1,
    lastOutcome: params.outcome,
    attemptCount: (existing?.attemptCount ?? 0) + 1,
    lastReasoningNote: (params.reasoningNote ?? existing?.lastReasoningNote ?? '').trim(),
  };

  return {
    ...store,
    items: [nextRecord, ...store.items.filter((it) => it.id !== id)],
  };
}

export function complete48hRetrievalAttempt(
  store: RetrievalStoreState,
  params: {
    subject: SubjectCode;
    topicId: string;
    topicTitle?: string;
    chapterId?: number;
    questionPrompt?: string;
    sourceRef?: string;
    outcome: SelfAuditOutcome;
    reasoningNote?: string;
  },
  realNowMs: number = Date.now()
): RetrievalStoreState {
  const nowMs = getEffectiveNowMs(store, realNowMs);
  const id = getRetrievalItemId(params.subject, params.topicId);
  const existing = store.items.find((it) => it.id === id);

  if (!existing) {
    return scheduleTopicFor48hRetrieval(
      store,
      {
        subject: params.subject,
        chapterId: params.chapterId ?? (Number(params.topicId.split('.')[0]) || 1),
        topicId: params.topicId,
        topicTitle: params.topicTitle ?? `Topic ${params.topicId}`,
        questionPrompt: params.questionPrompt ?? '',
        sourceRef: params.sourceRef ?? '',
        outcome: params.outcome,
        reasoningNote: params.reasoningNote,
      },
      realNowMs
    );
  }

  let nextCycle: 1 | 2 | 3 = 1;
  let nextDueAtMs = nowMs + FORTY_EIGHT_HOURS_MS;

  if (params.outcome === 'mastered') {
    if (existing.cycle === 1) {
      nextCycle = 2;
      nextDueAtMs = nowMs + SEVEN_DAYS_MS;
    } else {
      nextCycle = 3;
      nextDueAtMs = nowMs + SEVEN_DAYS_MS * 2;
    }
  } else {
    // Arithmetic slip or concept gap -> consolidate and re-check in another 48h
    nextCycle = 1;
    nextDueAtMs = nowMs + FORTY_EIGHT_HOURS_MS;
  }

  const updated: RetrievalItemRecord = {
    ...existing,
    lastQuestionPrompt: params.questionPrompt ?? existing.lastQuestionPrompt,
    lastSourceRef: params.sourceRef ?? existing.lastSourceRef,
    lastPracticedAtMs: nowMs,
    dueAtMs: nextDueAtMs,
    cycle: nextCycle,
    lastOutcome: params.outcome,
    attemptCount: existing.attemptCount + 1,
    lastReasoningNote: (params.reasoningNote ?? existing.lastReasoningNote).trim(),
  };

  return {
    ...store,
    items: [updated, ...store.items.filter((it) => it.id !== id)],
  };
}

export function removeRetrievalItem(
  store: RetrievalStoreState,
  itemId: string
): RetrievalStoreState {
  return {
    ...store,
    items: store.items.filter((it) => it.id !== itemId),
  };
}

export function advanceSimulatedClockHours(
  store: RetrievalStoreState,
  hours = 48
): RetrievalStoreState {
  const delta = Number.isFinite(hours) ? hours * HOUR_MS : FORTY_EIGHT_HOURS_MS;
  return {
    ...store,
    simulatedOffsetMs: Math.max(0, store.simulatedOffsetMs + delta),
  };
}

export function resetSimulatedClock(store: RetrievalStoreState): RetrievalStoreState {
  return {
    ...store,
    simulatedOffsetMs: 0,
  };
}

export function buildRetrievalSummaryCounts(
  store: RetrievalStoreState,
  subject: SubjectCode,
  realNowMs: number = Date.now()
): { dueCount: number; coolingCount: number; retainedCount: number; totalCount: number } {
  const effectiveNowMs = getEffectiveNowMs(store, realNowMs);
  const subjectItems = store.items.filter((it) => it.subject === subject);
  let dueCount = 0;
  let coolingCount = 0;
  let retainedCount = 0;

  for (const item of subjectItems) {
    const cls = classifyRetrievalItem(item, effectiveNowMs);
    if (cls.bucket === 'due') dueCount += 1;
    else if (cls.bucket === 'cooling') coolingCount += 1;
    else retainedCount += 1;
  }

  return {
    dueCount,
    coolingCount,
    retainedCount,
    totalCount: subjectItems.length,
  };
}

export function loadRetrievalStore(): RetrievalStoreState {
  const fallback = createDefaultRetrievalStore();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(RETRIEVAL_48H_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<RetrievalStoreState>;
    if (!parsed || typeof parsed !== 'object') return fallback;
    const items = Array.isArray(parsed.items)
      ? parsed.items.filter(
          (it): it is RetrievalItemRecord =>
            Boolean(it) &&
            typeof it === 'object' &&
            typeof it.id === 'string' &&
            (it.subject === '0580' || it.subject === '0606') &&
            typeof it.topicId === 'string' &&
            typeof it.dueAtMs === 'number' &&
            Number.isFinite(it.dueAtMs)
        )
      : [];
    return {
      version: 1,
      simulatedOffsetMs:
        typeof parsed.simulatedOffsetMs === 'number' &&
        Number.isFinite(parsed.simulatedOffsetMs) &&
        parsed.simulatedOffsetMs >= 0
          ? parsed.simulatedOffsetMs
          : 0,
      items,
    };
  } catch {
    return fallback;
  }
}

export function saveRetrievalStore(store: RetrievalStoreState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(RETRIEVAL_48H_STORAGE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota errors
  }
}

export function loadPyramidProgress(): PyramidProgressMap {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PYRAMID_PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const safe: PyramidProgressMap = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (!v || typeof v !== 'object') continue;
      const candidate = v as Partial<ChapterPyramidProgress>;
      const tiers = Array.isArray(candidate.masteredTiers)
        ? candidate.masteredTiers.filter((t): t is PyramidTierNumber => t === 1 || t === 2 || t === 3)
        : [];
      safe[k] = {
        masteredTiers: tiers,
        freeAscentUnlocked: Boolean(candidate.freeAscentUnlocked),
        diagnosticDropToTier:
          candidate.diagnosticDropToTier === 1 ||
          candidate.diagnosticDropToTier === 2 ||
          candidate.diagnosticDropToTier === 3
            ? candidate.diagnosticDropToTier
            : null,
        lastUpdatedAt:
          typeof candidate.lastUpdatedAt === 'string'
            ? candidate.lastUpdatedAt
            : new Date(0).toISOString(),
      };
    }
    return safe;
  } catch {
    return {};
  }
}

export function savePyramidProgress(map: PyramidProgressMap): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PYRAMID_PROGRESS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export function createDefaultWorkspacePrefs(): PracticeWorkspacePrefs {
  return {
    method: 'blank-solve',
    paperPattern: 'dots',
    chapterBySubject: { '0580': 1, '0606': 1 },
    topicBySubject: { '0580': 'all', '0606': 'all' },
  };
}

export function loadPracticeWorkspacePrefs(): PracticeWorkspacePrefs {
  const fallback = createDefaultWorkspacePrefs();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(PRACTICE_WORKSPACE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PracticeWorkspacePrefs>;
    const method: PracticeMethodId =
      parsed.method === 'pyramid-build' ||
      parsed.method === 'retrieval-48h' ||
      parsed.method === 'blank-solve'
        ? parsed.method
        : 'blank-solve';
    const paperPattern: ScratchpadPaperPattern =
      parsed.paperPattern === 'grid' ||
      parsed.paperPattern === 'dots' ||
      parsed.paperPattern === 'blank'
        ? parsed.paperPattern
        : 'dots';
    return {
      method,
      paperPattern,
      chapterBySubject: {
        '0580':
          typeof parsed.chapterBySubject?.['0580'] === 'number'
            ? parsed.chapterBySubject['0580']
            : 1,
        '0606':
          typeof parsed.chapterBySubject?.['0606'] === 'number'
            ? parsed.chapterBySubject['0606']
            : 1,
      },
      topicBySubject: {
        '0580':
          typeof parsed.topicBySubject?.['0580'] === 'string'
            ? parsed.topicBySubject['0580']
            : 'all',
        '0606':
          typeof parsed.topicBySubject?.['0606'] === 'string'
            ? parsed.topicBySubject['0606']
            : 'all',
      },
    };
  } catch {
    return fallback;
  }
}

export function savePracticeWorkspacePrefs(prefs: PracticeWorkspacePrefs): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PRACTICE_WORKSPACE_STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // ignore storage quota errors
  }
}

export function readPracticeTutorialSeen(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(PRACTICE_TUTORIAL_SEEN_STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function writePracticeTutorialSeen(seen: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (seen) {
      window.localStorage.setItem(PRACTICE_TUTORIAL_SEEN_STORAGE_KEY, 'true');
    } else {
      window.localStorage.removeItem(PRACTICE_TUTORIAL_SEEN_STORAGE_KEY);
    }
  } catch {
    // ignore storage quota errors
  }
}
