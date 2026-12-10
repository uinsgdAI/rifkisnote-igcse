import type { SubjectCode, SyllabusChapter } from '../types/syllabus';
import { importWithChunkRecovery } from './chunkRecovery';

export const loadNotesView = () =>
  importWithChunkRecovery(() =>
    import('../components/NotesView').then((m) => ({
      default: m.NotesView,
    }))
  );

export const loadPastPapersView = () =>
  importWithChunkRecovery(() =>
    import('../components/PastPapersView').then((m) => ({
      default: m.PastPapersView,
    }))
  );

export const loadPracticeExamView = () =>
  importWithChunkRecovery(() =>
    import('../components/PracticeExamView').then((m) => ({
      default: m.PracticeExamView,
    }))
  );

export const loadPracticeSessionView = () =>
  importWithChunkRecovery(() =>
    import('../components/PracticeSessionView').then((m) => ({
      default: m.PracticeSessionView,
    }))
  );

export const loadStudyDashboardView = () =>
  importWithChunkRecovery(() =>
    import('../components/StudyDashboardView').then((m) => ({
      default: m.StudyDashboardView,
    }))
  );

export const loadFlashcardsView = () =>
  importWithChunkRecovery(() =>
    import('../components/FlashcardsView').then((m) => ({
      default: m.FlashcardsView,
    }))
  );

export const loadFormulaSheetModal = () =>
  importWithChunkRecovery(() =>
    import('../components/FormulaSheetModal').then((m) => ({
      default: m.FormulaSheetModal,
    }))
  );

export const loadGraphCalculatorModal = () =>
  importWithChunkRecovery(() =>
    import('../components/GraphCalculatorModal').then((m) => ({
      default: m.GraphCalculatorModal,
    }))
  );

export async function loadSubjectSyllabus(subject: SubjectCode): Promise<SyllabusChapter[]> {
  if (subject === '0606') {
    const mod = await importWithChunkRecovery(() => import('../data/syllabus0606'));
    return mod.SYLLABUS_0606;
  }
  const mod = await importWithChunkRecovery(() => import('../data/syllabus0580'));
  return mod.SYLLABUS_0580;
}

let preloadedLightViews = false;
let warmedPdfEngine = false;

export function preloadPriorityRouteFor(currentView: string): Promise<void> {
  if (currentView === 'dashboard') {
    return loadNotesView().then(() => undefined);
  }
  return loadStudyDashboardView().then(() => undefined);
}

export async function preloadLightAppViews(): Promise<void> {
  if (preloadedLightViews) return;
  preloadedLightViews = true;
  const tasks = [
    loadStudyDashboardView,
    loadNotesView,
    loadFlashcardsView,
    loadFormulaSheetModal,
    loadPracticeSessionView,
    loadPracticeExamView,
    loadGraphCalculatorModal,
  ];
  for (const loader of tasks) {
    try {
      await loader();
    } catch {
      // individual chunk recovery handled by importWithChunkRecovery
    }
    await new Promise((resolve) => setTimeout(resolve, 120));
  }
}

export async function preloadPdfEngineResources(): Promise<void> {
  if (warmedPdfEngine) return;
  warmedPdfEngine = true;
  try {
    await loadPastPapersView();
  } catch {
    // ignore transient preload failures
  }
  try {
    const mod = await importWithChunkRecovery(() => import('./pdfJsCache'));
    mod.warmSharedPdfWorker();
  } catch {
    // ignore worker warmup issues
  }
}

export function preloadAllAppViews(): Promise<void> {
  return preloadLightAppViews().then(() => preloadPdfEngineResources());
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
