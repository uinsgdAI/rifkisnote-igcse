import type { SubjectCode, SyllabusChapter } from '../types/syllabus';

export const loadNotesView = () =>
  import('../components/NotesView').then((m) => ({
    default: m.NotesView,
  }));

export const loadPastPapersView = () =>
  import('../components/PastPapersView').then((m) => ({
    default: m.PastPapersView,
  }));

export const loadPracticeExamView = () =>
  import('../components/PracticeExamView').then((m) => ({
    default: m.PracticeExamView,
  }));

export const loadPracticeSessionView = () =>
  import('../components/PracticeSessionView').then((m) => ({
    default: m.PracticeSessionView,
  }));

export const loadStudyDashboardView = () =>
  import('../components/StudyDashboardView').then((m) => ({
    default: m.StudyDashboardView,
  }));

export const loadFlashcardsView = () =>
  import('../components/FlashcardsView').then((m) => ({
    default: m.FlashcardsView,
  }));

export const loadFormulaSheetModal = () =>
  import('../components/FormulaSheetModal').then((m) => ({
    default: m.FormulaSheetModal,
  }));

export const loadGraphCalculatorModal = () =>
  import('../components/GraphCalculatorModal').then((m) => ({
    default: m.GraphCalculatorModal,
  }));

export async function loadSubjectSyllabus(subject: SubjectCode): Promise<SyllabusChapter[]> {
  if (subject === '0606') {
    const mod = await import('../data/syllabus0606');
    return mod.SYLLABUS_0606;
  }
  const mod = await import('../data/syllabus0580');
  return mod.SYLLABUS_0580;
}

let preloadedAll = false;

export function preloadAllAppViews(): Promise<void> {
  if (preloadedAll) return Promise.resolve();
  preloadedAll = true;
  return Promise.allSettled([
    loadStudyDashboardView(),
    loadNotesView(),
    loadPracticeExamView(),
    loadPracticeSessionView(),
    loadPastPapersView(),
    loadFlashcardsView(),
    loadFormulaSheetModal(),
    loadGraphCalculatorModal(),
    import('./pdfJsCache').then((m) => m.warmSharedPdfWorker()),
  ]).then(() => undefined);
}

export function preloadRouteView(
  target:
    | 'dashboard'
    | 'notes'
    | 'past-papers'
    | 'practice'
    | 'practice-session'
    | 'flashcards'
    | 'formula'
    | 'graph'
): void {
  if (target === 'dashboard') {
    void loadStudyDashboardView().catch(() => undefined);
  } else if (target === 'notes') {
    void loadNotesView().catch(() => undefined);
  } else if (target === 'past-papers') {
    void loadPastPapersView().catch(() => undefined);
  } else if (target === 'practice') {
    void loadPracticeExamView().catch(() => undefined);
  } else if (target === 'practice-session') {
    void loadPracticeSessionView().catch(() => undefined);
  } else if (target === 'flashcards') {
    void loadFlashcardsView().catch(() => undefined);
  } else if (target === 'formula') {
    void loadFormulaSheetModal().catch(() => undefined);
  } else if (target === 'graph') {
    void loadGraphCalculatorModal().catch(() => undefined);
  }
}
