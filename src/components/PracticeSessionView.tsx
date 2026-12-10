import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  FastForward,
  FileSpreadsheet,
  FileText,
  HelpCircle,
  Layers,
  Lightbulb,
  LineChart,
  Lock,
  PenTool,
  Plus,
  RefreshCw,
  RotateCcw,
  Sparkles,
  Trash2,
} from 'lucide-react';
import type {
  AppRoute,
  PracticeQuestion,
  SubjectCode,
  SyllabusChapter,
  TopicalPaperPack,
} from '../types/syllabus';
import { gradeStudentAnswer } from '../utils/examLogic';
import {
  advanceSimulatedClockHours,
  applyPyramidTierResult,
  buildBlankSolveProblem,
  buildChapterPyramidSet,
  buildDoingMathPrompts,
  buildRetrievalSummaryCounts,
  classifyRetrievalItem,
  complete48hRetrievalAttempt,
  getConceptualQuestions,
  getEffectiveNowMs,
  getPyramidChapterKey,
  getRelatedConceptsForTopic,
  getSubtopicForQuestion,
  getTargetDifficultyForRetrieval,
  loadPracticeWorkspacePrefs,
  loadPyramidProgress,
  loadRetrievalStore,
  readPracticeTutorialSeen,
  removeRetrievalItem,
  resetSimulatedClock,
  savePracticeWorkspacePrefs,
  savePyramidProgress,
  saveRetrievalStore,
  scheduleTopicFor48hRetrieval,
  togglePyramidFreeAscent,
  writePracticeTutorialSeen,
  type BlankDifficultyFilter,
  type ConceptQuestionKind,
  type ConceptualQuestionItem,
  type DifficultyLevel,
  type PracticeMethodId,
  type PracticeSourceFilter,
  type PracticeWorkspacePrefs,
  type PyramidProgressMap,
  type PyramidTierNumber,
  type QuestionOrigin,
  type RetrievalItemRecord,
  type RetrievalStoreState,
  type ScratchpadPaperPattern,
  type SelfAuditOutcome,
} from '../utils/practiceSessionEngine';
import { KaTeXFormula, MathText } from './MathText';
import { MathScratchpadCanvas } from './MathScratchpadCanvas';
import { PracticeMethodTutorialModal } from './PracticeMethodTutorialModal';
import { getActiveSubjectVfxVariant, triggerSakugaBurst } from '../utils/sakugaVfx';

interface PracticeSessionViewProps {
  subject: SubjectCode;
  syllabus: SyllabusChapter[];
  initialMethod?: PracticeMethodId;
  initialTopicId?: string;
  onOpenFormulaSheet: () => void;
  onOpenGraphTool: () => void;
  onFlagWeakTopics?: (topicIds: string[]) => void;
  onClearWeakTopic?: (topicId: string) => void;
  onRecordStudyActivity?: (params: {
    subject: SubjectCode;
    title: string;
    mode: string;
    durationSeconds: number;
    scorePct?: number;
  }) => void;
  onShowToast?: (message: string) => void;
  onNavigate: (route: AppRoute) => void;
}

const AUDIT_OPTIONS: Array<{
  outcome: SelfAuditOutcome;
  label: string;
  detail: string;
  toneClass: string;
}> = [
  {
    outcome: 'mastered',
    label: 'Mastered Independently',
    detail: 'Understood the method reasoning and solved steps accurately',
    toneClass:
      'border-emerald-700 bg-emerald-50 text-emerald-950 hover:bg-emerald-100',
  },
  {
    outcome: 'slip',
    label: 'Right Method, Arithmetic Slip',
    detail: 'Sound strategy; schedule a 48h retrieval check',
    toneClass:
      'border-amber-700 bg-amber-50 text-amber-950 hover:bg-amber-100',
  },
  {
    outcome: 'gap',
    label: 'Still Unsure / Concept Gap',
    detail: 'Needs foundation review & another 48h check',
    toneClass:
      'border-rose-700 bg-rose-50 text-rose-950 hover:bg-rose-100',
  },
];

const ORIGIN_META: Record<
  QuestionOrigin,
  { label: string; badgeClass: string }
> = {
  'topical-paper': {
    label: 'Topical Paper',
    badgeClass: 'border-indigo-200 bg-indigo-50 text-indigo-900',
  },
  'past-paper': {
    label: 'Past Paper',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-900',
  },
  generated: {
    label: 'Generated Variant',
    badgeClass: 'border-teal-200 bg-teal-50 text-teal-900',
  },
  'study-notes': {
    label: 'Study Notes',
    badgeClass: 'border-[var(--sk-line)] bg-[var(--sk-chip)] text-[var(--sk-ink)]',
  },
  'concept-why': {
    label: 'Concept & "Why?"',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-950',
  },
};

const DIFFICULTY_META: Record<
  DifficultyLevel,
  { label: string; badgeClass: string }
> = {
  easy: {
    label: 'Easy Level',
    badgeClass: 'border-emerald-200 bg-emerald-50 text-emerald-900',
  },
  medium: {
    label: 'Medium Level',
    badgeClass: 'border-slate-300 bg-slate-100 text-slate-800',
  },
  challenging: {
    label: 'Challenging Level',
    badgeClass: 'border-rose-200 bg-rose-50 text-rose-900',
  },
};

function formatPlainConceptTitle(raw: string): string {
  return raw
    .replace(/\$/g, '')
    .replace(/\\overrightarrow\{([^}]*)\}/g, '$1')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
    .replace(/\\sqrt\{([^{}]+)\}/g, '√($1)')
    .replace(/\\Delta/g, 'Δ')
    .replace(/\\theta/g, 'θ')
    .replace(/\\sin/g, 'sin')
    .replace(/\\cos/g, 'cos')
    .replace(/\\log_a/g, 'log_a')
    .replace(/\\le/g, '≤')
    .replace(/\\ge/g, '≥')
    .replace(/\\ne/g, '≠')
    .replace(/\\times/g, '×')
    .replace(/\\div/g, '÷')
    .replace(/\^\\circ/g, '°')
    .replace(/\{\}/g, '')
    .replace(/\\,/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export const PracticeSessionView: React.FC<PracticeSessionViewProps> = ({
  subject,
  syllabus,
  initialMethod,
  initialTopicId,
  onOpenFormulaSheet,
  onOpenGraphTool,
  onFlagWeakTopics,
  onClearWeakTopic,
  onRecordStudyActivity,
  onShowToast,
  onNavigate,
}) => {
  const [prefs, setPrefs] = useState<PracticeWorkspacePrefs>(() => {
    const loaded = loadPracticeWorkspacePrefs();
    return {
      ...loaded,
      method: initialMethod ?? loaded.method,
    };
  });

  const [pyramidProgress, setPyramidProgress] = useState<PyramidProgressMap>(() =>
    loadPyramidProgress()
  );
  const [retrievalStore, setRetrievalStore] = useState<RetrievalStoreState>(() =>
    loadRetrievalStore()
  );
  const [tutorialOpen, setTutorialOpen] = useState<boolean>(() => !readPracticeTutorialSeen());

  // Sync initialMethod from URL route changes
  useEffect(() => {
    if (initialMethod && initialMethod !== prefs.method) {
      setPrefs((prev) => ({ ...prev, method: initialMethod }));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMethod]);

  // Sync initialTopicId from URL route changes
  useEffect(() => {
    if (!initialTopicId) return;
    const chNum = Number(initialTopicId.split('.')[0]) || 1;
    setPrefs((prev) => ({
      ...prev,
      chapterBySubject: { ...prev.chapterBySubject, [subject]: chNum },
      topicBySubject: { ...prev.topicBySubject, [subject]: initialTopicId },
    }));
  }, [initialTopicId, subject]);

  useEffect(() => {
    savePracticeWorkspacePrefs(prefs);
  }, [prefs]);

  useEffect(() => {
    savePyramidProgress(pyramidProgress);
  }, [pyramidProgress]);

  useEffect(() => {
    saveRetrievalStore(retrievalStore);
  }, [retrievalStore]);

  // Live 1s ticker so 48h countdowns stay accurate
  const [realNowMs, setRealNowMs] = useState<number>(() => Date.now());
  useEffect(() => {
    const id = window.setInterval(() => setRealNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const activeMethod = prefs.method;
  const activeSourceFilter: PracticeSourceFilter =
    prefs.sourceFilter === 'bank-and-drill' ? 'all' : (prefs.sourceFilter ?? 'all');
  const activeDifficultyFilter: BlankDifficultyFilter = prefs.difficultyFilter ?? 'auto';
  const activeChapterId = prefs.chapterBySubject[subject] ?? syllabus[0]?.id ?? 1;
  const activeTopicId = prefs.topicBySubject[subject] ?? 'all';
  const activeChapter = useMemo(
    () => syllabus.find((c) => c.id === activeChapterId) ?? syllabus[0],
    [syllabus, activeChapterId]
  );

  // Blank Solve state
  const [blankAttempt, setBlankAttempt] = useState(1);
  const [blankFilterChapter, setBlankFilterChapter] = useState<number | 'all'>(() =>
    activeTopicId !== 'all' ? (Number(activeTopicId.split('.')[0]) || activeChapterId) : 'all'
  );

  useEffect(() => {
    if (activeTopicId !== 'all') {
      const chNum = Number(activeTopicId.split('.')[0]);
      if (chNum && syllabus.some((c) => c.id === chNum)) {
        setBlankFilterChapter(chNum);
        return;
      }
    }
    if (blankFilterChapter !== 'all' && !syllabus.some((c) => c.id === blankFilterChapter)) {
      setBlankFilterChapter('all');
    }
  }, [subject, activeTopicId, syllabus, blankFilterChapter]);

  // Pyramid state
  const [pyramidTier, setPyramidTier] = useState<PyramidTierNumber>(1);
  const [pyramidAttempt, setPyramidAttempt] = useState(1);

  // 48h Retrieval challenge state
  const [activeRetrievalItem, setActiveRetrievalItem] = useState<RetrievalItemRecord | null>(null);
  const [retrievalAttempt, setRetrievalAttempt] = useState(1);

  // Concepts & Common "Why?" state
  const [conceptChapterFilter, setConceptChapterFilter] = useState<number | 'all'>('all');
  const [conceptKindFilter, setConceptKindFilter] = useState<'all' | ConceptQuestionKind>('all');
  const [conceptSearch, setConceptSearch] = useState('');
  const [selectedConceptId, setSelectedConceptId] = useState<string | null>(null);
  const [conceptAttemptNote, setConceptAttemptNote] = useState('');
  const [conceptRevealed, setConceptRevealed] = useState(false);
  const [conceptAuditSaved, setConceptAuditSaved] = useState<SelfAuditOutcome | null>(null);

  // Shared active workspace form state (per current question)
  const [knownsText, setKnownsText] = useState('');
  const [strategyText, setStrategyText] = useState('');
  const [answerInput, setAnswerInput] = useState('');
  const [revealed, setRevealed] = useState(false);
  const [auditSaved, setAuditSaved] = useState<SelfAuditOutcome | null>(null);
  const questionStartMsRef = useRef<number>(Date.now());

  const resetWorkingInputs = () => {
    setKnownsText('');
    setStrategyText('');
    setAnswerInput('');
    setRevealed(false);
    setAuditSaved(null);
    questionStartMsRef.current = Date.now();
  };

  const filteredConcepts = useMemo(() => {
    const matches = getConceptualQuestions(subject, {
      chapterId: conceptChapterFilter,
      kind: conceptKindFilter,
      search: conceptSearch,
    });
    if (matches.length > 0) return matches;
    if (conceptChapterFilter !== 'all' || conceptKindFilter !== 'all' || conceptSearch.trim()) {
      return matches;
    }
    return getConceptualQuestions(subject);
  }, [subject, conceptChapterFilter, conceptKindFilter, conceptSearch]);

  const activeConceptIndex = useMemo(() => {
    if (filteredConcepts.length === 0) return 0;
    if (selectedConceptId) {
      const idx = filteredConcepts.findIndex((c) => c.id === selectedConceptId);
      if (idx >= 0) return idx;
    }
    return 0;
  }, [filteredConcepts, selectedConceptId]);

  const activeConcept: ConceptualQuestionItem | null =
    filteredConcepts[activeConceptIndex] ?? null;

  useEffect(() => {
    setConceptAttemptNote('');
    setConceptRevealed(false);
    setConceptAuditSaved(null);
    questionStartMsRef.current = Date.now();
  }, [activeConcept?.id]);

  // Reset concept chapter filter cleanly if switching between 0580 and 0606
  useEffect(() => {
    if (
      conceptChapterFilter !== 'all' &&
      !syllabus.some((c) => c.id === conceptChapterFilter)
    ) {
      setConceptChapterFilter('all');
    }
    setSelectedConceptId(null);
  }, [subject, syllabus, conceptChapterFilter]);

  // Current chapter pyramid data
  const pyramidKey = getPyramidChapterKey(subject, activeChapter?.id ?? 1);
  const currentChapterPyramidProgress = pyramidProgress[pyramidKey];

  const pyramidCards = useMemo(
    () =>
      buildChapterPyramidSet({
        subject,
        syllabus,
        chapterId: activeChapter?.id ?? 1,
        attemptNumber: pyramidAttempt,
        progress: currentChapterPyramidProgress,
      }),
    [subject, syllabus, activeChapter?.id, pyramidAttempt, currentChapterPyramidProgress]
  );

  // Auto-select highest unlocked non-mastered tier when switching chapters
  useEffect(() => {
    const firstActive = pyramidCards.find((c) => c.status === 'active');
    if (firstActive) {
      setPyramidTier(firstActive.tier);
    } else {
      setPyramidTier(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [subject, activeChapter?.id]);

  // Build active Blank Solve problem
  const effectiveBlankChapterId: number | 'all' =
    activeTopicId !== 'all' ? activeChapterId : blankFilterChapter;

  const blankProblem = useMemo(
    () =>
      buildBlankSolveProblem({
        subject,
        chapterId: effectiveBlankChapterId,
        topicId: activeTopicId,
        attemptNumber: blankAttempt,
        sourceFilter: activeSourceFilter,
        difficulty: activeDifficultyFilter,
      }),
    [
      subject,
      activeTopicId,
      effectiveBlankChapterId,
      blankAttempt,
      activeSourceFilter,
      activeDifficultyFilter,
    ]
  );

  // Build active 48h Retrieval variant problem (adapted by cycle/outcome level)
  const retrievalDiffInfo = useMemo(
    () =>
      activeRetrievalItem
        ? getTargetDifficultyForRetrieval(activeRetrievalItem)
        : null,
    [activeRetrievalItem]
  );

  const retrievalChallengeProblem = useMemo(() => {
    if (!activeRetrievalItem || !retrievalDiffInfo) return null;
    return buildBlankSolveProblem({
      subject: activeRetrievalItem.subject,
      chapterId: activeRetrievalItem.chapterId,
      topicId: activeRetrievalItem.topicId,
      attemptNumber: activeRetrievalItem.attemptCount + retrievalAttempt + 2,
      difficulty: retrievalDiffInfo.difficulty,
    });
  }, [activeRetrievalItem, retrievalAttempt, retrievalDiffInfo]);

  const activeTierCard =
    pyramidCards.find((c) => c.tier === pyramidTier) ?? pyramidCards[0];

  const activeProblemView: {
    question: PracticeQuestion;
    signature: string;
    wasMcqMasked: boolean;
    origin: QuestionOrigin;
    difficulty: DifficultyLevel;
    matchingPack?: TopicalPaperPack;
    prompts: ReturnType<typeof buildDoingMathPrompts>;
    workspaceKey: string;
    titleLabel: string;
  } | null = useMemo(() => {
    if (activeMethod === 'blank-solve') {
      return {
        question: blankProblem.question,
        signature: blankProblem.signature,
        wasMcqMasked: blankProblem.wasMcqMasked,
        origin: blankProblem.origin,
        difficulty: blankProblem.difficulty,
        matchingPack: blankProblem.matchingPack,
        prompts: blankProblem.prompts,
        workspaceKey: `ps-blank:${subject}:${blankProblem.signature}:${blankAttempt}`,
        titleLabel: `Blank Solve · ${subject} Topic ${blankProblem.question.topicId}`,
      };
    }
    if (activeMethod === 'pyramid-build') {
      const q = activeTierCard.question;
      return {
        question: q,
        signature: activeTierCard.signature,
        wasMcqMasked: q.questionType === 'text' && !q.options,
        origin: activeTierCard.origin,
        difficulty: activeTierCard.difficulty,
        matchingPack: activeTierCard.matchingPack,
        prompts: buildDoingMathPrompts(q, subject),
        workspaceKey: `ps-pyramid:${subject}:ch${activeChapter?.id ?? 1}:t${activeTierCard.tier}:${pyramidAttempt}`,
        titleLabel: `${activeTierCard.label} · ${activeChapter?.title ?? ''}`,
      };
    }
    if (activeMethod === 'retrieval-48h' && activeRetrievalItem && retrievalChallengeProblem) {
      return {
        question: retrievalChallengeProblem.question,
        signature: retrievalChallengeProblem.signature,
        wasMcqMasked: retrievalChallengeProblem.wasMcqMasked,
        origin: retrievalChallengeProblem.origin,
        difficulty: retrievalChallengeProblem.difficulty,
        matchingPack: retrievalChallengeProblem.matchingPack,
        prompts: retrievalChallengeProblem.prompts,
        workspaceKey: `ps-48h:${activeRetrievalItem.id}:att${activeRetrievalItem.attemptCount}:${retrievalAttempt}`,
        titleLabel: `48h Retrieval · Topic ${activeRetrievalItem.topicId}`,
      };
    }
    return null;
  }, [
    activeMethod,
    blankProblem,
    subject,
    blankAttempt,
    activeTierCard,
    activeChapter,
    pyramidAttempt,
    activeRetrievalItem,
    retrievalChallengeProblem,
    retrievalAttempt,
  ]);

  // Reset form inputs when active problem changes
  const prevWorkspaceKeyRef = useRef<string>('');
  useEffect(() => {
    const nextKey = activeProblemView?.workspaceKey ?? '';
    if (prevWorkspaceKeyRef.current !== nextKey) {
      prevWorkspaceKeyRef.current = nextKey;
      resetWorkingInputs();
    }
  }, [activeProblemView?.workspaceKey]);

  const handleSelectMethod = (method: PracticeMethodId) => {
    setPrefs((prev) => ({ ...prev, method }));
    if (method !== 'retrieval-48h') {
      setActiveRetrievalItem(null);
    }
    onNavigate({ view: 'practice-session', subject, method });
  };

  const handleChangePattern = (paperPattern: ScratchpadPaperPattern) => {
    setPrefs((prev) => ({ ...prev, paperPattern }));
  };

  const effectiveNowMs = getEffectiveNowMs(retrievalStore, realNowMs);
  const retrievalCounts = useMemo(
    () => buildRetrievalSummaryCounts(retrievalStore, subject, realNowMs),
    [retrievalStore, subject, realNowMs]
  );

  const subjectRetrievalItems = useMemo(() => {
    const rank: Record<'due' | 'cooling' | 'retained', number> = {
      due: 0,
      cooling: 1,
      retained: 2,
    };
    return retrievalStore.items
      .filter((it) => it.subject === subject)
      .map((item) => ({
        item,
        cls: classifyRetrievalItem(item, effectiveNowMs),
      }))
      .sort((a, b) => {
        if (rank[a.cls.bucket] !== rank[b.cls.bucket]) {
          return rank[a.cls.bucket] - rank[b.cls.bucket];
        }
        return a.item.dueAtMs - b.item.dueAtMs;
      });
  }, [retrievalStore.items, subject, effectiveNowMs]);

  const activeSubtopic = useMemo(
    () =>
      activeProblemView
        ? getSubtopicForQuestion(subject, activeProblemView.question.topicId)
        : activeConcept
          ? getSubtopicForQuestion(subject, activeConcept.topicId)
          : undefined,
    [activeProblemView, activeConcept, subject]
  );

  const relatedTopicConcepts = useMemo(
    () =>
      activeProblemView
        ? getRelatedConceptsForTopic(
            subject,
            activeProblemView.question.topicId,
            activeProblemView.question.chapterId
          )
        : [],
    [activeProblemView, subject]
  );

  const answerEval = useMemo(() => {
    if (!revealed || !activeProblemView || !answerInput.trim()) return null;
    return gradeStudentAnswer(answerInput, activeProblemView.question);
  }, [revealed, activeProblemView, answerInput]);

  const handleAppendStrategyTag = (tag: string) => {
    setStrategyText((prev) => {
      if (prev.toLowerCase().includes(tag.toLowerCase())) return prev;
      return prev.trim() ? `${prev.trim()} · ${tag}` : tag;
    });
  };

  const handleRevealSolution = () => {
    setRevealed(true);
  };

  const handleCommitSelfAudit = (
    outcome: SelfAuditOutcome,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    if (!activeProblemView) return;
    const q = activeProblemView.question;
    const elapsedSec = Math.max(
      30,
      Math.round((Date.now() - questionStartMsRef.current) / 1000)
    );
    const reasoningSummary = [knownsText.trim(), strategyText.trim()]
      .filter(Boolean)
      .join(' → ');

    setAuditSaved(outcome);

    if (outcome === 'mastered') {
      triggerSakugaBurst(e, getActiveSubjectVfxVariant('primary'), 'DONE!');
      onClearWeakTopic?.(q.topicId);
    } else if (outcome === 'gap') {
      onFlagWeakTopics?.([q.topicId]);
    }

    onRecordStudyActivity?.({
      subject,
      title: `Practice Session (${activeMethod}): ${q.topicId} ${q.topicTitle}`,
      mode: activeMethod,
      durationSeconds: elapsedSec,
      scorePct: outcome === 'mastered' ? 100 : outcome === 'slip' ? 70 : 35,
    });

    if (activeMethod === 'pyramid-build') {
      const nextMap = applyPyramidTierResult({
        progressMap: pyramidProgress,
        subject,
        chapterId: activeChapter?.id ?? 1,
        tier: pyramidTier,
        outcome,
      });
      setPyramidProgress(nextMap);

      // Schedule slip/gap topics for 48h retrieval automatically
      if (outcome !== 'mastered') {
        setRetrievalStore((prev) =>
          scheduleTopicFor48hRetrieval(prev, {
            subject,
            chapterId: q.chapterId,
            topicId: q.topicId,
            topicTitle: q.topicTitle,
            questionPrompt: q.question,
            sourceRef: q.sourceRef,
            outcome,
            reasoningNote: reasoningSummary,
          })
        );
      }

      if (outcome !== 'gap' && pyramidTier < 3) {
        onShowToast?.(
          `Tier ${pyramidTier} complete! Tier ${pyramidTier + 1} unlocked.`
        );
      } else if (outcome === 'gap' && pyramidTier > 1) {
        onShowToast?.(
          `Concept gap flagged — consider stepping down to Tier ${pyramidTier - 1} or retesting in 48h.`
        );
      } else {
        onShowToast?.('Pyramid Build progress saved.');
      }
      return;
    }

    if (activeMethod === 'retrieval-48h' && activeRetrievalItem) {
      setRetrievalStore((prev) =>
        complete48hRetrievalAttempt(prev, {
          subject,
          topicId: activeRetrievalItem.topicId,
          topicTitle: q.topicTitle,
          chapterId: q.chapterId,
          questionPrompt: q.question,
          sourceRef: q.sourceRef,
          outcome,
          reasoningNote: reasoningSummary,
        })
      );
      onShowToast?.(
        outcome === 'mastered'
          ? `Topic ${activeRetrievalItem.topicId} passed the 48-hour retrieval check!`
          : `Topic ${activeRetrievalItem.topicId} rescheduled for another 48-hour check.`
      );
      return;
    }

    // Blank Solve -> queue directly into 48h retrieval rule
    setRetrievalStore((prev) =>
      scheduleTopicFor48hRetrieval(prev, {
        subject,
        chapterId: q.chapterId,
        topicId: q.topicId,
        topicTitle: q.topicTitle,
        questionPrompt: q.question,
        sourceRef: q.sourceRef,
        outcome,
        reasoningNote: reasoningSummary,
      })
    );
    onShowToast?.(
      `Saved! Topic ${q.topicId} added to the 48-Hour Retrieval queue.`
    );
  };

  const handleQueueCustomBlankTo48h = () => {
    if (!activeProblemView) return;
    const q = activeProblemView.question;
    setRetrievalStore((prev) =>
      scheduleTopicFor48hRetrieval(prev, {
        subject,
        chapterId: q.chapterId,
        topicId: q.topicId,
        topicTitle: q.topicTitle,
        questionPrompt: q.question,
        sourceRef: q.sourceRef,
        outcome: auditSaved ?? 'slip',
        reasoningNote: [knownsText.trim(), strategyText.trim()].filter(Boolean).join(' → '),
      })
    );
    onShowToast?.(`Topic ${q.topicId} scheduled for a 48-hour retrieval check.`);
  };

  const simOffsetHours = Math.round(retrievalStore.simulatedOffsetMs / 3_600_000);

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 md:pr-14 py-5 sm:py-6 space-y-5">
      {/* Header & Method Selector */}
      <section className="flex flex-col gap-3.5 border-b border-[var(--sk-line)] pb-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <div className="text-xs font-mono font-semibold text-[var(--sk-dim)]">
              Cambridge IGCSE {subject} · Active Mathematical Practice
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--sk-ink)] mt-1 text-balance">
              Practice Session — Doing Math Lab
            </h1>
            <p className="text-sm text-[var(--sk-body)] mt-1 leading-relaxed">
              Build understanding from first principles before checking the mark scheme, climb difficulty with Pyramid Build, and lock in long-term retention with the 48-hour rule.
            </p>
          </div>

          {/* 4-Method Segmented Switcher */}
          <div
            role="tablist"
            aria-label="Practice Session methods"
            className="grid grid-cols-2 sm:inline-flex items-center w-full sm:w-auto sk-tabs self-start lg:self-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeMethod === 'blank-solve'}
              data-active={activeMethod === 'blank-solve'}
              data-testid="method-tab-blank-solve"
              onClick={() => handleSelectMethod('blank-solve')}
              className="inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-2 text-[11px] sm:text-xs font-bold sk-tab cursor-pointer whitespace-nowrap"
            >
              <PenTool className="w-3.5 h-3.5 text-[var(--sk-pri)] shrink-0" />
              <span>Blank Solve</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeMethod === 'pyramid-build'}
              data-active={activeMethod === 'pyramid-build'}
              data-testid="method-tab-pyramid-build"
              onClick={() => handleSelectMethod('pyramid-build')}
              className="inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-2 text-[11px] sm:text-xs font-bold sk-tab cursor-pointer whitespace-nowrap"
            >
              <Layers className="w-3.5 h-3.5 text-[var(--sk-acc)] shrink-0" />
              <span>Pyramid Build</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeMethod === 'concepts-why'}
              data-active={activeMethod === 'concepts-why'}
              data-testid="method-tab-concepts-why"
              onClick={() => handleSelectMethod('concepts-why')}
              className="inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-2 text-[11px] sm:text-xs font-bold sk-tab cursor-pointer whitespace-nowrap"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span>Concepts &amp; Why?</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeMethod === 'retrieval-48h'}
              data-active={activeMethod === 'retrieval-48h'}
              data-testid="method-tab-retrieval-48h"
              onClick={() => handleSelectMethod('retrieval-48h')}
              className="inline-flex items-center justify-center gap-1.5 px-2 sm:px-3 py-2 text-[11px] sm:text-xs font-bold sk-tab cursor-pointer whitespace-nowrap"
            >
              <Clock className="w-3.5 h-3.5 text-[var(--sk-pri)] shrink-0" />
              <span>
                48h Rule
                {retrievalCounts.dueCount > 0 ? ` (${retrievalCounts.dueCount})` : ''}
              </span>
            </button>
          </div>
        </div>

        {/* Context Filter Bar & Quick Math Tools */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2.5">
            {activeMethod === 'blank-solve' && (
              <>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--sk-dim)]">
                  <span>Chapter</span>
                  <select
                    aria-label="Filter chapter for Blank Solve"
                    value={String(effectiveBlankChapterId)}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val === 'all') {
                        setBlankFilterChapter('all');
                        setPrefs((prev) => ({
                          ...prev,
                          topicBySubject: { ...prev.topicBySubject, [subject]: 'all' },
                        }));
                      } else {
                        const num = Number(val);
                        setBlankFilterChapter(num);
                        setPrefs((prev) => ({
                          ...prev,
                          chapterBySubject: { ...prev.chapterBySubject, [subject]: num },
                          topicBySubject: { ...prev.topicBySubject, [subject]: 'all' },
                        }));
                      }
                      setBlankAttempt(1);
                    }}
                    className="sk-input px-2.5 py-1.5 text-xs font-semibold max-w-[205px]"
                  >
                    <option value="all">All {subject} Chapters</option>
                    {syllabus.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        Ch {ch.id}: {ch.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--sk-dim)]">
                  <span>Topic</span>
                  <select
                    aria-label="Filter subtopic for Blank Solve"
                    data-testid="blank-topic-filter"
                    value={activeTopicId}
                    onChange={(e) => {
                      const nextTopic = e.target.value;
                      if (nextTopic === 'all') {
                        setPrefs((prev) => ({
                          ...prev,
                          topicBySubject: { ...prev.topicBySubject, [subject]: 'all' },
                        }));
                      } else {
                        const chNum = Number(nextTopic.split('.')[0]) || activeChapterId;
                        setBlankFilterChapter(chNum);
                        setPrefs((prev) => ({
                          ...prev,
                          chapterBySubject: { ...prev.chapterBySubject, [subject]: chNum },
                          topicBySubject: { ...prev.topicBySubject, [subject]: nextTopic },
                        }));
                      }
                      setBlankAttempt(1);
                    }}
                    className="sk-input px-2.5 py-1.5 text-xs font-semibold max-w-[225px]"
                  >
                    {effectiveBlankChapterId === 'all' ? (
                      <>
                        <option value="all">All Subtopics</option>
                        {syllabus.map((ch) => (
                          <optgroup key={ch.id} label={`Ch ${ch.id}: ${ch.title}`}>
                            {ch.subtopics.map((sub) => (
                              <option key={sub.id} value={sub.id}>
                                {sub.code} {sub.title}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </>
                    ) : (
                      <>
                        <option value="all">All Ch {effectiveBlankChapterId} Topics</option>
                        {(syllabus.find((ch) => ch.id === effectiveBlankChapterId)?.subtopics ?? []).map(
                          (sub) => (
                            <option key={sub.id} value={sub.id}>
                              {sub.code} {sub.title}
                            </option>
                          )
                        )}
                      </>
                    )}
                  </select>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--sk-dim)]">
                  <span>Source</span>
                  <select
                    aria-label="Filter question source"
                    data-testid="blank-source-filter"
                    value={activeSourceFilter}
                    onChange={(e) => {
                      const nextSource = e.target.value as PracticeSourceFilter;
                      setPrefs((prev) => ({ ...prev, sourceFilter: nextSource }));
                      setBlankAttempt(1);
                    }}
                    className="sk-input px-2.5 py-1.5 text-xs font-semibold max-w-[225px]"
                  >
                    <option value="all">Mixed (Papers + Generated + Notes + Why?)</option>
                    <option value="topical-past-paper">Topical &amp; Past Papers</option>
                    <option value="generated">Generated Variants</option>
                    <option value="notes">Study Notes &amp; Guides</option>
                    <option value="concept-why">Key Concepts &amp; &quot;Why?&quot;</option>
                  </select>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--sk-dim)]">
                  <span>Level</span>
                  <select
                    aria-label="Filter difficulty level"
                    data-testid="blank-difficulty-filter"
                    value={activeDifficultyFilter}
                    onChange={(e) => {
                      const nextDiff = e.target.value as BlankDifficultyFilter;
                      setPrefs((prev) => ({ ...prev, difficultyFilter: nextDiff }));
                      setBlankAttempt(1);
                    }}
                    className="sk-input px-2.5 py-1.5 text-xs font-semibold max-w-[180px]"
                  >
                    <option value="auto">Auto Level (Mixed)</option>
                    <option value="easy">Easy · Foundation</option>
                    <option value="medium">Medium · Exam Standard</option>
                    <option value="challenging">Challenging · Stretch</option>
                  </select>
                </label>

                <button
                  type="button"
                  data-testid="blank-next-problem-btn"
                  onClick={() => setBlankAttempt((a) => a + 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold sk-btn-secondary cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[var(--sk-pri)]" />
                  <span>New Problem</span>
                </button>
              </>
            )}

            {activeMethod === 'pyramid-build' && (
              <>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--sk-dim)]">
                  <span>Chapter Pyramid</span>
                  <select
                    aria-label="Select chapter for Pyramid Build"
                    value={activeChapter?.id ?? 1}
                    onChange={(e) => {
                      const chId = Number(e.target.value);
                      setPrefs((prev) => ({
                        ...prev,
                        chapterBySubject: { ...prev.chapterBySubject, [subject]: chId },
                      }));
                    }}
                    className="sk-input px-2.5 py-1.5 text-xs font-semibold max-w-[260px]"
                  >
                    {syllabus.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        Ch {ch.id}: {ch.title}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  onClick={() => setPyramidAttempt((a) => a + 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold sk-btn-secondary cursor-pointer whitespace-nowrap"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[var(--sk-pri)]" />
                  <span>Shuffle Tier Problems</span>
                </button>
              </>
            )}

            {activeMethod === 'retrieval-48h' && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono font-bold text-[var(--sk-ink)] tabular-nums">
                  {retrievalCounts.dueCount} ready to test · {retrievalCounts.coolingCount} cooling (48h) · {retrievalCounts.retainedCount} retained
                </span>
              </div>
            )}

            {activeMethod === 'concepts-why' && (
              <>
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--sk-dim)]">
                  <span>Chapter</span>
                  <select
                    aria-label="Filter chapter for Concepts and Why"
                    data-testid="concept-chapter-filter"
                    value={String(conceptChapterFilter)}
                    onChange={(e) => {
                      const val = e.target.value;
                      setConceptChapterFilter(val === 'all' ? 'all' : Number(val));
                      setSelectedConceptId(null);
                    }}
                    className="sk-input px-2.5 py-1.5 text-xs font-semibold max-w-[215px]"
                  >
                    <option value="all">All {subject} Chapters</option>
                    {syllabus.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        Ch {ch.id}: {ch.title}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--sk-dim)]">
                  <span>Type</span>
                  <select
                    aria-label="Filter Key Concepts vs Common Why questions"
                    data-testid="concept-kind-filter"
                    value={conceptKindFilter}
                    onChange={(e) => {
                      setConceptKindFilter(e.target.value as 'all' | ConceptQuestionKind);
                      setSelectedConceptId(null);
                    }}
                    className="sk-input px-2.5 py-1.5 text-xs font-semibold max-w-[225px]"
                  >
                    <option value="all">All (Key Concepts + Why?)</option>
                    <option value="key-concept">Key Concepts (&quot;What is...?&quot;)</option>
                    <option value="common-why">Common &quot;Why?&quot; Questions</option>
                  </select>
                </label>

                <input
                  type="search"
                  aria-label="Search Key Concepts and Why questions"
                  data-testid="concept-search-input"
                  value={conceptSearch}
                  onChange={(e) => {
                    setConceptSearch(e.target.value);
                    setSelectedConceptId(null);
                  }}
                  placeholder="Search e.g. function, log, +c..."
                  className="sk-input px-2.5 py-1.5 text-xs w-full sm:w-52"
                />

                {filteredConcepts.length > 1 && (
                  <button
                    type="button"
                    data-testid="concept-next-btn"
                    onClick={() => {
                      const nextIdx = (activeConceptIndex + 1) % filteredConcepts.length;
                      setSelectedConceptId(filteredConcepts[nextIdx].id);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold sk-btn-secondary cursor-pointer whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-[var(--sk-pri)]" />
                    <span>Next Concept</span>
                  </button>
                )}
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              data-testid="open-practice-tutorial-btn"
              onClick={() => setTutorialOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold sk-btn-subtle cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="w-3.5 h-3.5 text-[var(--sk-pri)]" />
              <span>Method Guide</span>
            </button>
            <button
              type="button"
              onClick={onOpenFormulaSheet}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold sk-btn-subtle cursor-pointer whitespace-nowrap"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-[var(--sk-pri)]" />
              <span>Formula Sheet</span>
            </button>
            <button
              type="button"
              onClick={onOpenGraphTool}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold sk-btn-subtle cursor-pointer whitespace-nowrap"
            >
              <LineChart className="w-3.5 h-3.5 text-[var(--sk-acc)]" />
              <span>Graph Tool</span>
            </button>
          </div>
        </div>
      </section>

      {/* Method 3 Header Bar: 48-Hour Retrieval Simulation & Queue Controls */}
      {activeMethod === 'retrieval-48h' && (
        <section className="sk-card p-4 sm:p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[var(--sk-line)] pb-3.5">
            <div>
              <h2 className="font-display text-base sm:text-lg font-extrabold text-[var(--sk-ink)]">
                48-Hour Retrieval Rule Queue
              </h2>
              <p className="text-xs text-[var(--sk-dim)] mt-0.5">
                Studied concepts are retested after 48 hours with a fresh numeric variant from scratch. Use Simulate +48 Hours to preview the workflow anytime.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-mono font-semibold text-[var(--sk-ink)] tabular-nums px-2.5 py-1 rounded-lg bg-[var(--sk-surface)] border border-[var(--sk-line)]">
                {simOffsetHours > 0
                  ? `Simulation Active: +${simOffsetHours}h`
                  : 'Real Time (0h Offset)'}
              </span>

              <button
                type="button"
                data-testid="simulate-48h-btn"
                onClick={() => {
                  setRetrievalStore((prev) => advanceSimulatedClockHours(prev, 48));
                  onShowToast?.('Simulated clock advanced +48 hours.');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold sk-btn-primary cursor-pointer whitespace-nowrap"
              >
                <FastForward className="w-3.5 h-3.5" />
                <span>Simulate +48 Hours</span>
              </button>

              {simOffsetHours > 0 && (
                <button
                  type="button"
                  data-testid="reset-clock-btn"
                  onClick={() => {
                    setRetrievalStore((prev) => resetSimulatedClock(prev));
                    onShowToast?.('Returned to real-time clock.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold sk-btn-subtle cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Clock</span>
                </button>
              )}
            </div>
          </div>

          {subjectRetrievalItems.length === 0 ? (
            <div className="py-8 text-center space-y-3">
              <p className="text-sm font-semibold text-[var(--sk-ink)]">
                No {subject} topics in the 48-Hour Retrieval queue yet.
              </p>
              <p className="text-xs text-[var(--sk-dim)] max-w-md mx-auto">
                Work through a problem in Blank Solve or Pyramid Build first, or add a sample topic now to try the 48-hour rule.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleSelectMethod('blank-solve')}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold sk-btn-primary cursor-pointer"
                >
                  <PenTool className="w-3.5 h-3.5" />
                  <span>Start Blank Solve</span>
                </button>
                <button
                  type="button"
                  data-testid="seed-sample-retrieval-btn"
                  onClick={() => {
                    const sample = buildBlankSolveProblem({ subject, attemptNumber: 1 });
                    setRetrievalStore((prev) =>
                      scheduleTopicFor48hRetrieval(prev, {
                        subject,
                        chapterId: sample.question.chapterId,
                        topicId: sample.question.topicId,
                        topicTitle: sample.question.topicTitle,
                        questionPrompt: sample.question.question,
                        sourceRef: sample.question.sourceRef,
                        outcome: 'slip',
                        reasoningNote: 'Initial 48-hour queue sample',
                      })
                    );
                    onShowToast?.(`Topic ${sample.question.topicId} added to the 48-hour queue.`);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold sk-btn-secondary cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Sample Topic</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {subjectRetrievalItems.map(({ item, cls }) => {
                const isSelected = activeRetrievalItem?.id === item.id;
                const statusTone =
                  cls.bucket === 'due'
                    ? 'border-[var(--sk-pri)] bg-[var(--sk-chip)]'
                    : cls.bucket === 'retained'
                      ? 'border-emerald-300 bg-emerald-50/50'
                      : 'border-[var(--sk-line)] bg-[var(--sk-surface)]';
                return (
                  <div
                    key={item.id}
                    data-testid={`retrieval-card-${item.topicId}`}
                    data-retrieval-bucket={cls.bucket}
                    className={`p-3.5 rounded-2xl border-[1.5px] flex flex-col justify-between gap-3 transition-colors ${statusTone} ${
                      isSelected ? 'ring-2 ring-[var(--sk-pri)]' : ''
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs font-mono font-semibold text-[var(--sk-dim)]">
                        <span>
                          {item.subject} · Topic {item.topicId}
                        </span>
                        <span className="tabular-nums">Cycle {item.cycle}</span>
                      </div>
                      <h3 className="text-sm font-bold text-[var(--sk-ink)] leading-snug">
                        {item.topicTitle}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs font-semibold pt-0.5">
                        {cls.bucket === 'due' ? (
                          <Sparkles className="w-3.5 h-3.5 text-[var(--sk-pri)] shrink-0" />
                        ) : cls.bucket === 'retained' ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                        ) : (
                          <Clock className="w-3.5 h-3.5 text-[var(--sk-dim)] shrink-0" />
                        )}
                        <span
                          className={`tabular-nums ${
                            cls.bucket === 'due'
                              ? 'text-[var(--sk-pri)]'
                              : cls.bucket === 'retained'
                                ? 'text-emerald-800'
                                : 'text-[var(--sk-dim)]'
                          }`}
                        >
                          {cls.statusLabel}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1">
                      <button
                        type="button"
                        data-testid={`launch-retrieval-${item.topicId}`}
                        onClick={() => {
                          setActiveRetrievalItem(item);
                          setRetrievalAttempt((n) => n + 1);
                        }}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold cursor-pointer whitespace-nowrap ${
                          cls.bucket === 'due' ? 'sk-btn-primary' : 'sk-btn-secondary'
                        }`}
                      >
                        <span>{isSelected ? 'Currently Open' : 'Blank Retest (New Variant)'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>

                      <button
                        type="button"
                        aria-label={`Remove topic ${item.topicId} from queue`}
                        onClick={() => {
                          setRetrievalStore((prev) => removeRetrievalItem(prev, item.id));
                          if (activeRetrievalItem?.id === item.id) {
                            setActiveRetrievalItem(null);
                          }
                        }}
                        className="p-1.5 rounded-lg text-[var(--sk-dim)] hover:text-rose-700 hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Main Two-Zone Doing Math Stage: Problem & Reasoning Left, Scratchpad Right */}
      {activeProblemView && (
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left / Top Zone: Pyramid Progression (when active) + Question Prompt + "Doing Math" Reasoning & Audit Deck */}
          <div data-testid="practice-problem-column" className="lg:col-span-5 space-y-3.5">
            {activeMethod === 'pyramid-build' && (
              <div className="sk-card p-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="font-display text-sm font-extrabold text-[var(--sk-ink)]">
                      Pyramid Build — Ch {activeChapter?.id}: {activeChapter?.title}
                    </h2>
                    <p className="text-xs text-[var(--sk-dim)]">
                      Climb from foundation (Tier 1) to exam synthesis (Tier 3) to build lasting mastery.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const nextUnlocked = !(currentChapterPyramidProgress?.freeAscentUnlocked);
                      setPyramidProgress((prev) =>
                        togglePyramidFreeAscent({
                          progressMap: prev,
                          subject,
                          chapterId: activeChapter?.id ?? 1,
                          unlocked: nextUnlocked,
                        })
                      );
                    }}
                    className="px-2.5 py-1 text-xs font-bold rounded-lg border border-[var(--sk-line)] text-[var(--sk-ink)] hover:bg-[var(--sk-chip)] cursor-pointer whitespace-nowrap"
                  >
                    {currentChapterPyramidProgress?.freeAscentUnlocked
                      ? 'Lock Sequentially'
                      : 'Unlock All Tiers'}
                  </button>
                </div>

                {currentChapterPyramidProgress?.diagnosticDropToTier && (
                  <div className="p-3 rounded-xl border border-amber-300 bg-amber-50 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950">
                    <div className="flex items-center gap-2 font-semibold">
                      <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                      <span>
                        Concept gap detected. Reinforce Tier{' '}
                        {currentChapterPyramidProgress.diagnosticDropToTier} first before climbing higher.
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setPyramidTier(
                          currentChapterPyramidProgress.diagnosticDropToTier ?? 1
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-900 text-white font-bold cursor-pointer"
                    >
                      <ArrowDownRight className="w-3.5 h-3.5" />
                      <span>Step Down to Tier {currentChapterPyramidProgress.diagnosticDropToTier}</span>
                    </button>
                  </div>
                )}

                {/* Visual 3-Level Pyramid Stack (Peak -> Mid -> Base) */}
                <div className="flex flex-col items-center gap-2 pt-1">
                  {[...pyramidCards].reverse().map((card) => {
                    const widthClass =
                      card.tier === 3
                        ? 'w-full sm:w-[74%]'
                        : card.tier === 2
                          ? 'w-full sm:w-[87%]'
                          : 'w-full';
                    const isSelected = pyramidTier === card.tier;
                    const isLocked = card.status === 'locked';
                    return (
                      <button
                        key={card.tier}
                        type="button"
                        disabled={isLocked}
                        data-testid={`pyramid-tier-btn-${card.tier}`}
                        data-tier-status={card.status}
                        onClick={() => setPyramidTier(card.tier)}
                        className={`${widthClass} text-left px-3.5 py-2.5 rounded-xl border-2 transition-colors flex items-center justify-between gap-3 ${
                          isLocked
                            ? 'bg-slate-50 border-[var(--sk-line)] text-[var(--sk-mute)] opacity-70 cursor-not-allowed'
                            : isSelected
                              ? 'bg-[var(--sk-chip)] border-[var(--sk-ink)] shadow-[3px_3px_0_var(--sk-soft)] cursor-pointer'
                              : card.status === 'mastered'
                                ? 'bg-emerald-50/70 border-emerald-700 text-emerald-950 cursor-pointer hover:bg-emerald-50'
                                : 'bg-white border-[var(--sk-line)] hover:border-[var(--sk-ink)] cursor-pointer'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs font-extrabold text-[var(--sk-ink)]">
                            <span>{card.label}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono font-semibold text-[var(--sk-dim)] tabular-nums">
                              {card.question.marks}m
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[11px] font-semibold text-[var(--sk-dim)]">
                              {ORIGIN_META[card.origin].label}
                            </span>
                          </div>
                          <div className="text-[11px] text-[var(--sk-dim)] truncate">
                            {card.subtitle}
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs font-bold whitespace-nowrap shrink-0">
                          {card.status === 'mastered' ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                              <span className="text-emerald-800">Mastered</span>
                            </>
                          ) : card.status === 'locked' ? (
                            <>
                              <Lock className="w-3.5 h-3.5" />
                              <span>Locked</span>
                            </>
                          ) : (
                            <span className="text-[var(--sk-pri)]">
                              {isSelected ? 'Active' : 'Open'}
                            </span>
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Problem Statement Card */}
            <article className="sk-card p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--sk-dim)] font-mono">
                <span>
                  {subject} · Topic {activeProblemView.question.topicId} ·{' '}
                  {activeProblemView.question.paperType}
                </span>
                <span className="font-bold text-[var(--sk-ink)] tabular-nums">
                  {activeProblemView.question.marks}{' '}
                  {activeProblemView.question.marks === 1 ? 'mark' : 'marks'}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  data-testid="problem-origin-badge"
                  className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-bold ${
                    ORIGIN_META[activeProblemView.origin].badgeClass
                  }`}
                >
                  {ORIGIN_META[activeProblemView.origin].label}
                </span>
                <span
                  data-testid="problem-difficulty-badge"
                  className={`inline-flex items-center px-2 py-0.5 rounded-md border text-[11px] font-bold ${
                    DIFFICULTY_META[activeProblemView.difficulty].badgeClass
                  }`}
                >
                  {DIFFICULTY_META[activeProblemView.difficulty].label}
                </span>
              </div>

              <div className="text-xs font-semibold text-[var(--sk-dim)]">
                <MathText text={activeProblemView.question.topicTitle} /> ·{' '}
                <MathText text={activeProblemView.question.sourceRef} />
              </div>

              <div className="pt-0.5 text-sm sm:text-base font-medium text-[var(--sk-ink)] leading-relaxed">
                <MathText text={activeProblemView.question.question} />
              </div>

              {activeProblemView.wasMcqMasked && !revealed && (
                <p className="text-xs text-[var(--sk-dim)] pt-1 border-t border-[var(--sk-line)]">
                  Derive the steps and reasoning from first principles before checking the mark scheme.
                </p>
              )}

              {activeMethod === 'pyramid-build' && (
                <p className="text-xs text-[var(--sk-body)] pt-1.5 border-t border-[var(--sk-line)]">
                  <span className="font-bold text-[var(--sk-ink)]">
                    Tier {pyramidTier} ({DIFFICULTY_META[activeTierCard.difficulty].label}):{' '}
                  </span>
                  {activeTierCard.reasoningFocus}
                </p>
              )}

              {activeMethod === 'retrieval-48h' && activeRetrievalItem && (
                <div className="pt-1.5 border-t border-[var(--sk-line)] text-xs text-[var(--sk-dim)] space-y-1">
                  <div>
                    <span className="font-bold text-[var(--sk-ink)]">
                      {retrievalDiffInfo?.rationale ?? 'Active Retrieval Variant'}:{' '}
                    </span>
                    Fresh {ORIGIN_META[activeProblemView.origin].label.toLowerCase()} check after{' '}
                    <span className="font-mono font-semibold text-[var(--sk-ink)]">
                      Cycle {activeRetrievalItem.cycle}
                    </span>
                    .
                  </div>
                  {revealed && activeRetrievalItem.lastReasoningNote && (
                    <div className="text-[var(--sk-ink)]">
                      <span className="font-bold">Your previous strategy note: </span>
                      {activeRetrievalItem.lastReasoningNote}
                    </div>
                  )}
                </div>
              )}
            </article>

            {/* "Doing Math" Sense-Making & Strategy Inputs */}
            <section className="sk-card p-4 space-y-3">
              <div className="space-y-0.5">
                <h2 className="font-display text-sm font-extrabold text-[var(--sk-ink)]">
                  Reasoning Steps (Doing Math)
                </h2>
                <p className="text-xs text-[var(--sk-dim)]">
                  Map out the problem structure before revealing the mark scheme.
                </p>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="doing-math-knowns"
                  className="block text-xs font-bold text-[var(--sk-ink)]"
                >
                  1. What is given &amp; what are we finding?
                </label>
                <textarea
                  id="doing-math-knowns"
                  rows={2}
                  value={knownsText}
                  onChange={(e) => setKnownsText(e.target.value)}
                  placeholder={activeProblemView.prompts.knownsPlaceholder}
                  className="w-full sk-input px-3 py-1.5 text-xs sm:text-sm leading-snug resize-y"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="doing-math-strategy"
                  className="block text-xs font-bold text-[var(--sk-ink)]"
                >
                  2. {activeProblemView.prompts.strategyPrompt}
                </label>

                <div className="flex flex-wrap gap-1.5">
                  {activeProblemView.prompts.strategyTags.map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => handleAppendStrategyTag(tag)}
                      className="px-2 py-1 text-[11px] font-semibold rounded-lg border border-[var(--sk-line)] bg-[var(--sk-surface)] text-[var(--sk-ink)] hover:bg-[var(--sk-chip)] cursor-pointer"
                    >
                      + {tag}
                    </button>
                  ))}
                </div>

                <textarea
                  id="doing-math-strategy"
                  rows={2}
                  value={strategyText}
                  onChange={(e) => setStrategyText(e.target.value)}
                  placeholder="e.g., Equate gradients, then evaluate the discriminant..."
                  className="w-full sk-input px-3 py-1.5 text-xs sm:text-sm leading-snug resize-y"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="doing-math-answer"
                  className="block text-xs font-bold text-[var(--sk-ink)]"
                >
                  3. Final answer (optional auto-check)
                </label>
                <input
                  id="doing-math-answer"
                  type="text"
                  value={answerInput}
                  onChange={(e) => setAnswerInput(e.target.value)}
                  placeholder="Type final result from your working..."
                  className="w-full sk-input px-3 py-1.5 text-sm font-mono"
                />
              </div>

              {!revealed ? (
                <div className="pt-1 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    data-testid="reveal-method-btn"
                    onClick={handleRevealSolution}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold sk-btn-primary cursor-pointer"
                  >
                    <Eye className="w-4 h-4" />
                    <span>Check &amp; Reveal Method</span>
                  </button>
                </div>
              ) : (
                <div className="pt-2 border-t border-[var(--sk-line)] space-y-4">
                  {/* Optional numeric evaluation result */}
                  {answerEval && (
                    <div
                      className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                        answerEval.isCorrect
                          ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                          : answerEval.isPartial
                            ? 'bg-amber-50 border-amber-300 text-amber-950'
                            : 'bg-rose-50 border-rose-300 text-rose-950'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span>
                        {answerEval.isCorrect
                          ? `Correct match (${answerEval.marksEarned}/${answerEval.maxMarks} marks).`
                          : answerEval.isPartial
                            ? `${answerEval.matchReason ?? 'Close match'}`
                            : 'Not matched yet — compare your working with the Mark Scheme below.'}
                      </span>
                    </div>
                  )}

                  {/* Official Answer & Mark Scheme */}
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-[var(--sk-ink)]">
                      Official Answer:{' '}
                      <span className="font-mono text-[var(--sk-pri)]">
                        <MathText text={activeProblemView.question.correctAnswer} />
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      <div className="text-xs font-bold text-[var(--sk-dim)]">
                        Cambridge Mark Scheme
                      </div>
                      <ul className="space-y-1.5">
                        {activeProblemView.question.markScheme.map((step, idx) => (
                          <li
                            key={`${step.code}-${idx}`}
                            className="text-xs text-[var(--sk-ink)] bg-[var(--sk-surface)] border border-[var(--sk-line)] rounded-lg px-2.5 py-1.5 flex items-start gap-2"
                          >
                            <span className="font-mono font-bold text-[var(--sk-pri)] shrink-0">
                              {step.code}
                            </span>
                            <span className="min-w-0">
                              <MathText text={step.detail} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="text-xs text-[var(--sk-body)] bg-[var(--sk-surface)] border border-[var(--sk-line)] rounded-lg p-3 leading-relaxed">
                      <div className="font-bold text-[var(--sk-ink)] mb-1">
                        Full Derivation
                      </div>
                      <MathText text={activeProblemView.question.fullSolution} />
                    </div>

                    {/* Synced Study Notes Takeaways (revealed strictly post-attempt) */}
                    {activeSubtopic && (
                      <div
                        data-testid="study-notes-sync-panel"
                        className="rounded-xl border border-[var(--sk-line)] bg-[var(--sk-chip)]/60 p-3 space-y-2.5"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[var(--sk-ink)]">
                            <BookOpen className="w-3.5 h-3.5 text-[var(--sk-pri)] shrink-0" />
                            <span>Topic {activeSubtopic.code} Study Notes Sync</span>
                          </div>
                          <div className="flex flex-wrap items-center gap-1.5">
                            {activeProblemView.matchingPack && (
                              <button
                                type="button"
                                data-testid="open-topical-paper-btn"
                                onClick={() =>
                                  onNavigate({
                                    view: 'practice',
                                    subject,
                                    mode: 'topical',
                                    topicId: activeProblemView.question.topicId,
                                    topicalPackId: activeProblemView.matchingPack!.id,
                                  })
                                }
                                className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold sk-btn-subtle cursor-pointer whitespace-nowrap"
                              >
                                <FileText className="w-3 h-3 text-[var(--sk-acc-ink)]" />
                                <span>Topical Paper PDF</span>
                              </button>
                            )}
                            <button
                              type="button"
                              data-testid="review-topic-notes-btn"
                              onClick={() =>
                                onNavigate({
                                  view: 'notes',
                                  subject,
                                  chapterId: activeProblemView.question.chapterId,
                                  topicId: activeSubtopic.id,
                                })
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold sk-btn-subtle cursor-pointer whitespace-nowrap"
                            >
                              <span>Review Full Notes</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>

                        {activeSubtopic.bigIdea && (
                          <div className="text-xs text-[var(--sk-body)] leading-relaxed flex items-start gap-1.5">
                            <Lightbulb className="w-3.5 h-3.5 text-[var(--sk-acc-ink)] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-[var(--sk-ink)]">Core Idea: </strong>
                              <MathText text={activeSubtopic.bigIdea} />
                            </span>
                          </div>
                        )}

                        {activeSubtopic.keyFormulas.length > 0 && (
                          <div className="grid grid-cols-1 gap-1.5">
                            {activeSubtopic.keyFormulas.slice(0, 2).map((formula, fi) => (
                              <div
                                key={`${formula.label}-${fi}`}
                                className="px-2.5 py-2 rounded-lg bg-white border border-[var(--sk-line)] text-xs flex flex-col gap-1 overflow-x-auto"
                              >
                                <span className="text-[11px] font-bold text-[var(--sk-dim)]">
                                  <MathText text={formula.label} />
                                </span>
                                <span className="text-[var(--sk-ink)]">
                                  <KaTeXFormula latex={formula.latex} displayMode={false} />
                                </span>
                                {formula.note && (
                                  <span className="pt-1 border-t border-[var(--sk-line)]/70 text-[11px] text-[var(--sk-body)] leading-relaxed">
                                    <MathText text={formula.note} />
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {activeSubtopic.commonMistakes.length > 0 && (
                          <div className="text-[11px] text-amber-950 bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 leading-relaxed">
                            <strong className="font-bold">Watch Out: </strong>
                            <MathText text={activeSubtopic.commonMistakes[0]} />
                          </div>
                        )}

                        {relatedTopicConcepts.length > 0 && (
                          <div
                            data-testid="study-notes-concept-bridge"
                            className="rounded-lg border border-amber-200 bg-white px-2.5 py-2 space-y-1.5"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-[11px] font-extrabold text-[var(--sk-ink)]">
                                Core Intuition &amp; &quot;Why?&quot; ·{' '}
                                <MathText text={relatedTopicConcepts[0].shortTitle} />
                              </span>
                              <button
                                type="button"
                                data-testid="open-related-concept-btn"
                                onClick={() => {
                                  const match = relatedTopicConcepts[0];
                                  setConceptChapterFilter('all');
                                  setConceptKindFilter('all');
                                  setConceptSearch('');
                                  setSelectedConceptId(match.id);
                                  handleSelectMethod('concepts-why');
                                }}
                                className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-bold sk-btn-subtle cursor-pointer whitespace-nowrap"
                              >
                                <Lightbulb className="w-3 h-3 text-amber-600" />
                                <span>Explore in Concepts &amp; Why?</span>
                              </button>
                            </div>
                            <div className="text-[11px] text-[var(--sk-body)] leading-relaxed">
                              <MathText text={relatedTopicConcepts[0].keyTakeaway} />
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Method Self-Audit */}
                  <div className="space-y-2 pt-2 border-t border-[var(--sk-line)]">
                    <div className="text-xs font-extrabold text-[var(--sk-ink)]">
                      Method Self-Audit: {activeProblemView.prompts.reflectionPrompt}
                    </div>
                    <div className="grid grid-cols-1 gap-2">
                      {AUDIT_OPTIONS.map((opt) => {
                        const selected = auditSaved === opt.outcome;
                        return (
                          <button
                            key={opt.outcome}
                            type="button"
                            data-testid={`audit-btn-${opt.outcome}`}
                            onClick={(e) => handleCommitSelfAudit(opt.outcome, e)}
                            className={`text-left px-3 py-2 rounded-xl border-2 transition-colors cursor-pointer ${
                              selected
                                ? `${opt.toneClass} ring-2 ring-[var(--sk-ink)]`
                                : `${opt.toneClass}`
                            }`}
                          >
                            <div className="text-xs font-extrabold">{opt.label}</div>
                            <div className="text-[11px] opacity-85">{opt.detail}</div>
                          </button>
                        );
                      })}
                    </div>

                    {auditSaved && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span className="text-xs font-semibold text-emerald-800">
                          Saved &amp; scheduled for 48h retrieval.
                        </span>
                        {activeMethod === 'pyramid-build' && pyramidTier < 3 && (
                          <button
                            type="button"
                            onClick={() => setPyramidTier((pyramidTier + 1) as PyramidTierNumber)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold sk-btn-primary cursor-pointer"
                          >
                            <span>Continue to Tier {pyramidTier + 1}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {activeMethod === 'blank-solve' && (
                          <button
                            type="button"
                            onClick={() => setBlankAttempt((a) => a + 1)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold sk-btn-primary cursor-pointer"
                          >
                            <span>Next Problem</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                        {activeMethod === 'retrieval-48h' && (
                          <button
                            type="button"
                            onClick={handleQueueCustomBlankTo48h}
                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold sk-btn-secondary cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            <span>Reset 48h Timer</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Right / Bottom Zone: Math Scratchpad Canvas */}
          <div data-testid="practice-scratchpad-column" className="lg:col-span-7 lg:sticky lg:top-20">
            <MathScratchpadCanvas
              storageKey={activeProblemView.workspaceKey}
              paperPattern={prefs.paperPattern}
              onChangePaperPattern={handleChangePattern}
              titleLabel={activeProblemView.titleLabel}
            />
          </div>
        </section>
      )}

      {/* Method 4: Key Concepts & Common "Why?" Two-Zone Stage */}
      {activeMethod === 'concepts-why' && (
        <section
          data-testid="concepts-why-stage"
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          <div className="lg:col-span-5 space-y-3.5">
            {/* Topic Picker / Navigator */}
            <div className="sk-card p-3.5 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-[var(--sk-ink)]">
                  Concept Deck ({filteredConcepts.length}{' '}
                  {filteredConcepts.length === 1 ? 'prompt' : 'prompts'})
                </span>
                {filteredConcepts.length > 0 && (
                  <span className="text-xs font-mono font-semibold text-[var(--sk-dim)] tabular-nums">
                    {activeConceptIndex + 1} / {filteredConcepts.length}
                  </span>
                )}
              </div>

              {filteredConcepts.length > 0 ? (
                <select
                  aria-label="Select Key Concept or Common Why prompt"
                  data-testid="concept-item-select"
                  value={activeConcept?.id ?? ''}
                  onChange={(e) => setSelectedConceptId(e.target.value)}
                  className="w-full sk-input px-2.5 py-2 text-xs font-semibold"
                >
                  {filteredConcepts.map((item, idx) => (
                    <option key={item.id} value={item.id}>
                      {idx + 1}. [{item.topicId}] {formatPlainConceptTitle(item.shortTitle)}
                    </option>
                  ))}
                </select>
              ) : (
                <div className="py-3 text-xs text-[var(--sk-dim)] space-y-2">
                  <p>No concept prompts match your current search or filters.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setConceptChapterFilter('all');
                      setConceptKindFilter('all');
                      setConceptSearch('');
                      setSelectedConceptId(null);
                    }}
                    className="px-3 py-1.5 text-xs font-bold sk-btn-secondary cursor-pointer"
                  >
                    Reset Concept Filters
                  </button>
                </div>
              )}
            </div>

            {activeConcept && (
              <>
                {/* Conceptual Prompt Card */}
                <article className="sk-card p-4 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--sk-dim)]">
                    <span>
                      {subject} · Topic {activeConcept.topicId} · {activeConcept.tier}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border font-sans text-[11px] font-bold ${
                        activeConcept.kind === 'key-concept'
                          ? 'border-indigo-200 bg-indigo-50 text-indigo-900'
                          : 'border-amber-200 bg-amber-50 text-amber-950'
                      }`}
                    >
                      <Lightbulb className="w-3 h-3 shrink-0" />
                      <span>
                        {activeConcept.kind === 'key-concept'
                          ? 'Key Concept'
                          : 'Common "Why?"'}
                      </span>
                    </span>
                  </div>

                  <div className="text-xs font-semibold text-[var(--sk-dim)]">
                    <MathText text={activeConcept.topicTitle} />
                  </div>

                  <h2 className="font-display text-base sm:text-lg font-extrabold text-[var(--sk-ink)] leading-snug">
                    <MathText text={activeConcept.shortTitle} />
                  </h2>

                  <div className="text-sm font-medium text-[var(--sk-ink)] leading-relaxed pt-0.5">
                    <MathText text={activeConcept.question} />
                  </div>
                </article>

                {/* Active Recall Before Reveal */}
                <section className="sk-card p-4 space-y-3">
                  <div className="space-y-0.5">
                    <h3 className="font-display text-sm font-extrabold text-[var(--sk-ink)]">
                      Explain First (Active Recall)
                    </h3>
                    <p className="text-xs text-[var(--sk-dim)]">
                      State the rule in your own words or sketch an example/diagram on the right before revealing the breakdown.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {activeConcept.strategyTags.map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() =>
                          setConceptAttemptNote((prev) => {
                            if (prev.toLowerCase().includes(tag.toLowerCase())) return prev;
                            return prev.trim() ? `${prev.trim()} · ${tag}` : tag;
                          })
                        }
                        className="px-2 py-1 text-[11px] font-semibold rounded-lg border border-[var(--sk-line)] bg-[var(--sk-surface)] text-[var(--sk-ink)] hover:bg-[var(--sk-chip)] cursor-pointer"
                      >
                        + {tag}
                      </button>
                    ))}
                  </div>

                  <textarea
                    id="concept-attempt-note"
                    data-testid="concept-attempt-textarea"
                    rows={3}
                    value={conceptAttemptNote}
                    onChange={(e) => setConceptAttemptNote(e.target.value)}
                    placeholder="In your own words: why does this hold, or what example / counter-example proves it?"
                    className="w-full sk-input px-3 py-2 text-xs sm:text-sm leading-snug resize-y"
                  />

                  {!conceptRevealed ? (
                    <button
                      type="button"
                      data-testid="reveal-concept-btn"
                      onClick={() => setConceptRevealed(true)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold sk-btn-primary cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Reveal Intuition &amp; Exam Rule</span>
                    </button>
                  ) : (
                    <div
                      data-testid="concept-explanation-panel"
                      className="pt-3 border-t border-[var(--sk-line)] space-y-3"
                    >
                      <div className="p-3 rounded-xl bg-[var(--sk-chip)] border border-[var(--sk-line)] text-xs text-[var(--sk-ink)] leading-relaxed">
                        <div className="font-extrabold text-[var(--sk-pri)] uppercase tracking-wide text-[10px] mb-1">
                          Key Takeaway
                        </div>
                        <MathText text={activeConcept.keyTakeaway} />
                      </div>

                      <div className="p-3 rounded-xl bg-[var(--sk-surface)] border border-[var(--sk-line)] text-xs text-[var(--sk-body)] leading-relaxed space-y-1">
                        <div className="font-extrabold text-[var(--sk-ink)]">
                          1. Everyday Intuition
                        </div>
                        <MathText text={activeConcept.intuition} />
                      </div>

                      <div className="p-3 rounded-xl bg-[var(--sk-surface)] border border-[var(--sk-line)] text-xs text-[var(--sk-body)] leading-relaxed space-y-1">
                        <div className="font-extrabold text-[var(--sk-ink)]">
                          2. Formal Rule &amp; Exam Definition
                        </div>
                        <MathText text={activeConcept.formalRule} />
                      </div>

                      <div className="p-3 rounded-xl bg-emerald-50/60 border border-emerald-200 text-xs text-emerald-950 leading-relaxed space-y-1">
                        <div className="font-extrabold">
                          3. Example vs Non-Example
                        </div>
                        <MathText text={activeConcept.contrastExample} />
                      </div>

                      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed space-y-1">
                        <div className="font-extrabold">
                          4. Common Misconception Avoided
                        </div>
                        <MathText text={activeConcept.commonMisconception} />
                      </div>

                      {/* Bridge Actions -> Practice Problem / Full Notes */}
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          data-testid="concept-practice-blank-btn"
                          onClick={() => {
                            setBlankFilterChapter(activeConcept.chapterId);
                            setPrefs((prev) => ({
                              ...prev,
                              method: 'blank-solve',
                              sourceFilter: 'all',
                              chapterBySubject: {
                                ...prev.chapterBySubject,
                                [subject]: activeConcept.chapterId,
                              },
                              topicBySubject: {
                                ...prev.topicBySubject,
                                [subject]: activeConcept.topicId,
                              },
                            }));
                            setBlankAttempt(1);
                            onNavigate({
                              view: 'practice-session',
                              subject,
                              method: 'blank-solve',
                            });
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold sk-btn-primary cursor-pointer"
                        >
                          <PenTool className="w-3.5 h-3.5" />
                          <span>Practice Topic {activeConcept.topicId}</span>
                        </button>

                        <button
                          type="button"
                          data-testid="concept-review-notes-btn"
                          onClick={() =>
                            onNavigate({
                              view: 'notes',
                              subject,
                              chapterId: activeConcept.chapterId,
                              topicId: activeConcept.topicId,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold sk-btn-subtle cursor-pointer"
                        >
                          <BookOpen className="w-3.5 h-3.5 text-[var(--sk-pri)]" />
                          <span>Review Full Notes</span>
                        </button>
                      </div>

                      {/* Self-Audit into 48h Retrieval */}
                      <div className="space-y-2 pt-2 border-t border-[var(--sk-line)]">
                        <div className="text-xs font-extrabold text-[var(--sk-ink)]">
                          Concept Audit: Can you explain why this works without peeking?
                        </div>
                        <div className="grid grid-cols-1 gap-2">
                          {AUDIT_OPTIONS.map((opt) => {
                            const selected = conceptAuditSaved === opt.outcome;
                            return (
                              <button
                                key={opt.outcome}
                                type="button"
                                data-testid={`concept-audit-btn-${opt.outcome}`}
                                onClick={(e) => {
                                  const elapsedSec = Math.max(
                                    25,
                                    Math.round((Date.now() - questionStartMsRef.current) / 1000)
                                  );
                                  setConceptAuditSaved(opt.outcome);
                                  if (opt.outcome === 'mastered') {
                                    triggerSakugaBurst(
                                      e,
                                      getActiveSubjectVfxVariant('primary'),
                                      'CLEAR!'
                                    );
                                    onClearWeakTopic?.(activeConcept.topicId);
                                  } else if (opt.outcome === 'gap') {
                                    onFlagWeakTopics?.([activeConcept.topicId]);
                                  }
                                  onRecordStudyActivity?.({
                                    subject,
                                    title: `Concept & Why (${activeConcept.topicId}): ${formatPlainConceptTitle(activeConcept.shortTitle)}`,
                                    mode: 'concepts-why',
                                    durationSeconds: elapsedSec,
                                    scorePct:
                                      opt.outcome === 'mastered'
                                        ? 100
                                        : opt.outcome === 'slip'
                                          ? 70
                                          : 35,
                                  });
                                  setRetrievalStore((prev) =>
                                    scheduleTopicFor48hRetrieval(prev, {
                                      subject,
                                      chapterId: activeConcept.chapterId,
                                      topicId: activeConcept.topicId,
                                      topicTitle: activeConcept.topicTitle,
                                      questionPrompt: activeConcept.question,
                                      sourceRef: activeConcept.shortTitle,
                                      outcome: opt.outcome,
                                      reasoningNote: conceptAttemptNote.trim(),
                                    })
                                  );
                                  onShowToast?.(
                                    `Concept ${activeConcept.topicId} saved to the 48-Hour Retrieval queue.`
                                  );
                                }}
                                className={`text-left px-3 py-2 rounded-xl border-2 transition-colors cursor-pointer ${
                                  selected
                                    ? `${opt.toneClass} ring-2 ring-[var(--sk-ink)]`
                                    : opt.toneClass
                                }`}
                              >
                                <div className="text-xs font-extrabold">{opt.label}</div>
                                <div className="text-[11px] opacity-85">{opt.detail}</div>
                              </button>
                            );
                          })}
                        </div>

                        {conceptAuditSaved && filteredConcepts.length > 1 && (
                          <div className="flex items-center justify-between gap-2 pt-1">
                            <span className="text-xs font-semibold text-emerald-800">
                              Saved &amp; scheduled for 48h retrieval.
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const nextIdx =
                                  (activeConceptIndex + 1) % filteredConcepts.length;
                                setSelectedConceptId(filteredConcepts[nextIdx].id);
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-bold sk-btn-primary cursor-pointer"
                            >
                              <span>Next Concept</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </section>
              </>
            )}
          </div>

          {/* Right / Bottom Zone: Visual Sketch & Diagram Scratchpad */}
          <div data-testid="concept-scratchpad-column" className="lg:col-span-7 lg:sticky lg:top-20">
            <MathScratchpadCanvas
              storageKey={`ps-concept:${subject}:${activeConcept?.id ?? 'default'}`}
              paperPattern={prefs.paperPattern}
              onChangePaperPattern={handleChangePattern}
              titleLabel={
                activeConcept
                  ? `Concept & Why · ${subject} Topic ${activeConcept.topicId}`
                  : `Concept & Why · ${subject}`
              }
            />
          </div>
        </section>
      )}

      <PracticeMethodTutorialModal
        open={tutorialOpen}
        activeMethod={activeMethod}
        onClose={() => {
          setTutorialOpen(false);
          writePracticeTutorialSeen(true);
        }}
        onApplyMethod={(method) => {
          setTutorialOpen(false);
          writePracticeTutorialSeen(true);
          handleSelectMethod(method);
        }}
      />
    </main>
  );
};
