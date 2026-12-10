import type {
  PracticeQuestion,
  SubjectCode,
  SubtopicNote,
  SyllabusChapter,
  TopicalPaperPack,
} from '../types/syllabus';
import { PRACTICE_QUESTION_BANK } from '../data/practiceBank';
import { PRACTICE_QUESTION_BANK_0606 } from '../data/practiceBank0606';
import {
  TOPICAL_PAST_PAPER_QUESTIONS_0580,
  TOPICAL_PAST_PAPER_QUESTIONS_0606,
} from '../data/topicalPracticeQuestions';
import { ALL_SUBTOPICS_0580 } from '../data/syllabus0580';
import { ALL_SUBTOPICS_0606 } from '../data/syllabus0606';
import { TOPICAL_PAPERS_0580 } from '../data/topicalPapers0580';
import { TOPICAL_PAPERS_0606 } from '../data/topicalPapers0606';
import { findTopicalPapersForTopic } from './topicalPapers';
import { generateMockExamQuestions } from './questionGenerator';
import { generate0606MockQuestions } from './questionGenerator0606';
import {
  CONCEPTUAL_QUESTIONS_0580,
  CONCEPTUAL_QUESTIONS_0606,
  type ConceptualQuestionItem,
  type ConceptQuestionKind,
} from '../data/conceptualQuestions';

export type { ConceptualQuestionItem, ConceptQuestionKind };

export type PracticeMethodId =
  | 'blank-solve'
  | 'pyramid-build'
  | 'retrieval-48h'
  | 'concepts-why';
export type PracticeSourceFilter =
  | 'all'
  | 'topical-past-paper'
  | 'generated'
  | 'notes'
  | 'concept-why'
  | 'bank-and-drill';
export type QuestionOrigin =
  | 'topical-paper'
  | 'past-paper'
  | 'generated'
  | 'study-notes'
  | 'concept-why';
export type DifficultyLevel = 'easy' | 'medium' | 'challenging';
export type BlankDifficultyFilter = 'auto' | DifficultyLevel;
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
  origin: QuestionOrigin;
  difficulty: DifficultyLevel;
  matchingPack?: TopicalPaperPack;
  prompts: DoingMathPrompts;
}

export interface PyramidTierCard {
  tier: PyramidTierNumber;
  label: string;
  subtitle: string;
  reasoningFocus: string;
  question: PracticeQuestion;
  signature: string;
  origin: QuestionOrigin;
  difficulty: DifficultyLevel;
  matchingPack?: TopicalPaperPack;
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
  sourceFilter?: PracticeSourceFilter;
  difficultyFilter?: BlankDifficultyFilter;
  chapterBySubject: Record<SubjectCode, number>;
  topicBySubject: Record<SubjectCode, string | 'all'>;
}

export function getPyramidChapterKey(subject: SubjectCode, chapterId: number): string {
  return `${subject}:ch:${chapterId}`;
}

export function getRetrievalItemId(subject: SubjectCode, topicId: string): string {
  return `${subject}:${topicId}`;
}

export function getSubtopicForQuestion(
  subject: SubjectCode,
  topicId: string
): SubtopicNote | undefined {
  const list = subject === '0606' ? ALL_SUBTOPICS_0606 : ALL_SUBTOPICS_0580;
  return list.find((item) => item.id === topicId);
}

export function buildDoingMathPrompts(
  question: Pick<PracticeQuestion, 'chapterId' | 'topicId' | 'topicTitle' | 'paperType'>,
  subject: SubjectCode,
  subtopicOverride?: SubtopicNote
): DoingMathPrompts {
  const subtopic = subtopicOverride ?? getSubtopicForQuestion(subject, question.topicId);
  const titleLower = `${question.topicTitle} ${subtopic?.title ?? ''} ${subtopic?.summary ?? ''}`.toLowerCase();

  if (
    titleLower.includes('coordinate') ||
    titleLower.includes('gradient') ||
    titleLower.includes('midpoint') ||
    titleLower.includes('perpendicular') ||
    titleLower.includes('parallel line') ||
    titleLower.includes('linear graph') ||
    titleLower.includes('straight-line') ||
    titleLower.includes('circle') && (titleLower.includes('tangent') || titleLower.includes('equation'))
  ) {
    return {
      knownsPlaceholder:
        'Write down given points (x, y), line equations, whether perpendicular/bisector passes through midpoint M or named point P, and target form (y=mx+c or px+qy=r)...',
      strategyPrompt:
        'How will you relate gradients, midpoints, or simultaneous intersections before substituting?',
      strategyTags: [
        'Isolate y to Read m',
        'Check m1 × m2 = -1 vs Equal m',
        'Midpoint M vs Point P',
        'Convert to px + qy = r / Surd',
      ],
      reflectionPrompt:
        'Check negative reciprocals, equation rearrangements, and whether both answers (±√) apply.',
    };
  }

  if (
    titleLower.includes('vector') ||
    titleLower.includes('trapezium') ||
    titleLower.includes('collinear')
  ) {
    return {
      knownsPlaceholder:
        'Sketch a quick path diagram, label known vectors a, b (or i, j), ratios (e.g. AN:NB), and target path...',
      strategyPrompt:
        'Which tip-to-tail path expresses the unknown vector in terms of base vectors?',
      strategyTags: [
        'Trace Arrow Path',
        'Check Parallel Scalar k',
        'Shared Point -> Collinear',
        'Equate i / j or Base Coeffs',
      ],
      reflectionPrompt:
        'Did you check the sign/direction of reversed vectors and state a shared point for collinearity?',
    };
  }

  if (
    titleLower.includes('trig') ||
    titleLower.includes('geometry') ||
    titleLower.includes('mensuration') ||
    titleLower.includes('radian') ||
    titleLower.includes('bearing') ||
    titleLower.includes('angle') ||
    titleLower.includes('polygon') ||
    titleLower.includes('sector')
  ) {
    return {
      knownsPlaceholder:
        'List given lengths, angles, units, quadrant/domain bounds, and what quantity you need to find...',
      strategyPrompt:
        'Which sketch, unit circle symmetry, or geometric rule bridges the given data to the target?',
      strategyTags: [
        'Sketch Labelled Diagram',
        titleLower.includes('cosine') || titleLower.includes('sine')
          ? 'Pair (Sine) vs No-Pair (Cosine)'
          : 'Angle / Theorem Link',
        'Check ASTC Quadrant / Sign',
        'Check Units & Deg/Rad',
      ],
      reflectionPrompt:
        'Were your sketch, ASTC sign, and degree/radian mode verified without guessing values?',
    };
  }

  if (
    titleLower.includes('probab') ||
    titleLower.includes('stat') ||
    titleLower.includes('permutation') ||
    titleLower.includes('combination') ||
    titleLower.includes('histogram') ||
    titleLower.includes('cumulative') ||
    titleLower.includes('stem') ||
    titleLower.includes('median') ||
    titleLower.includes('data')
  ) {
    return {
      knownsPlaceholder:
        'Identify sample space, continuous 0.5 boundary gaps, class widths/frequencies, or replacement conditions...',
      strategyPrompt:
        'Which visual or formula avoids boundary, double-counting, or frequency-density slips?',
      strategyTags: [
        'Draw Tree / Two-Way Grid',
        'With vs Without Replacement',
        'Addition Law / Complement',
        'Check Continuous Class Widths',
      ],
      reflectionPrompt:
        'Did you check continuous boundary gaps (±0.5), frequency density, or whether items were replaced?',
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
    titleLower.includes('polynomial') ||
    titleLower.includes('equation') ||
    titleLower.includes('surd')
  ) {
    return {
      knownsPlaceholder:
        'Write down the equation/function, domain bounds, discriminant condition, or target algebraic form...',
      strategyPrompt:
        'Which algebraic rewrite (quadratic form, completing the square, discriminant, or rule) comes first?',
      strategyTags: [
        'Check Domain & Bounds',
        'Pick Quadratic / Surd Form',
        subject === '0606' ? 'Discriminant / Chain Rule' : 'Complete Square / Factorise',
        'Back-Substitute & Verify',
      ],
      reflectionPrompt:
        'Verify every sign change, rejected negative/extraneous root, and exact simplified form.',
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

function buildPlainAcceptedAnswers(latexAnswer: string): string[] {
  const candidates = new Set<string>();
  const stripped = latexAnswer
    .replace(/\$/g, '')
    .replace(/\\text\{([^}]*)\}/g, '$1')
    .replace(/\\mathrm\{([^}]*)\}/g, '$1')
    .replace(/\\overrightarrow\{([^}]*)\}/g, '$1')
    .replace(/\\mathbf\{([^}]*)\}/g, '$1')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
    .replace(/\\dfrac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
    .replace(/\\tfrac\{([^{}]+)\}\{([^{}]+)\}/g, '$1/$2')
    .replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)')
    .replace(/\\le/g, '<=')
    .replace(/\\ge/g, '>=')
    .replace(/\\times/g, '*')
    .replace(/\\cdot/g, '*')
    .replace(/\\approx/g, '=')
    .replace(/\\pm/g, '±')
    .replace(/\\circ/g, '')
    .replace(/\\,/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  if (stripped) {
    candidates.add(stripped);
    const eqVal = stripped.match(/^[a-z]\s*=\s*([-+]?\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)?)$/i);
    if (eqVal) {
      candidates.add(eqVal[1]);
    }
  }
  return Array.from(candidates);
}

export function buildNoteDerivedQuestions(
  subject: SubjectCode,
  chapterId?: number | 'all',
  topicId?: string
): Array<{ question: PracticeQuestion; signature: string }> {
  const subtopics = subject === '0606' ? ALL_SUBTOPICS_0606 : ALL_SUBTOPICS_0580;
  const filtered = subtopics.filter((st) => {
    if (topicId && topicId !== 'all') return st.id === topicId;
    if (typeof chapterId === 'number') return st.chapterId === chapterId;
    return true;
  });

  const derived: Array<{ question: PracticeQuestion; signature: string }> = [];

  for (const st of filtered) {
    const defaultTier: 'Core' | 'Extended' =
      st.tier === 'Core & Extended' ? 'Core' : 'Extended';

    st.workedExamples.forEach((ex, idx) => {
      const id = `note-${subject}-${st.id}-ex-${idx}`;
      const markScheme = ex.steps.map((step, stepIdx) => ({
        code: `S${stepIdx + 1}`,
        detail: step,
      }));
      if (ex.markSchemeNotes) {
        markScheme.push({ code: 'MS', detail: ex.markSchemeNotes });
      }
      const inferredMarks =
        typeof ex.marks === 'number' && ex.marks > 0
          ? ex.marks
          : ex.steps.length >= 4
            ? 4
            : Math.max(2, ex.steps.length);
      const paperType: 'Calculator' | 'Non-Calculator' =
        st.quickCheck.paperType ??
        (defaultTier === 'Core' ? 'Non-Calculator' : 'Calculator');

      derived.push({
        signature: `note:${subject}:${st.id}:ex:${idx}`,
        question: {
          id,
          chapterId: st.chapterId,
          topicId: st.id,
          topicTitle: st.title,
          tier: defaultTier,
          paperType,
          marks: inferredMarks,
          sourceRef: `Study Notes · ${st.code} ${ex.title}`,
          question: ex.question,
          questionType: 'text',
          correctAnswer: ex.answer,
          acceptedAnswers: buildPlainAcceptedAnswers(ex.answer),
          markScheme,
          fullSolution: `${ex.steps.join(' ')}${ex.markSchemeNotes ? ` (Mark Scheme: ${ex.markSchemeNotes})` : ''}`,
        },
      });
    });

    const qc = st.quickCheck;
    const qcMarks =
      typeof qc.marks === 'number' && qc.marks > 0 ? qc.marks : 2;
    const qcPaperType: 'Calculator' | 'Non-Calculator' =
      qc.paperType ?? (defaultTier === 'Core' ? 'Non-Calculator' : 'Calculator');

    derived.push({
      signature: `note:${subject}:${st.id}:qc`,
      question: {
        id: `note-${subject}-${st.id}-qc`,
        chapterId: st.chapterId,
        topicId: st.id,
        topicTitle: st.title,
        tier: defaultTier,
        paperType: qcPaperType,
        marks: qcMarks,
        sourceRef: `Quick Check · ${st.code} ${st.title}`,
        question: qc.prompt,
        questionType: typeof qc.numericAnswer === 'number' ? 'numeric' : 'text',
        correctAnswer: qc.answer,
        acceptedAnswers: qc.acceptedAnswers ?? buildPlainAcceptedAnswers(qc.answer),
        numericAnswer: qc.numericAnswer,
        tolerance: qc.tolerance,
        unit: qc.unit,
        markScheme: [
          { code: 'Hint', detail: qc.hint },
          { code: 'A1', detail: qc.solution },
        ],
        fullSolution: qc.solution,
      },
    });
  }

  return derived;
}

export function getMatchingTopicalPack(
  subject: SubjectCode,
  topicId: string
): TopicalPaperPack | undefined {
  const packs = subject === '0606' ? TOPICAL_PAPERS_0606 : TOPICAL_PAPERS_0580;
  return findTopicalPapersForTopic(topicId, packs)[0];
}

export function getConceptualQuestions(
  subject: SubjectCode,
  options?: {
    chapterId?: number | 'all';
    topicId?: string;
    kind?: 'all' | ConceptQuestionKind;
    search?: string;
  }
): ConceptualQuestionItem[] {
  const base = subject === '0606' ? CONCEPTUAL_QUESTIONS_0606 : CONCEPTUAL_QUESTIONS_0580;
  const chapterId = options?.chapterId ?? 'all';
  const topicId = options?.topicId;
  const kind = options?.kind ?? 'all';
  const search = options?.search?.trim().toLowerCase() ?? '';

  return base.filter((item) => {
    if (topicId && topicId !== 'all' && item.topicId !== topicId) {
      return false;
    }
    if (typeof chapterId === 'number' && item.chapterId !== chapterId) {
      return false;
    }
    if (kind !== 'all' && item.kind !== kind) {
      return false;
    }
    if (search) {
      const hay = `${item.topicId} ${item.topicTitle} ${item.shortTitle} ${item.question} ${item.keyTakeaway}`.toLowerCase();
      if (!hay.includes(search)) return false;
    }
    return true;
  });
}

export function getRelatedConceptsForTopic(
  subject: SubjectCode,
  topicId: string,
  chapterId?: number
): ConceptualQuestionItem[] {
  const exact = getConceptualQuestions(subject, { topicId });
  if (exact.length > 0) return exact;
  if (typeof chapterId === 'number') {
    return getConceptualQuestions(subject, { chapterId });
  }
  const inferredChapter = Number(topicId.split('.')[0]);
  if (inferredChapter > 0) {
    return getConceptualQuestions(subject, { chapterId: inferredChapter });
  }
  return [];
}

export function conceptualItemToPracticeQuestion(
  item: ConceptualQuestionItem
): { question: PracticeQuestion; signature: string } {
  const kindLabel = item.kind === 'key-concept' ? 'Key Concept' : 'Common "Why?"';
  return {
    signature: `concept:${item.subject}:${item.id}`,
    question: {
      id: item.id,
      chapterId: item.chapterId,
      topicId: item.topicId,
      topicTitle: item.topicTitle,
      tier: item.tier,
      paperType: item.tier === 'Core' ? 'Non-Calculator' : 'Calculator',
      marks: item.marks,
      sourceRef: `${kindLabel} · ${item.shortTitle}`,
      question: item.question,
      questionType: 'text',
      correctAnswer: item.keyTakeaway,
      acceptedAnswers: [item.keyTakeaway],
      markScheme: [
        { code: 'Intuition', detail: item.intuition },
        { code: 'Rule', detail: item.formalRule },
        { code: 'Contrast', detail: item.contrastExample },
        { code: 'Pitfall', detail: item.commonMisconception },
      ],
      fullSolution: `${item.intuition} ${item.formalRule}`,
    },
  };
}

export function classifyQuestionOrigin(
  signature: string,
  question: Pick<PracticeQuestion, 'sourceRef' | 'id'>
): QuestionOrigin {
  if (signature.startsWith('concept:')) {
    return 'concept-why';
  }
  if (signature.startsWith('topical:') || /topical paper/i.test(question.sourceRef)) {
    return 'topical-paper';
  }
  if (signature.startsWith('bank:') || /past paper/i.test(question.sourceRef)) {
    return 'past-paper';
  }
  if (signature.startsWith('note:')) {
    return 'study-notes';
  }
  return 'generated';
}

export function classifyQuestionDifficulty(
  question: Pick<PracticeQuestion, 'id' | 'marks' | 'tier' | 'questionType' | 'markScheme' | 'question' | 'sourceRef'>
): DifficultyLevel {
  const schemeLen = question.markScheme?.length ?? 1;
  const text = `${question.question} ${question.sourceRef}`;
  const isStretchCue =
    /\b(show that|prove|hence|perpendicular bisector|foot of|trapezium|collinear|constant term|independent of x|discriminant|tangent to the curve|definite integral|collision|without replacement|frequency density|cosine rule|bearing)\b/i.test(
      text
    );

  if (
    /hard|stretch|challenging/i.test(question.id) ||
    question.marks >= 4 ||
    schemeLen >= 4 ||
    (question.marks >= 3 && isStretchCue)
  ) {
    return 'challenging';
  }

  if (
    /easy/i.test(question.id) ||
    (question.marks <= 2 &&
      (question.tier === 'Core' || question.questionType === 'mcq' || schemeLen <= 2))
  ) {
    return 'easy';
  }

  return 'medium';
}

export function getTargetDifficultyForRetrieval(
  item: Pick<RetrievalItemRecord, 'cycle' | 'lastOutcome'>
): { difficulty: DifficultyLevel; rationale: string } {
  if (item.cycle >= 2) {
    return {
      difficulty: 'challenging',
      rationale: 'Cycle 2+ · Challenging Retention Retest',
    };
  }
  if (item.lastOutcome === 'gap') {
    return {
      difficulty: 'easy',
      rationale: 'Gap Recovery · Easy Foundation Rebuild',
    };
  }
  return {
    difficulty: 'medium',
    rationale: 'Cycle 1 · Medium Exam Recall Check',
  };
}

interface TaggedPoolEntry {
  q: PracticeQuestion;
  sig: string;
  origin: QuestionOrigin;
  difficulty: DifficultyLevel;
}

function getPoolForSubject(
  subject: SubjectCode,
  chapterId?: number | 'all',
  topicId?: string,
  attemptNumber = 1,
  avoidSignatures?: Set<string>,
  sourceFilter: PracticeSourceFilter = 'all'
): { entries: TaggedPoolEntry[]; questions: PracticeQuestion[]; signatures: string[] } {
  const noteEntries: TaggedPoolEntry[] = buildNoteDerivedQuestions(
    subject,
    chapterId,
    topicId
  ).map((item) => {
    const origin: QuestionOrigin = 'study-notes';
    return {
      q: item.question,
      sig: item.signature,
      origin,
      difficulty: classifyQuestionDifficulty(item.question),
    };
  });

  const topicalSource =
    subject === '0606' ? TOPICAL_PAST_PAPER_QUESTIONS_0606 : TOPICAL_PAST_PAPER_QUESTIONS_0580;
  const bankSource =
    subject === '0606' ? PRACTICE_QUESTION_BANK_0606 : PRACTICE_QUESTION_BANK;

  const filterByScope = (
    list: PracticeQuestion[],
    allowChapterFallback: boolean
  ): PracticeQuestion[] => {
    const exact = list.filter((q) => {
      if (topicId && topicId !== 'all') return q.topicId === topicId;
      if (typeof chapterId === 'number') return q.chapterId === chapterId;
      return true;
    });
    if (exact.length > 0 || !allowChapterFallback) return exact;
    if (typeof chapterId === 'number') {
      return list.filter((q) => q.chapterId === chapterId);
    }
    return list;
  };

  const topicalFiltered = filterByScope(topicalSource, sourceFilter === 'topical-past-paper');
  const bankFiltered = filterByScope(bankSource, sourceFilter === 'topical-past-paper');

  const topicalEntries: TaggedPoolEntry[] = topicalFiltered.map((q) => {
    const sig = `topical:${q.id}`;
    const origin = classifyQuestionOrigin(sig, q);
    return {
      q,
      sig,
      origin,
      difficulty: classifyQuestionDifficulty(q),
    };
  });

  const bankEntries: TaggedPoolEntry[] = bankFiltered.map((q) => {
    const sig = `bank:${q.id}`;
    const copy = { ...q, id: `${q.id}-v${attemptNumber}` };
    const origin = classifyQuestionOrigin(sig, copy);
    return {
      q: copy,
      sig,
      origin,
      difficulty: classifyQuestionDifficulty(copy),
    };
  });

  // Interleave topical/curated past-paper entries cleanly so both Easy and Challenging show up early
  const paperEntries: TaggedPoolEntry[] = [];
  const maxPaperLen = Math.max(topicalEntries.length, bankEntries.length);
  for (let i = 0; i < maxPaperLen; i += 1) {
    if (i < topicalEntries.length) paperEntries.push(topicalEntries[i]);
    if (i < bankEntries.length) paperEntries.push(bankEntries[i]);
  }

  const generated =
    subject === '0606'
      ? generate0606MockQuestions({
          mode: 'topical',
          attemptNumber,
          chapterId: chapterId ?? 'all',
          topicId: topicId && topicId !== 'all' ? topicId : undefined,
          avoidSignatures,
        })
      : generateMockExamQuestions({
          mode: 'topical',
          attemptNumber,
          chapterId: chapterId ?? 'all',
          topicId: topicId && topicId !== 'all' ? topicId : undefined,
          avoidSignatures,
        });

  const genEntries: TaggedPoolEntry[] = generated.questions.map((q, idx) => {
    const sig = generated.signatures[idx] ?? `gen:${q.id}`;
    return {
      q,
      sig,
      origin: 'generated',
      difficulty: classifyQuestionDifficulty(q),
    };
  });

  const mergedEntries: TaggedPoolEntry[] = [];
  const seenPromptHeads = new Set<string>();

  const pushUnique = (entry: TaggedPoolEntry) => {
    if (avoidSignatures?.has(entry.sig)) return;
    const normHead = entry.q.question.slice(0, 90).replace(/\s+/g, ' ').trim().toLowerCase();
    if (seenPromptHeads.has(normHead)) return;
    seenPromptHeads.add(normHead);
    mergedEntries.push(entry);
  };

  const rawConcepts = getConceptualQuestions(subject, {
    chapterId,
    topicId,
  });
  const scopedConcepts =
    rawConcepts.length > 0 || sourceFilter !== 'concept-why'
      ? rawConcepts
      : getConceptualQuestions(subject, {
          chapterId: typeof chapterId === 'number' ? chapterId : 'all',
        });
  const finalConcepts =
    scopedConcepts.length > 0 || sourceFilter !== 'concept-why'
      ? scopedConcepts
      : getConceptualQuestions(subject);

  const conceptEntries: TaggedPoolEntry[] = finalConcepts.map((item) => {
    const converted = conceptualItemToPracticeQuestion(item);
    return {
      q: converted.question,
      sig: converted.signature,
      origin: 'concept-why',
      difficulty: classifyQuestionDifficulty(converted.question),
    };
  });

  if (sourceFilter === 'notes') {
    noteEntries.forEach(pushUnique);
  } else if (sourceFilter === 'concept-why') {
    conceptEntries.forEach(pushUnique);
  } else if (sourceFilter === 'topical-past-paper') {
    paperEntries.forEach(pushUnique);
  } else if (sourceFilter === 'generated') {
    genEntries.forEach(pushUnique);
  } else if (sourceFilter === 'bank-and-drill') {
    const maxLen = Math.max(paperEntries.length, genEntries.length);
    for (let i = 0; i < maxLen; i += 1) {
      if (i < paperEntries.length) pushUnique(paperEntries[i]);
      if (i < genEntries.length) pushUnique(genEntries[i]);
    }
  } else {
    // Default mixed ('all'): balanced rotation of Topical/Past Paper + Generated + Study Notes + periodic Concepts & Why
    const maxLen = Math.max(
      paperEntries.length,
      genEntries.length,
      noteEntries.length,
      conceptEntries.length
    );
    let conceptCursor = 0;
    for (let i = 0; i < maxLen; i += 1) {
      if (i < paperEntries.length) pushUnique(paperEntries[i]);
      if (i < genEntries.length) pushUnique(genEntries[i]);
      if (i < noteEntries.length) pushUnique(noteEntries[i]);
      if (i % 2 === 1 && conceptCursor < conceptEntries.length) {
        pushUnique(conceptEntries[conceptCursor]);
        conceptCursor += 1;
      }
    }
    while (conceptCursor < conceptEntries.length) {
      pushUnique(conceptEntries[conceptCursor]);
      conceptCursor += 1;
    }
  }

  // Fallback if avoidSignatures or narrow scope filtered everything
  if (mergedEntries.length === 0) {
    const fallbackSource =
      sourceFilter === 'notes'
        ? noteEntries
        : sourceFilter === 'concept-why'
          ? conceptEntries
          : sourceFilter === 'topical-past-paper'
            ? paperEntries
            : sourceFilter === 'generated'
              ? genEntries
              : [...paperEntries, ...genEntries, ...noteEntries, ...conceptEntries];
    for (const e of fallbackSource) {
      mergedEntries.push(e);
    }
    if (mergedEntries.length === 0) {
      for (const e of [...paperEntries, ...genEntries, ...noteEntries, ...conceptEntries]) {
        mergedEntries.push(e);
      }
    }
  }

  return {
    entries: mergedEntries,
    questions: mergedEntries.map((e) => e.q),
    signatures: mergedEntries.map((e) => e.sig),
  };
}

export function buildBlankSolveProblem(params: {
  subject: SubjectCode;
  chapterId?: number | 'all';
  topicId?: string;
  attemptNumber?: number;
  avoidSignatures?: Set<string>;
  sourceFilter?: PracticeSourceFilter;
  difficulty?: BlankDifficultyFilter;
}): BlankSolveProblem {
  const {
    subject,
    chapterId = 'all',
    topicId,
    attemptNumber = 1,
    avoidSignatures,
    sourceFilter = 'all',
    difficulty = 'auto',
  } = params;

  const { entries } = getPoolForSubject(
    subject,
    chapterId,
    topicId,
    attemptNumber,
    avoidSignatures,
    sourceFilter
  );

  let pool = entries;
  if (difficulty !== 'auto') {
    const exactDiff = entries.filter((e) => e.difficulty === difficulty);
    if (exactDiff.length > 0) {
      pool = exactDiff;
    } else if (typeof chapterId === 'number') {
      // Expand within the same chapter when a single subtopic lacks an exact Easy/Challenging match
      const chRes = getPoolForSubject(
        subject,
        chapterId,
        'all',
        attemptNumber,
        avoidSignatures,
        sourceFilter
      );
      const chExact = chRes.entries.filter((e) => e.difficulty === difficulty);
      if (chExact.length > 0) {
        pool = chExact;
      } else {
        pool = [...entries].sort((a, b) =>
          difficulty === 'easy' ? a.q.marks - b.q.marks : b.q.marks - a.q.marks
        );
      }
    } else {
      pool = [...entries].sort((a, b) =>
        difficulty === 'easy' ? a.q.marks - b.q.marks : b.q.marks - a.q.marks
      );
    }
  }

  // Prefer open derivation / multi-mark questions over short MCQs when available
  const openCandidates = pool.filter((e) => e.q.questionType !== 'mcq');
  const prioritized = openCandidates.length > 0 ? openCandidates : pool;
  const pickIndex =
    prioritized.length > 0
      ? Math.abs((attemptNumber - 1) % prioritized.length)
      : 0;
  const chosen = prioritized[pickIndex] ?? pool[0];

  const fallbackQuestion =
    subject === '0606'
      ? PRACTICE_QUESTION_BANK_0606[0]
      : PRACTICE_QUESTION_BANK[0];
  const rawQuestion = chosen?.q ?? fallbackQuestion;
  const signature = chosen?.sig ?? `fallback:${rawQuestion.id}`;
  const origin: QuestionOrigin = chosen?.origin ?? classifyQuestionOrigin(signature, rawQuestion);
  const resolvedDifficulty: DifficultyLevel =
    chosen?.difficulty ?? classifyQuestionDifficulty(rawQuestion);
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
    origin,
    difficulty: resolvedDifficulty,
    matchingPack: getMatchingTopicalPack(subject, question.topicId),
    prompts: buildDoingMathPrompts(question, subject),
  };
}

export function classifyQuestionPyramidTier(
  question: Pick<PracticeQuestion, 'id' | 'marks' | 'tier' | 'questionType' | 'markScheme' | 'question' | 'sourceRef'>
): PyramidTierNumber {
  const diff = classifyQuestionDifficulty(question);
  if (diff === 'challenging') return 3;
  if (diff === 'medium') return 2;
  return 1;
}

const PYRAMID_TIER_META: Record<
  PyramidTierNumber,
  { label: string; subtitle: string; reasoningFocus: string }
> = {
  1: {
    label: 'Tier 1 · Easy Base',
    subtitle: 'Foundational definitions, setup & direct skills (Easy)',
    reasoningFocus: 'Lock in the underlying definition and variable setup before computing.',
  },
  2: {
    label: 'Tier 2 · Medium Connected',
    subtitle: 'Linking 2–3 exam techniques smoothly (Medium)',
    reasoningFocus: 'Chain intermediate methods cleanly and keep algebraic/numeric working exact.',
  },
  3: {
    label: 'Tier 3 · Challenging Peak',
    subtitle: 'Topical & past-paper synthesis, proofs & stretch problems (Challenging)',
    reasoningFocus: 'Justify domain restrictions, multi-step proofs, and boundary checks.',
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
  const poolWithSigs = poolRes.entries.map((entry) => ({
    ...entry,
    naturalTier: classifyQuestionPyramidTier(entry.q),
  }));

  // Guarantee fallback items from subject pool if a narrow chapter has fewer than 3 distinct entries
  if (poolWithSigs.length < 3) {
    const globalRes = getPoolForSubject(subject, 'all', 'all', attemptNumber + 7);
    globalRes.entries.forEach((entry) => {
      if (!poolWithSigs.some((p) => p.q.id === entry.q.id)) {
        poolWithSigs.push({
          ...entry,
          naturalTier: classifyQuestionPyramidTier(entry.q),
        });
      }
    });
  }

  // Sort non-MCQ derivation/numeric items before MCQs, then ascending marks -> Easy to Challenging gradient
  const sorted = [...poolWithSigs].sort((a, b) => {
    const aMcq = a.q.questionType === 'mcq' ? 1 : 0;
    const bMcq = b.q.questionType === 'mcq' ? 1 : 0;
    if (aMcq !== bMcq) return aMcq - bMcq;
    if (a.naturalTier !== b.naturalTier) return a.naturalTier - b.naturalTier;
    if (a.q.marks !== b.q.marks) return a.q.marks - b.q.marks;
    return (a.q.markScheme?.length ?? 1) - (b.q.markScheme?.length ?? 1);
  });

  const usedIds = new Set<string>();
  const offset = Math.max(0, attemptNumber - 1);
  const pickRotated = (list: typeof sorted): TaggedPoolEntry | null => {
    if (list.length === 0) return null;
    const item = list[offset % list.length];
    usedIds.add(item.q.id);
    return item;
  };

  const pickForTier = (targetTier: PyramidTierNumber): TaggedPoolEntry => {
    const targetDifficulty: DifficultyLevel =
      targetTier === 1 ? 'easy' : targetTier === 2 ? 'medium' : 'challenging';

    // Tier 3 prefers Topical/Past-Paper synthesis or hard open derivations; Tier 1 prefers Easy open drills
    const exactOpen = sorted.filter(
      (item) =>
        item.difficulty === targetDifficulty &&
        item.q.questionType !== 'mcq' &&
        !usedIds.has(item.q.id)
    );
    const prioritizedOpen =
      targetTier === 3
        ? [
            ...exactOpen.filter(
              (item) => item.origin === 'topical-paper' || item.origin === 'past-paper'
            ),
            ...exactOpen.filter(
              (item) => item.origin !== 'topical-paper' && item.origin !== 'past-paper'
            ),
          ]
        : exactOpen;
    const chosenOpen = pickRotated(prioritizedOpen);
    if (chosenOpen) return chosenOpen;

    const exactMatch = sorted.filter(
      (item) => item.difficulty === targetDifficulty && !usedIds.has(item.q.id)
    );
    const chosenExact = pickRotated(exactMatch);
    if (chosenExact) return chosenExact;

    const orderedSearch = targetTier === 3 ? [...sorted].reverse() : sorted;
    const unusedFallbacks = orderedSearch.filter((item) => !usedIds.has(item.q.id));
    const chosenFallback = pickRotated(unusedFallbacks);
    if (chosenFallback) return chosenFallback;

    const backup =
      (targetTier === 3 ? sorted[sorted.length - 1] : sorted[Math.min(targetTier - 1, sorted.length - 1)]) ??
      sorted[0];
    return backup;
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
      origin: picked.origin,
      difficulty: picked.difficulty,
      matchingPack: getMatchingTopicalPack(subject, question.topicId),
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
    sourceFilter: 'all',
    difficultyFilter: 'auto',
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
      parsed.method === 'concepts-why' ||
      parsed.method === 'blank-solve'
        ? parsed.method
        : 'blank-solve';
    const paperPattern: ScratchpadPaperPattern =
      parsed.paperPattern === 'grid' ||
      parsed.paperPattern === 'dots' ||
      parsed.paperPattern === 'blank'
        ? parsed.paperPattern
        : 'dots';
    const sourceFilter: PracticeSourceFilter =
      parsed.sourceFilter === 'notes' ||
      parsed.sourceFilter === 'concept-why' ||
      parsed.sourceFilter === 'topical-past-paper' ||
      parsed.sourceFilter === 'generated' ||
      parsed.sourceFilter === 'bank-and-drill' ||
      parsed.sourceFilter === 'all'
        ? parsed.sourceFilter
        : 'all';
    const difficultyFilter: BlankDifficultyFilter =
      parsed.difficultyFilter === 'easy' ||
      parsed.difficultyFilter === 'medium' ||
      parsed.difficultyFilter === 'challenging' ||
      parsed.difficultyFilter === 'auto'
        ? parsed.difficultyFilter
        : 'auto';
    return {
      method,
      paperPattern,
      sourceFilter,
      difficultyFilter,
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
