import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Layers,
  Pause,
  Play,
  Plus,
  Sparkles,
  Square,
  Target,
  Trash2,
} from 'lucide-react';
import type { AppRoute, SubjectCode, SyllabusChapter } from '../types/syllabus';
import {
  buildMonthlyCalendarGrid,
  computeDaysUntilExam,
  computeMilestonesSummary,
  computeStudyStreak,
  computeWeeklyTrend,
  formatDateIsoLocal,
  type CalendarStudyEvent,
  type DashboardStoreState,
  type ExamCountdownItem,
  type StudyTaskItem,
} from '../utils/studyDashboard';

interface StudyDashboardViewProps {
  subject: SubjectCode;
  syllabus: SyllabusChapter[];
  dashboardState: DashboardStoreState;
  onUpdateDashboardState: (updater: (prev: DashboardStoreState) => DashboardStoreState) => void;
  studiedTopicIds: string[];
  weakTopicIds: string[];
  flashcardCounts: { total: number; mastered: number; review: number };
  onNavigate: (route: AppRoute) => void;
}

type DashboardTab = 'milestones' | 'personal' | 'insights';

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

function formatTimerClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export const StudyDashboardView: React.FC<StudyDashboardViewProps> = ({
  subject,
  syllabus,
  dashboardState,
  onUpdateDashboardState,
  studiedTopicIds,
  weakTopicIds,
  flashcardCounts,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<DashboardTab>('milestones');
  const todayIso = useMemo(() => formatDateIsoLocal(), []);
  const nowDate = useMemo(() => new Date(), []);

  // Live Study Session Timer
  const [timerRunning, setTimerRunning] = useState(false);
  const [sessionSeconds, setSessionSeconds] = useState(0);

  // Exam Countdown Form
  const [showExamForm, setShowExamForm] = useState(false);
  const [examTitle, setExamTitle] = useState(`IGCSE ${subject} Paper 2`);
  const [examDateInput, setExamDateInput] = useState(() => {
    const future = new Date();
    future.setDate(future.getDate() + 21);
    return formatDateIsoLocal(future);
  });

  // Task Form
  const [taskInput, setTaskInput] = useState('');
  const [taskFilter, setTaskFilter] = useState<'all' | 'active' | 'done'>('all');

  // Calendar State
  const [calYear, setCalYear] = useState(nowDate.getFullYear());
  const [calMonth, setCalMonth] = useState(nowDate.getMonth());
  const [selectedDateIso, setSelectedDateIso] = useState(todayIso);
  const [calEventTitle, setCalEventTitle] = useState('');
  const [calEventTime, setCalEventTime] = useState('16:00');

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSessionSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const allSubtopics = useMemo(
    () => syllabus.flatMap((ch) => ch.subtopics),
    [syllabus]
  );
  const resolvedTotalTopicsCount =
    allSubtopics.length > 0 ? allSubtopics.length : subject === '0606' ? 14 : 72;

  const milestones = useMemo(
    () =>
      computeMilestonesSummary({
        studiedTopicIds,
        weakTopicIds,
        totalTopicsCount: resolvedTotalTopicsCount,
        mockHistory: dashboardState.mockHistory,
        subject,
        flashcardsMasteredCount: flashcardCounts.mastered,
        flashcardsTotalCount: flashcardCounts.total,
      }),
    [
      studiedTopicIds,
      weakTopicIds,
      allSubtopics.length,
      dashboardState.mockHistory,
      subject,
      flashcardCounts,
    ]
  );

  const todayMinutes = dashboardState.dailyMinutesByDate[todayIso] ?? 0;
  const dailyGoalPct = Math.min(
    100,
    Math.round((todayMinutes / Math.max(1, dashboardState.dailyGoalMinutes)) * 100)
  );
  const streakDays = useMemo(
    () => computeStudyStreak(dashboardState.dailyMinutesByDate, todayIso),
    [dashboardState.dailyMinutesByDate, todayIso]
  );
  const weeklyTrend = useMemo(
    () => computeWeeklyTrend(dashboardState.dailyMinutesByDate, todayIso, 7),
    [dashboardState.dailyMinutesByDate, todayIso]
  );
  const maxTrendMinutes = Math.max(
    dashboardState.dailyGoalMinutes,
    ...weeklyTrend.map((d) => d.minutes),
    30
  );
  const weeklyTotalMinutes = weeklyTrend.reduce((acc, d) => acc + d.minutes, 0);

  const calendarCells = useMemo(
    () => buildMonthlyCalendarGrid(calYear, calMonth),
    [calYear, calMonth]
  );

  const logStudyMinutes = (mins: number) => {
    if (mins <= 0) return;
    onUpdateDashboardState((prev) => ({
      ...prev,
      dailyMinutesByDate: {
        ...prev.dailyMinutesByDate,
        [todayIso]: (prev.dailyMinutesByDate[todayIso] ?? 0) + mins,
      },
    }));
  };

  const handleFinishSession = () => {
    setTimerRunning(false);
    const earnedMins = Math.max(1, Math.round(sessionSeconds / 60));
    logStudyMinutes(earnedMins);
    setSessionSeconds(0);
  };

  const handleAddExamDate = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = examTitle.trim();
    if (!cleanTitle || !examDateInput) return;
    const nextItem: ExamCountdownItem = {
      id: `exam-${Date.now()}`,
      subject,
      title: cleanTitle,
      dateIso: examDateInput,
      paperLabel: subject === '0606' ? 'Add Maths' : 'IGCSE Maths',
    };
    onUpdateDashboardState((prev) => ({
      ...prev,
      examDates: [...prev.examDates, nextItem].sort((a, b) =>
        a.dateIso.localeCompare(b.dateIso)
      ),
    }));
    setShowExamForm(false);
    setExamTitle(`IGCSE ${subject} Paper`);
  };

  const handleDeleteExamDate = (id: string) => {
    onUpdateDashboardState((prev) => ({
      ...prev,
      examDates: prev.examDates.filter((ex) => ex.id !== id),
    }));
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    const title = taskInput.trim();
    if (!title) return;
    const item: StudyTaskItem = {
      id: `task-${Date.now()}`,
      title,
      subject,
      dueDateIso: selectedDateIso,
      done: false,
      createdAt: new Date().toISOString(),
    };
    onUpdateDashboardState((prev) => ({
      ...prev,
      tasks: [item, ...prev.tasks],
    }));
    setTaskInput('');
  };

  const handleToggleTask = (taskId: string) => {
    onUpdateDashboardState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
    }));
  };

  const handleDeleteTask = (taskId: string) => {
    onUpdateDashboardState((prev) => ({
      ...prev,
      tasks: prev.tasks.filter((t) => t.id !== taskId),
    }));
  };

  const handleAddCalendarEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const title = calEventTitle.trim();
    if (!title) return;
    const event: CalendarStudyEvent = {
      id: `cal-${Date.now()}`,
      dateIso: selectedDateIso,
      title,
      timeLabel: calEventTime.trim() || undefined,
      subject,
      kind: 'study',
    };
    onUpdateDashboardState((prev) => ({
      ...prev,
      calendarEvents: [...prev.calendarEvents, event],
    }));
    setCalEventTitle('');
  };

  const handleDeleteCalendarEvent = (id: string) => {
    onUpdateDashboardState((prev) => ({
      ...prev,
      calendarEvents: prev.calendarEvents.filter((ev) => ev.id !== id),
    }));
  };

  const handleRemoveBookmark = (id: string) => {
    onUpdateDashboardState((prev) => ({
      ...prev,
      bookmarks: prev.bookmarks.filter((b) => b.id !== id),
    }));
  };

  const filteredTasks = useMemo(() => {
    return dashboardState.tasks.filter((t) => {
      if (taskFilter === 'active') return !t.done;
      if (taskFilter === 'done') return t.done;
      return true;
    });
  }, [dashboardState.tasks, taskFilter]);

  const eventsByDate = useMemo(() => {
    const map = new Map<string, CalendarStudyEvent[]>();
    for (const ev of dashboardState.calendarEvents) {
      const list = map.get(ev.dateIso) ?? [];
      list.push(ev);
      map.set(ev.dateIso, list);
    }
    return map;
  }, [dashboardState.calendarEvents]);

  const selectedDayEvents = eventsByDate.get(selectedDateIso) ?? [];

  const weakTopicEntries = useMemo(
    () =>
      weakTopicIds
        .map((id) => allSubtopics.find((t) => t.id === id))
        .filter((t): t is NonNullable<typeof t> => Boolean(t)),
    [weakTopicIds, allSubtopics]
  );

  const ringRadius = 40;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - dailyGoalPct / 100);

  return (
    <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-7 space-y-6">
      {/* Top Greeting & Segmented Dashboard Navigation */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--sk-line)] pb-5">
        <div className="space-y-1">
          <div className="text-xs font-medium text-[var(--sk-dim)]">
            {nowDate.toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}{' '}
            · Cambridge IGCSE {subject} Revision Hub
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--sk-ink)]">
            Study Dashboard
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Dashboard sections"
          className="inline-flex items-center gap-1 sk-tabs self-start md:self-auto max-w-full overflow-x-auto"
        >
          {(
            [
              { id: 'milestones', label: 'Milestones' },
              { id: 'personal', label: 'Personal & Planner' },
              { id: 'insights', label: 'Insights & Trends' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              data-active={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="px-2.5 sm:px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 sk-tab"
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Top Grid: Session Focus Hero + Exam Countdown & Streak */}
      <div className="grid lg:grid-cols-12 gap-5 items-stretch">
        {/* Focus Session & Daily Goal */}
        <section
          aria-label="Daily Study Session and Goal"
          className="lg:col-span-7 p-6 sk-card flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div className="space-y-4 flex-1 w-full">
            <div className="text-xs font-semibold text-[var(--sk-dim)]">
              Next Up · Focus Timer & Daily Goal
            </div>
            <div>
              <h2 className="font-display text-xl font-bold text-[var(--sk-ink)]">
                {timerRunning
                  ? 'Study Session in Progress'
                  : sessionSeconds > 0
                    ? 'Session Paused'
                    : 'Ready to Start Revising'}
              </h2>
              <p className="text-xs sm:text-sm text-[var(--sk-dim)] mt-1">
                {weakTopicEntries.length > 0
                  ? `Recommended next: revise ${weakTopicEntries[0].code} ${weakTopicEntries[0].title} or practice AI Mock Papers.`
                  : `Track daily study minutes toward your ${dashboardState.dailyGoalMinutes}-minute goal.`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="font-mono text-2xl font-bold tabular-nums text-[var(--sk-ink)] pr-2">
                {formatTimerClock(sessionSeconds)}
              </div>

              {!timerRunning ? (
                <button
                  type="button"
                  data-testid="dashboard-start-session-btn"
                  onClick={() => setTimerRunning(true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold sk-btn-primary cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" />
                  {sessionSeconds > 0 ? 'Resume Session' : 'Start Session'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setTimerRunning(false)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold sk-btn-secondary cursor-pointer whitespace-nowrap"
                >
                  <Pause className="w-3.5 h-3.5" />
                  Pause
                </button>
              )}

              {sessionSeconds > 0 && (
                <button
                  type="button"
                  data-testid="dashboard-log-session-btn"
                  onClick={handleFinishSession}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold sk-btn-subtle cursor-pointer whitespace-nowrap"
                >
                  <Square className="w-3 h-3 fill-current" />
                  Save &amp; Log
                </button>
              )}

              <button
                type="button"
                data-testid="dashboard-quick-25m-btn"
                onClick={() => logStudyMinutes(25)}
                className="inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold sk-btn-subtle cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5 text-[var(--sk-pri)]" />
                Log 25m
              </button>
            </div>
          </div>

          {/* Daily Goal Ring */}
          <div className="flex flex-col items-center gap-2 shrink-0">
            <div className="relative w-28 h-28 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90" aria-hidden="true">
                <circle
                  cx="50"
                  cy="50"
                  r={ringRadius}
                  fill="none"
                  stroke="var(--sk-chip)"
                  strokeWidth="9"
                />
                <circle
                  cx="50"
                  cy="50"
                  r={ringRadius}
                  fill="none"
                  stroke="var(--sk-pri)"
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="font-mono text-xl font-extrabold tabular-nums text-[var(--sk-ink)]">
                  {dailyGoalPct}%
                </span>
                <span className="text-[10px] font-semibold text-[var(--sk-dim)]">Daily Goal</span>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[var(--sk-dim)] font-mono tabular-nums">
              <span>{todayMinutes}m</span>
              <span>/</span>
              <label htmlFor="dashboard-goal-select" className="sr-only">
                Daily goal minutes
              </label>
              <select
                id="dashboard-goal-select"
                value={dashboardState.dailyGoalMinutes}
                onChange={(e) => {
                  const mins = Number(e.target.value);
                  onUpdateDashboardState((prev) => ({
                    ...prev,
                    dailyGoalMinutes: mins,
                  }));
                }}
                className="bg-[var(--sk-chip)] border border-[var(--sk-line)] rounded-md px-1.5 py-0.5 text-xs font-bold text-[var(--sk-ink)] cursor-pointer"
              >
                <option value={30}>30m</option>
                <option value={60}>60m</option>
                <option value={90}>90m</option>
                <option value={120}>120m</option>
              </select>
            </div>
          </div>
        </section>

        {/* Right Stack: Streak + Study Today + Exam Countdown */}
        <div className="lg:col-span-5 grid grid-cols-2 gap-4">
          <div className="p-4 sk-card flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--sk-dim)]">
              <span>Study Streak</span>
              <Flame className="w-4 h-4 text-amber-600" />
            </div>
            <div className="mt-2">
              <div className="font-mono text-2xl font-extrabold tabular-nums text-[var(--sk-ink)]">
                {streakDays} {streakDays === 1 ? 'Day' : 'Days'}
              </div>
              <div className="text-[11px] text-[var(--sk-dim)] mt-0.5">
                {streakDays > 0 ? 'Consecutive active days' : 'Log a session to start'}
              </div>
            </div>
          </div>

          <div className="p-4 sk-card flex flex-col justify-between">
            <div className="flex items-center justify-between text-xs font-semibold text-[var(--sk-dim)]">
              <span>Studied Today</span>
              <Clock className="w-4 h-4 text-[var(--sk-pri)]" />
            </div>
            <div className="mt-2">
              <div
                data-testid="dashboard-today-minutes"
                className="font-mono text-2xl font-extrabold tabular-nums text-[var(--sk-ink)]"
              >
                {todayMinutes} min
              </div>
              <div className="text-[11px] text-[var(--sk-dim)] mt-0.5">
                of {dashboardState.dailyGoalMinutes}m daily target
              </div>
            </div>
          </div>

          {/* Exam Countdown Card */}
          <section
            aria-label="Exam Countdown"
            className="col-span-2 p-4 sk-card space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--sk-ink)]">
                <Target className="w-4 h-4 text-[var(--sk-pri)]" />
                <span>Exam Countdown</span>
              </div>
              <button
                type="button"
                onClick={() => setShowExamForm((v) => !v)}
                className="text-xs font-semibold text-[var(--sk-pri)] hover:underline cursor-pointer"
              >
                {showExamForm ? 'Close' : '+ Set Exam Date'}
              </button>
            </div>

            {showExamForm && (
              <form onSubmit={handleAddExamDate} className="grid sm:grid-cols-3 gap-2 pt-1">
                <input
                  type="text"
                  value={examTitle}
                  onChange={(e) => setExamTitle(e.target.value)}
                  placeholder="Paper (e.g. 0580 Paper 4)"
                  aria-label="Exam paper name"
                  className="px-2.5 py-1.5 text-xs sk-input"
                  required
                />
                <input
                  type="date"
                  value={examDateInput}
                  onChange={(e) => setExamDateInput(e.target.value)}
                  aria-label="Exam date"
                  className="px-2.5 py-1.5 text-xs sk-input font-mono"
                  required
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-bold sk-btn-primary cursor-pointer"
                >
                  Save Date
                </button>
              </form>
            )}

            {dashboardState.examDates.length === 0 ? (
              <p className="text-xs text-[var(--sk-dim)]">
                Add your Cambridge {subject} exam dates to track exact days remaining.
              </p>
            ) : (
              <div className="space-y-1.5 max-h-28 overflow-y-auto pr-1">
                {dashboardState.examDates.map((ex) => {
                  const days = computeDaysUntilExam(ex.dateIso, todayIso);
                  const statusLabel =
                    days === null
                      ? ''
                      : days < 0
                        ? 'Completed'
                        : days === 0
                          ? 'Exam Today'
                          : `${days}d left`;
                  return (
                    <div
                      key={ex.id}
                      className="flex items-center justify-between gap-2 text-xs py-1 border-b border-[var(--sk-line)]/60 last:border-b-0"
                    >
                      <div className="min-w-0 truncate">
                        <span className="font-semibold text-[var(--sk-ink)]">{ex.title}</span>
                        <span className="text-[var(--sk-dim)] ml-2 font-mono text-[11px]">
                          {ex.dateIso}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`font-mono font-bold tabular-nums ${
                            days !== null && days <= 7 && days >= 0
                              ? 'text-rose-700'
                              : 'text-[var(--sk-pri)]'
                          }`}
                        >
                          {statusLabel}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteExamDate(ex.id)}
                          aria-label={`Remove ${ex.title}`}
                          className="text-[var(--sk-mute)] hover:text-rose-600 cursor-pointer"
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
        </div>
      </div>

      {/* TAB 1: MILESTONES */}
      {activeTab === 'milestones' && (
        <div className="space-y-6">
          <div className="grid md:grid-cols-3 gap-5">
            {/* Notes Mastery */}
            <div className="p-5 sk-card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-[var(--sk-ink)]">
                  Syllabus Notes Progress ({subject})
                </h3>
                <span className="font-mono text-sm font-extrabold tabular-nums text-[var(--sk-pri)]">
                  {milestones.notesProgressPct}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-[var(--sk-chip)] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[var(--sk-pri)] transition-all"
                  style={{ width: `${milestones.notesProgressPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-[var(--sk-dim)] font-mono tabular-nums">
                <span>
                  {milestones.notesStudiedCount} / {milestones.notesTotalCount} subtopics
                </span>
                <span>{milestones.weakTopicsCount} weak</span>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ view: 'notes', subject, chapterId: 1, topicId: '1.1' })
                }
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--sk-pri)] hover:underline cursor-pointer"
              >
                Continue Study Notes
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mock Exams & AI Builder */}
            <div className="p-5 sk-card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-[var(--sk-ink)]">
                  Mock Exam Milestones
                </h3>
                <Sparkles className="w-4 h-4 text-[var(--sk-pri)]" />
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl font-extrabold tabular-nums text-[var(--sk-ink)]">
                  {milestones.mocksCompletedCount}
                </span>
                <span className="text-xs text-[var(--sk-dim)]">
                  {milestones.averageMockScorePct !== null
                    ? `completed · Avg score ${milestones.averageMockScorePct}%`
                    : 'mocks completed'}
                </span>
              </div>
              <p className="text-xs text-[var(--sk-dim)]">
                Launch an AI-curated PDF mock paper with countdown timer and Mark Scheme review.
              </p>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ view: 'practice', subject, mode: 'mock-builder' })
                }
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--sk-pri)] hover:underline cursor-pointer"
              >
                Open AI Mock Builder
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Flashcards Mastery */}
            <div className="p-5 sk-card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-[var(--sk-ink)]">
                  Flashcard Active Recall
                </h3>
                <Layers className="w-4 h-4 text-[var(--sk-acc)]" />
              </div>
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-2xl font-extrabold tabular-nums text-[var(--sk-ink)]">
                  {milestones.flashcardsMasteredCount} / {milestones.flashcardsTotalCount}
                </span>
                <span className="text-xs text-[var(--sk-dim)]">mastered</span>
              </div>
              <p className="text-xs text-[var(--sk-dim)]">
                {flashcardCounts.review} cards flagged for review across formulas and key rules.
              </p>
              <button
                type="button"
                onClick={() => onNavigate({ view: 'flashcards', subject })}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--sk-pri)] hover:underline cursor-pointer"
              >
                Practice Flashcards
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Recent Mock Attempts & Quick Revision Queue */}
          <div className="grid lg:grid-cols-2 gap-5">
            <section className="p-5 sk-card space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-bold text-[var(--sk-ink)]">
                  Recent Mock Exam History
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ view: 'practice', subject, mode: 'mock-builder' })
                  }
                  className="text-xs font-semibold text-[var(--sk-pri)] hover:underline cursor-pointer"
                >
                  New Mock →
                </button>
              </div>
              {dashboardState.mockHistory.length === 0 ? (
                <div className="py-6 text-center text-xs text-[var(--sk-dim)] border border-dashed border-[var(--sk-line)] rounded-xl">
                  No mock exams completed yet. Launch an AI Mock Paper or Practice Test to record results here.
                </div>
              ) : (
                <div className="divide-y divide-[var(--sk-line)]/70">
                  {dashboardState.mockHistory.slice(0, 6).map((item) => (
                    <div
                      key={item.id}
                      className="py-2.5 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="font-semibold text-[var(--sk-ink)] truncate">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-[var(--sk-dim)]">
                          {item.subject} · {item.source === 'ai-pdf-vault' ? 'AI Mock PDF' : 'Practice Test'} ·{' '}
                          {new Date(item.completedAt).toLocaleDateString()}
                        </div>
                      </div>
                      <div className="font-mono font-bold tabular-nums text-[var(--sk-pri)] shrink-0">
                        {typeof item.scorePct === 'number'
                          ? `${item.scorePct}%`
                          : `${Math.max(1, Math.round(item.durationSeconds / 60))}m`}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Weak Topics Action Queue */}
            <section className="p-5 sk-card space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  <h3 className="font-display text-sm font-bold text-[var(--sk-ink)]">
                    Weak Topics Needing Revision ({weakTopicEntries.length})
                  </h3>
                </div>
              </div>
              {weakTopicEntries.length === 0 ? (
                <div className="py-6 text-center text-xs text-[var(--sk-dim)] border border-dashed border-[var(--sk-line)] rounded-xl">
                  No weak subtopics flagged right now. Wrong mock answers or manual flags appear here automatically.
                </div>
              ) : (
                <div className="divide-y divide-[var(--sk-line)]/70">
                  {weakTopicEntries.slice(0, 6).map((t) => (
                    <div
                      key={t.id}
                      className="py-2.5 flex items-center justify-between gap-3 text-xs"
                    >
                      <span className="font-semibold text-[var(--sk-ink)] truncate">
                        {t.code} {t.title}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({
                            view: 'notes',
                            subject,
                            chapterId: t.chapterId,
                            topicId: t.id,
                          })
                        }
                        className="px-2.5 py-1 text-[11px] font-bold sk-btn-subtle shrink-0 cursor-pointer"
                      >
                        Revise Notes
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {/* TAB 2: PERSONAL & PLANNER (Calendar + Tasks + Bookmarks) */}
      {activeTab === 'personal' && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Interactive Monthly Calendar */}
          <section className="lg:col-span-7 p-5 sk-card space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-[var(--sk-pri)]" />
                <h2 className="font-display text-base font-bold text-[var(--sk-ink)]">
                  {MONTH_NAMES[calMonth]} {calYear}
                </h2>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  aria-label="Previous month"
                  onClick={() => {
                    if (calMonth === 0) {
                      setCalMonth(11);
                      setCalYear((y) => y - 1);
                    } else {
                      setCalMonth((m) => m - 1);
                    }
                  }}
                  className="p-1.5 sk-btn-subtle cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next month"
                  onClick={() => {
                    if (calMonth === 11) {
                      setCalMonth(0);
                      setCalYear((y) => y + 1);
                    } else {
                      setCalMonth((m) => m + 1);
                    }
                  }}
                  className="p-1.5 sk-btn-subtle cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold text-[var(--sk-dim)]">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d} className="py-1">
                  {d}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {calendarCells.map((cell) => {
                const dayEvents = eventsByDate.get(cell.dateIso) ?? [];
                const isSelected = cell.dateIso === selectedDateIso;
                const isToday = cell.dateIso === todayIso;
                const studiedMins = dashboardState.dailyMinutesByDate[cell.dateIso] ?? 0;

                return (
                  <button
                    key={cell.dateIso}
                    type="button"
                    onClick={() => setSelectedDateIso(cell.dateIso)}
                    className={`min-h-[64px] p-1.5 rounded-xl border text-left flex flex-col justify-between transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[var(--sk-pri)] bg-[var(--sk-chip)]'
                        : cell.inCurrentMonth
                          ? 'border-[var(--sk-line)] bg-white hover:bg-[var(--sk-surface)]'
                          : 'border-transparent bg-[var(--sk-surface)]/50 text-[var(--sk-mute)]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span
                        className={`text-xs font-mono tabular-nums font-bold ${
                          isToday ? 'text-[var(--sk-pri)] underline' : ''
                        }`}
                      >
                        {cell.dayOfMonth}
                      </span>
                      {studiedMins > 0 && (
                        <span className="text-[10px] font-mono text-emerald-700 font-semibold">
                          {studiedMins}m
                        </span>
                      )}
                    </div>
                    {dayEvents.length > 0 && (
                      <div className="text-[10px] font-medium text-[var(--sk-ink)] truncate">
                        {dayEvents[0].title}
                        {dayEvents.length > 1 ? ` +${dayEvents.length - 1}` : ''}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Selected Day Agenda & Add Event */}
            <div className="pt-3 border-t border-[var(--sk-line)] space-y-2.5">
              <div className="text-xs font-bold text-[var(--sk-ink)] font-mono">
                Study Schedule · {selectedDateIso}
              </div>
              <form onSubmit={handleAddCalendarEvent} className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={calEventTitle}
                  onChange={(e) => setCalEventTitle(e.target.value)}
                  placeholder="Plan session (e.g. Paper 2 Timed Mock)"
                  aria-label="Study plan title"
                  className="flex-1 min-w-[180px] px-3 py-1.5 text-xs sk-input"
                />
                <input
                  type="text"
                  value={calEventTime}
                  onChange={(e) => setCalEventTime(e.target.value)}
                  aria-label="Study plan time"
                  className="w-20 px-2.5 py-1.5 text-xs sk-input font-mono"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-bold sk-btn-primary cursor-pointer"
                >
                  Add to Day
                </button>
              </form>
              {selectedDayEvents.length > 0 && (
                <div className="space-y-1.5">
                  {selectedDayEvents.map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-center justify-between gap-2 px-3 py-2 bg-[var(--sk-surface)] rounded-xl border border-[var(--sk-line)] text-xs"
                    >
                      <span className="font-medium text-[var(--sk-ink)]">
                        {ev.timeLabel ? `${ev.timeLabel} · ` : ''}
                        {ev.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteCalendarEvent(ev.id)}
                        aria-label={`Delete ${ev.title}`}
                        className="text-[var(--sk-mute)] hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Right Column: Revision Tasks & Bookmarks */}
          <div className="lg:col-span-5 space-y-5">
            {/* Revision Tasks */}
            <section aria-label="Revision Tasks" className="p-5 sk-card space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-[var(--sk-ink)]">
                  Revision Tasks
                </h2>
                <div className="flex items-center gap-1 text-[11px] font-semibold">
                  {(['all', 'active', 'done'] as const).map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setTaskFilter(f)}
                      className={`px-2 py-0.5 rounded-md capitalize cursor-pointer ${
                        taskFilter === f
                          ? 'bg-[var(--sk-ink)] text-white'
                          : 'text-[var(--sk-dim)] hover:bg-[var(--sk-chip)]'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleAddTask} className="flex gap-2">
                <input
                  type="text"
                  value={taskInput}
                  onChange={(e) => setTaskInput(e.target.value)}
                  placeholder="Add revision task..."
                  aria-label="New revision task"
                  className="flex-1 px-3 py-1.5 text-xs sk-input"
                />
                <button
                  type="submit"
                  className="px-3.5 py-1.5 text-xs font-bold sk-btn-primary cursor-pointer"
                >
                  Add
                </button>
              </form>

              {filteredTasks.length === 0 ? (
                <p className="text-xs text-[var(--sk-dim)] py-2">
                  No tasks in this view. Add tasks to plan your revision checklist.
                </p>
              ) : (
                <ul className="space-y-1.5 max-h-56 overflow-y-auto">
                  {filteredTasks.map((task) => (
                    <li
                      key={task.id}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-[var(--sk-line)] bg-white text-xs"
                    >
                      <label className="flex items-center gap-2.5 flex-1 cursor-pointer min-w-0">
                        <input
                          type="checkbox"
                          checked={task.done}
                          onChange={() => handleToggleTask(task.id)}
                          className="accent-[var(--sk-pri)] cursor-pointer"
                        />
                        <span
                          className={`truncate ${
                            task.done ? 'line-through text-[var(--sk-mute)]' : 'text-[var(--sk-ink)] font-medium'
                          }`}
                        >
                          {task.title}
                        </span>
                      </label>
                      <button
                        type="button"
                        onClick={() => handleDeleteTask(task.id)}
                        aria-label={`Delete task ${task.title}`}
                        className="text-[var(--sk-mute)] hover:text-rose-600 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {/* Bookmarks */}
            <section aria-label="Bookmarked Topics and Questions" className="p-5 sk-card space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Bookmark className="w-4 h-4 text-[var(--sk-pri)]" />
                  <h2 className="font-display text-base font-bold text-[var(--sk-ink)]">
                    Bookmarks ({dashboardState.bookmarks.length})
                  </h2>
                </div>
              </div>

              {dashboardState.bookmarks.length === 0 ? (
                <p className="text-xs text-[var(--sk-dim)] py-2">
                  Bookmark any topic inside Study Notes or Mock Papers and it will appear right here for quick return.
                </p>
              ) : (
                <div className="space-y-2 max-h-56 overflow-y-auto">
                  {dashboardState.bookmarks.map((bm) => (
                    <div
                      key={bm.id}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl border border-[var(--sk-line)] bg-[var(--sk-surface)] text-xs"
                    >
                      <button
                        type="button"
                        onClick={() => onNavigate(bm.route)}
                        className="text-left flex-1 min-w-0 cursor-pointer hover:underline"
                      >
                        <div className="font-semibold text-[var(--sk-ink)] truncate">
                          {bm.title}
                        </div>
                        <div className="text-[11px] text-[var(--sk-dim)] truncate">
                          {bm.subject} · {bm.subtitle}
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveBookmark(bm.id)}
                        aria-label={`Remove bookmark ${bm.title}`}
                        className="text-[var(--sk-mute)] hover:text-rose-600 cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        </div>
      )}

      {/* TAB 3: INSIGHTS & TRENDS */}
      {activeTab === 'insights' && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          <section
            aria-label="Weekly Study Minutes Trend"
            className="lg:col-span-8 p-6 sk-card space-y-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="font-display text-base font-bold text-[var(--sk-ink)]">
                  7-Day Study Time Trend
                </h2>
                <p className="text-xs text-[var(--sk-dim)] mt-0.5">
                  Daily logged study minutes compared against your {dashboardState.dailyGoalMinutes}-minute goal.
                </p>
              </div>
              <div className="font-mono text-sm font-bold tabular-nums text-[var(--sk-pri)]">
                Total: {weeklyTotalMinutes} min ({(weeklyTotalMinutes / 60).toFixed(1)}h)
              </div>
            </div>

            <div className="grid grid-cols-7 gap-3 items-end h-52 pt-6 border-b border-[var(--sk-line)] pb-3">
              {weeklyTrend.map((day) => {
                const heightPct = Math.max(
                  day.minutes > 0 ? 8 : 2,
                  Math.round((day.minutes / maxTrendMinutes) * 100)
                );
                const metGoal = day.minutes >= dashboardState.dailyGoalMinutes;
                return (
                  <div key={day.dateIso} className="flex flex-col items-center gap-2 h-full justify-end">
                    <span className="font-mono text-[11px] font-bold tabular-nums text-[var(--sk-ink)]">
                      {day.minutes}m
                    </span>
                    <div className="w-full max-w-[44px] flex-1 flex items-end">
                      <div
                        className={`w-full rounded-t-lg transition-all ${
                          metGoal
                            ? 'bg-emerald-600'
                            : day.minutes > 0
                              ? 'bg-[var(--sk-pri)]'
                              : 'bg-[var(--sk-chip)]'
                        }`}
                        style={{ height: `${heightPct}%` }}
                        title={`${day.dateIso}: ${day.minutes} min`}
                      />
                    </div>
                    <div className="text-center leading-tight">
                      <div className="text-xs font-semibold text-[var(--sk-ink)]">
                        {day.dayLabel}
                      </div>
                      <div className="text-[10px] font-mono text-[var(--sk-dim)]">
                        {day.shortDate}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="lg:col-span-4 p-5 sk-card space-y-3">
            <h2 className="font-display text-base font-bold text-[var(--sk-ink)]">
              Revision Summary ({subject})
            </h2>
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-2 border-b border-[var(--sk-line)]">
                <span className="text-[var(--sk-dim)]">Topics Studied</span>
                <strong className="font-mono tabular-nums text-[var(--sk-ink)]">
                  {milestones.notesStudiedCount} / {milestones.notesTotalCount}
                </strong>
              </div>
              <div className="flex justify-between py-2 border-b border-[var(--sk-line)]">
                <span className="text-[var(--sk-dim)]">Flashcards Mastered</span>
                <strong className="font-mono tabular-nums text-[var(--sk-ink)]">
                  {flashcardCounts.mastered} / {flashcardCounts.total}
                </strong>
              </div>
              <div className="flex justify-between py-2 border-b border-[var(--sk-line)]">
                <span className="text-[var(--sk-dim)]">Mocks Completed</span>
                <strong className="font-mono tabular-nums text-[var(--sk-ink)]">
                  {milestones.mocksCompletedCount}
                </strong>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-[var(--sk-dim)]">Tasks Completed</span>
                <strong className="font-mono tabular-nums text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {dashboardState.tasks.filter((t) => t.done).length} /{' '}
                  {dashboardState.tasks.length}
                </strong>
              </div>
            </div>
          </section>
        </div>
      )}
    </main>
  );
};
