import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Header } from './components/Header';
import { SakugaCanvasOverlay } from './components/SakugaCanvasOverlay';
import { StudyToolsSidebar } from './components/StudyToolsSidebar';
import { UniversalPageScroller } from './components/UniversalPageScroller';
import type { AppRoute, SubjectCode, SyllabusChapter } from './types/syllabus';
import {
  buildAppRoutePath,
  findSubtopicInSyllabus,
  parseAppRoute,
  resolvePracticeSection,
  resolveRouteSubject,
} from './utils/examLogic';
import { startBackgroundAppWarmup, setBackgroundWarmupPaused } from './utils/backgroundPreloader';
import {
  loadFlashcardsView,
  loadFormulaSheetModal,
  loadGraphCalculatorModal,
  loadNotesView,
  loadPastPapersView,
  loadPracticeExamView,
  loadPracticeSessionView,
  loadStudyDashboardView,
  loadSubjectSyllabus,
  preloadLightAppViews,
  preloadPdfEngineResources,
} from './utils/routePreloaders';
import {
  formatDateIsoLocal,
  loadDashboardState,
  saveDashboardState,
  type DashboardStoreState,
} from './utils/studyDashboard';
import {
  buildAutoFlashcardsFromSyllabus,
  countFlashcardMastery,
  loadCustomFlashcards,
  loadFlashcardMasteryMap,
  saveCustomFlashcards,
  saveFlashcardMasteryMap,
  type FlashcardItem,
  type FlashcardMasteryStatus,
} from './utils/flashcardEngine';

const StudyDashboardView = lazy(loadStudyDashboardView);
const NotesView = lazy(loadNotesView);
const PastPapersView = lazy(loadPastPapersView);
const PracticeExamView = lazy(loadPracticeExamView);
const PracticeSessionView = lazy(loadPracticeSessionView);
const FlashcardsView = lazy(loadFlashcardsView);
const FormulaSheetModal = lazy(loadFormulaSheetModal);
const GraphCalculatorModal = lazy(loadGraphCalculatorModal);

const STORAGE_KEYS: Record<SubjectCode, { studied: string; weak: string }> = {
  '0580': {
    studied: 'cambridge_0580_studied_topics_v1',
    weak: 'cambridge_0580_weak_topics_v1',
  },
  '0606': {
    studied: 'cambridge_0606_studied_topics_v1',
    weak: 'cambridge_0606_weak_topics_v1',
  },
};

function readStoredTopicList(key: string): string[] {
  try {
    const saved = window.localStorage.getItem(key);
    const parsed: unknown = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string' && item.length > 0)
      : [];
  } catch {
    return [];
  }
}

function writeStoredTopicList(key: string, items: string[]): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // ignore storage quota errors
  }
}

const ViewLoadingFallback: React.FC<{ subject: SubjectCode }> = ({ subject }) => (
  <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8">
    <div
      role="status"
      aria-live="polite"
      className="grid lg:grid-cols-12 gap-6 animate-pulse"
    >
      <span className="sr-only">Loading Cambridge IGCSE {subject} resources...</span>
      <div className="hidden lg:block lg:col-span-3 space-y-3">
        <div className="h-12 sk-card bg-white/80" />
        <div className="h-72 sk-card bg-white/70" />
      </div>
      <div className="lg:col-span-9 space-y-4">
        <div className="h-28 sk-card bg-white/80 p-5 flex items-center text-sm font-semibold text-[var(--sk-dim)]">
          Loading Cambridge IGCSE {subject} study notes...
        </div>
        <div className="h-56 sk-card bg-white/70" />
      </div>
    </div>
  </main>
);

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parseAppRoute(window.location.pathname, window.location.search)
  );
  const activeSubject = resolveRouteSubject(route);

  const [syllabusBySubject, setSyllabusBySubject] = useState<
    Partial<Record<SubjectCode, SyllabusChapter[]>>
  >({});
  const [formulaModalOpen, setFormulaModalOpen] = useState(false);
  const [graphModalOpen, setGraphModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [practiceNavNonce, setPracticeNavNonce] = useState(0);
  const [sakugaToast, setSakugaToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [studiedBySubject, setStudiedBySubject] = useState<Record<SubjectCode, string[]>>(() => ({
    '0580': readStoredTopicList(STORAGE_KEYS['0580'].studied),
    '0606': readStoredTopicList(STORAGE_KEYS['0606'].studied),
  }));
  const [weakBySubject, setWeakBySubject] = useState<Record<SubjectCode, string[]>>(() => ({
    '0580': readStoredTopicList(STORAGE_KEYS['0580'].weak),
    '0606': readStoredTopicList(STORAGE_KEYS['0606'].weak),
  }));

  const [dashboardState, setDashboardState] = useState<DashboardStoreState>(() => loadDashboardState());
  const [customFlashcards, setCustomFlashcards] = useState<FlashcardItem[]>(() => loadCustomFlashcards());
  const [flashcardMasteryMap, setFlashcardMasteryMap] = useState<Record<string, FlashcardMasteryStatus>>(
    () => loadFlashcardMasteryMap()
  );

  const studiedTopicIds = studiedBySubject[activeSubject];
  const weakTopicIds = weakBySubject[activeSubject];
  const activeSyllabus = syllabusBySubject[activeSubject];

  const updateDashboardState = useCallback(
    (updater: (prev: DashboardStoreState) => DashboardStoreState) => {
      setDashboardState((prev) => {
        const next = updater(prev);
        saveDashboardState(next);
        return next;
      });
    },
    []
  );

  const handleAddCustomFlashcard = useCallback(
    (card: Omit<FlashcardItem, 'id' | 'source'>) => {
      const created: FlashcardItem = {
        ...card,
        id: `custom:${Date.now()}:${Math.random().toString(36).slice(2, 7)}`,
        source: 'custom',
      };
      setCustomFlashcards((prev) => {
        const next = [created, ...prev];
        saveCustomFlashcards(next);
        return next;
      });
    },
    []
  );

  const handleDeleteCustomFlashcard = useCallback((cardId: string) => {
    setCustomFlashcards((prev) => {
      const next = prev.filter((c) => c.id !== cardId);
      saveCustomFlashcards(next);
      return next;
    });
  }, []);

  const handleSetFlashcardMastery = useCallback(
    (cardId: string, status: FlashcardMasteryStatus) => {
      setFlashcardMasteryMap((prev) => {
        const next = { ...prev, [cardId]: status };
        saveFlashcardMasteryMap(next);
        return next;
      });
    },
    []
  );

  const flashcardCounts = useMemo(() => {
    if (!activeSyllabus) {
      return { total: 0, mastered: 0, review: 0 };
    }
    const auto = buildAutoFlashcardsFromSyllabus(activeSubject, activeSyllabus);
    const combined = [...customFlashcards.filter((c) => c.subject === activeSubject), ...auto];
    const counts = countFlashcardMastery(combined, flashcardMasteryMap);
    return { total: counts.total, mastered: counts.mastered, review: counts.review };
  }, [activeSyllabus, activeSubject, customFlashcards, flashcardMasteryMap]);

  useEffect(() => {
    if (syllabusBySubject[activeSubject]) return;
    let cancelled = false;
    loadSubjectSyllabus(activeSubject)
      .then((chapters) => {
        if (cancelled) return;
        setSyllabusBySubject((prev) =>
          prev[activeSubject] ? prev : { ...prev, [activeSubject]: chapters }
        );
      })
      .catch(() => undefined);
    return () => {
      cancelled = true;
    };
  }, [activeSubject, syllabusBySubject]);

  useLayoutEffect(() => {
    document.documentElement.dataset.subject = activeSubject;
  }, [activeSubject]);



  const activeLandingReady = route.view === 'dashboard' || Boolean(activeSyllabus);
  const warmupStopRef = useRef<(() => void) | null>(null);
  const warmupStartedRef = useRef(false);

  useEffect(() => {
    setBackgroundWarmupPaused(route.view === 'past-papers');
  }, [route.view]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseAppRoute(window.location.pathname, window.location.search));
    };
    window.addEventListener('popstate', handlePopState);
    return () => {
      warmupStopRef.current?.();
      window.removeEventListener('popstate', handlePopState);
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!activeLandingReady || warmupStartedRef.current) return;
    warmupStartedRef.current = true;
    warmupStopRef.current = startBackgroundAppWarmup({
      initialView: route.view,
      activeSubject,
      activeTopicId: route.view === 'notes' ? route.topicId : undefined,
      preloadLightViews: preloadLightAppViews,
      preloadPdfEngine: preloadPdfEngineResources,
      preloadOtherSubject: (subjectCode) =>
        loadSubjectSyllabus(subjectCode).then(() => undefined),
    });
  }, [activeLandingReady, route, activeSubject]);

  const showToast = useCallback((message: string) => {
    setSakugaToast(message);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setSakugaToast(null);
      toastTimerRef.current = null;
    }, 2400);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute, explicitPath?: string) => {
    const nextPath = explicitPath ?? buildAppRoutePath(nextRoute);
    const currentFull = `${window.location.pathname}${window.location.search}`;
    if (currentFull !== nextPath) {
      window.history.pushState(null, '', nextPath);
    }
    setRoute(nextRoute);
    if (nextRoute.view === 'practice') {
      setPracticeNavNonce((n) => n + 1);
    }
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleSwitchSubject = useCallback(
    (nextSubject: SubjectCode) => {
      void loadSubjectSyllabus(nextSubject).catch(() => undefined);
      if (route.view === 'dashboard') {
        navigate({ view: 'dashboard', subject: nextSubject });
      } else if (route.view === 'flashcards') {
        navigate({ view: 'flashcards', subject: nextSubject });
      } else if (route.view === 'past-papers') {
        navigate({ view: 'past-papers', subject: nextSubject });
      } else if (route.view === 'practice-session') {
        navigate({
          view: 'practice-session',
          subject: nextSubject,
          method: route.method,
        });
      } else if (route.view === 'practice') {
        const section = resolvePracticeSection(route.mode, route.topicalPackId);
        navigate({ view: 'practice', subject: nextSubject, mode: section });
      } else {
        navigate({
          view: 'notes',
          subject: nextSubject,
          chapterId: 1,
          topicId: '1.1',
        });
      }
    },
    [route, navigate]
  );

  const flagWeakTopics = useCallback(
    (topicIds: string[]) => {
      if (topicIds.length === 0) return;
      const targetSubject = activeSubject;
      setWeakBySubject((prev) => {
        const current = prev[targetSubject];
        const nextList = Array.from(new Set([...current, ...topicIds]));
        writeStoredTopicList(STORAGE_KEYS[targetSubject].weak, nextList);
        return { ...prev, [targetSubject]: nextList };
      });
    },
    [activeSubject]
  );

  const clearWeakTopic = useCallback(
    (topicId: string) => {
      const targetSubject = activeSubject;
      setWeakBySubject((prev) => {
        const current = prev[targetSubject];
        if (!current.includes(topicId)) return prev;
        const nextList = current.filter((id) => id !== topicId);
        writeStoredTopicList(STORAGE_KEYS[targetSubject].weak, nextList);
        return { ...prev, [targetSubject]: nextList };
      });
    },
    [activeSubject]
  );

  const toggleStudied = useCallback(
    (topicId: string) => {
      const targetSubject = activeSubject;
      const totalCount =
        syllabusBySubject[targetSubject]?.flatMap((c) => c.subtopics).length ||
        (targetSubject === '0606' ? 14 : 72);

      setStudiedBySubject((prev) => {
        const current = prev[targetSubject];
        const willBeStudied = !current.includes(topicId);
        const nextList = willBeStudied
          ? [...current, topicId]
          : current.filter((id) => id !== topicId);
        writeStoredTopicList(STORAGE_KEYS[targetSubject].studied, nextList);
        if (willBeStudied) {
          clearWeakTopic(topicId);
          showToast(
            `${targetSubject} Topic ${topicId} marked as studied (${nextList.length}/${totalCount})`
          );
        }
        return { ...prev, [targetSubject]: nextList };
      });
    },
    [activeSubject, syllabusBySubject, clearWeakTopic, showToast]
  );

  const handleRecordMockCompletion = useCallback(
    (record: {
      subject: SubjectCode;
      title: string;
      mode: string;
      scorePct?: number;
      earnedMarks?: number;
      totalMarks?: number;
      durationSeconds: number;
      source: 'procedural' | 'ai-pdf-vault';
    }) => {
      const todayIso = formatDateIsoLocal();
      const addedMinutes = Math.max(1, Math.round(record.durationSeconds / 60));
      updateDashboardState((prev) => ({
        ...prev,
        dailyMinutesByDate: {
          ...prev.dailyMinutesByDate,
          [todayIso]: (prev.dailyMinutesByDate[todayIso] ?? 0) + addedMinutes,
        },
        mockHistory: [
          {
            id: `mock-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            ...record,
            completedAt: new Date().toISOString(),
          },
          ...prev.mockHistory,
        ].slice(0, 60),
      }));
      showToast(`Saved ${record.title} (+${addedMinutes}m logged to Dashboard)`);
    },
    [updateDashboardState, showToast]
  );

  const activeNote = activeSyllabus
    ? (route.view === 'notes'
        ? findSubtopicInSyllabus(activeSyllabus, route.chapterId, route.topicId)
        : undefined) ||
      findSubtopicInSyllabus(activeSyllabus, 1, '1.1') ||
      activeSyllabus[0]?.subtopics[0]
    : undefined;

  useEffect(() => {
    const subjectName =
      activeSubject === '0606'
        ? 'IGCSE Additional Maths (0606)'
        : 'IGCSE Mathematics (0580)';

    let title = `Rifki's Notes – ${subjectName} Revision`;
    let description =
      activeSubject === '0606'
        ? 'Master Cambridge IGCSE Additional Mathematics (0606) with complete study notes, worked examples, flashcards, and past paper practice.'
        : 'Master Cambridge IGCSE Mathematics (0580) with complete study notes, topical past papers, flashcards, and timed practice exams.';

    if (route.view === 'notes' && activeNote) {
      title = `${activeNote.code} ${activeNote.title} – ${subjectName} | Rifki's Notes`;
      description = `${activeNote.code} ${activeNote.title} (${activeNote.tier}): study notes, worked examples, formulas, and quick checks for Cambridge ${subjectName}.`;
    } else if (route.view === 'practice-session') {
      title = `Practice Session – ${subjectName} | Rifki's Notes`;
      description = `Active recall doing math with Blank Solve, Pyramid Build, and 48-Hour Retrieval practice for Cambridge ${subjectName}.`;
    } else if (route.view === 'past-papers') {
      title = `Past Papers Vault – ${subjectName} | Rifki's Notes`;
      description = `Browse and practice official Cambridge ${subjectName} past papers and mark schemes directly in your browser.`;
    } else if (route.view === 'practice') {
      title = `Topical & Mock Exams – ${subjectName} | Rifki's Notes`;
      description = `Solve topical past paper packs and timed mock exams with automatic feedback for Cambridge ${subjectName}.`;
    } else if (route.view === 'flashcards') {
      title = `Revision Flashcards – ${subjectName} | Rifki's Notes`;
      description = `Memorise formulas and exam techniques using spaced-mastery flashcards for Cambridge ${subjectName}.`;
    } else if (route.view === 'dashboard') {
      title = `Study Dashboard – ${subjectName} | Rifki's Notes`;
      description = `Track your syllabus progress, weak topics, bookmarks, and practice streaks for Cambridge ${subjectName}.`;
    }

    document.title = title;

    const setMeta = (selector: string, attr: 'content' | 'href', value: string) => {
      const el = document.head.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };

    const canonicalUrl = `${window.location.origin}${buildAppRoutePath(route)}`;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', title);
    setMeta('meta[name="twitter:description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);
    setMeta('meta[name="theme-color"]', 'content', activeSubject === '0606' ? '#dc2626' : '#2563eb');
  }, [activeSubject, route, activeNote]);

  const activeNoteBookmarkId = activeNote ? `topic:${activeSubject}:${activeNote.id}` : '';
  const isActiveNoteBookmarked = Boolean(
    activeNoteBookmarkId && dashboardState.bookmarks.some((b) => b.id === activeNoteBookmarkId)
  );

  const handleToggleActiveNoteBookmark = useCallback(() => {
    if (!activeNote) return;
    const bookmarkId = `topic:${activeSubject}:${activeNote.id}`;
    const alreadySaved = dashboardState.bookmarks.some((b) => b.id === bookmarkId);
    updateDashboardState((prev) => {
      if (prev.bookmarks.some((b) => b.id === bookmarkId)) {
        return {
          ...prev,
          bookmarks: prev.bookmarks.filter((b) => b.id !== bookmarkId),
        };
      }
      return {
        ...prev,
        bookmarks: [
          {
            id: bookmarkId,
            subject: activeSubject,
            kind: 'topic',
            title: `${activeNote.code} ${activeNote.title}`,
            subtitle: `${activeSubject} Chapter ${activeNote.chapterId} · Study Note`,
            route: {
              view: 'notes',
              subject: activeSubject,
              chapterId: activeNote.chapterId,
              topicId: activeNote.id,
            },
            savedAt: new Date().toISOString(),
          },
          ...prev.bookmarks,
        ],
      };
    });
    showToast(
      alreadySaved
        ? `Removed ${activeNote.code} bookmark`
        : `Bookmarked ${activeNote.code} in Study Dashboard`
    );
  }, [activeNote, activeSubject, dashboardState.bookmarks, updateDashboardState, showToast]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--sk-page)] text-[var(--sk-ink)] overflow-x-clip">
      <Header
        activeSubject={activeSubject}
        activeView={route.view}
        activePracticeSection={
          route.view === 'practice'
            ? resolvePracticeSection(route.mode, route.topicalPackId)
            : undefined
        }
        onSwitchSubject={handleSwitchSubject}
        onNavigate={navigate}
        onGoHome={() =>
          navigate(
            { view: 'notes', subject: activeSubject, chapterId: 1, topicId: '1.1' },
            activeSubject === '0606' ? '/0606' : '/'
          )
        }
        onOpenFormulaSheet={() => setFormulaModalOpen(true)}
        onOpenGraphTool={() => setGraphModalOpen(true)}
        onStartQuickMock={() =>
          navigate({
            view: 'practice',
            subject: activeSubject,
            mode: 'mock-builder',
          })
        }
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((o) => !o)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 w-full min-w-0">
        {route.view === 'dashboard' ? (
          <Suspense fallback={<ViewLoadingFallback subject={activeSubject} />}>
            <StudyDashboardView
              subject={activeSubject}
              syllabus={activeSyllabus ?? []}
              dashboardState={dashboardState}
              onUpdateDashboardState={updateDashboardState}
              studiedTopicIds={studiedTopicIds}
              weakTopicIds={weakTopicIds}
              flashcardCounts={flashcardCounts}
              onNavigate={navigate}
            />
          </Suspense>
        ) : !activeSyllabus ? (
          <ViewLoadingFallback subject={activeSubject} />
        ) : (
          <Suspense fallback={<ViewLoadingFallback subject={activeSubject} />}>

            {route.view === 'notes' && activeNote && (
              <NotesView
                subject={activeSubject}
                syllabus={activeSyllabus}
                chapterId={activeNote.chapterId}
                topicId={activeNote.id}
                note={activeNote}
                studiedTopicIds={studiedTopicIds}
                weakTopicIds={weakTopicIds}
                isBookmarked={isActiveNoteBookmarked}
                onToggleStudied={toggleStudied}
                onToggleBookmark={handleToggleActiveNoteBookmark}
                onClearWeakTopic={clearWeakTopic}
                onNavigate={navigate}
              />
            )}

            {route.view === 'past-papers' && (
              <PastPapersView
                subject={activeSubject}
                syllabus={activeSyllabus}
                initialSessionSlug={route.sessionSlug}
                initialPaperFilename={route.paperFilename}
                weakTopicIds={weakTopicIds}
                onFlagWeakTopics={flagWeakTopics}
                onClearWeakTopic={clearWeakTopic}
                onNavigate={navigate}
              />
            )}

            {route.view === 'practice' && (
              <PracticeExamView
                subject={activeSubject}
                syllabus={activeSyllabus}
                initialMode={route.mode}
                initialTopicId={route.topicId}
                initialTopicalPackId={route.topicalPackId}
                navNonce={practiceNavNonce}
                onOpenFormulaSheet={() => setFormulaModalOpen(true)}
                onFlagWeakTopics={flagWeakTopics}
                onRecordMockCompletion={handleRecordMockCompletion}
                onNavigate={navigate}
              />
            )}

            {route.view === 'practice-session' && (
              <PracticeSessionView
                subject={activeSubject}
                syllabus={activeSyllabus}
                initialMethod={route.method}
                initialTopicId={route.topicId}
                onOpenFormulaSheet={() => setFormulaModalOpen(true)}
                onOpenGraphTool={() => setGraphModalOpen(true)}
                onFlagWeakTopics={flagWeakTopics}
                onClearWeakTopic={clearWeakTopic}
                onRecordStudyActivity={({
                  subject: recSubject,
                  title,
                  mode,
                  durationSeconds,
                  scorePct,
                }) =>
                  handleRecordMockCompletion({
                    subject: recSubject,
                    title,
                    mode,
                    scorePct,
                    durationSeconds,
                    source: 'procedural',
                  })
                }
                onShowToast={showToast}
                onNavigate={navigate}
              />
            )}

            {route.view === 'flashcards' && (
              <FlashcardsView
                subject={activeSubject}
                syllabus={activeSyllabus}
                customCards={customFlashcards}
                masteryMap={flashcardMasteryMap}
                onAddCustomCard={handleAddCustomFlashcard}
                onDeleteCustomCard={handleDeleteCustomFlashcard}
                onSetCardMastery={handleSetFlashcardMastery}
              />
            )}
          </Suspense>
        )}
      </div>

      <footer className="border-t-[1.5px] border-[var(--sk-line)] bg-white mt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:pr-56 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--sk-dim)]">
          <div>
            {activeSubject === '0606'
              ? 'Cambridge IGCSE Additional Mathematics (0606) · 2025–2027 Syllabus · Free Study Notes, Practice & Past Papers'
              : 'Cambridge IGCSE Mathematics (0580) · 2025–2027 Syllabus · Free Study Notes & Practice'}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => navigate({ view: 'dashboard', subject: activeSubject })}
              className="hover:text-[var(--sk-ink)] font-medium cursor-pointer"
            >
              Study Dashboard
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'flashcards', subject: activeSubject })}
              className="hover:text-[var(--sk-ink)] font-medium cursor-pointer"
            >
              Flashcards
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'past-papers', subject: activeSubject })}
              className="hover:text-[var(--sk-ink)] font-medium cursor-pointer"
            >
              PapaCambridge {activeSubject} Papers
            </button>
            <button
              type="button"
              onClick={() => navigate({ view: 'practice-session', subject: activeSubject })}
              className="hover:text-[var(--sk-ink)] font-medium cursor-pointer"
            >
              Practice Session
            </button>
            <button
              type="button"
              onClick={() =>
                navigate({ view: 'practice', subject: activeSubject, mode: 'mock-builder' })
              }
              className="hover:text-[var(--sk-ink)] font-medium cursor-pointer"
            >
              AI Mock Generator
            </button>
          </div>
        </div>
      </footer>

      {sakugaToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 px-4 py-2 bg-[var(--sk-ink)] text-white text-xs font-semibold rounded-xl border-2 border-[var(--sk-ink)] shadow-[3px_4px_0_var(--sk-soft)] pointer-events-none"
        >
          {sakugaToast}
        </div>
      )}

      {formulaModalOpen && (
        <Suspense fallback={null}>
          <FormulaSheetModal
            open={formulaModalOpen}
            subject={activeSubject}
            onClose={() => setFormulaModalOpen(false)}
          />
        </Suspense>
      )}
      {graphModalOpen && (
        <Suspense fallback={null}>
          <GraphCalculatorModal
            open={graphModalOpen}
            initialTopicId={route.view === 'notes' && activeNote ? activeNote.id : 'general'}
            onClose={() => setGraphModalOpen(false)}
          />
        </Suspense>
      )}
      <StudyToolsSidebar
        onOpenFormulaSheet={() => setFormulaModalOpen(true)}
        onOpenGraphTool={() => setGraphModalOpen(true)}
      />
      <UniversalPageScroller />
      <SakugaCanvasOverlay />
    </div>
  );
}
