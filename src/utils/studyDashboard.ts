import type { AppRoute, SubjectCode } from '../types/syllabus';

export interface ExamCountdownItem {
  id: string;
  subject: SubjectCode;
  title: string;
  dateIso: string; // YYYY-MM-DD
  paperLabel: string;
}

export interface StudyTaskItem {
  id: string;
  title: string;
  subject: SubjectCode;
  topicId?: string;
  dueDateIso?: string;
  done: boolean;
  createdAt: string;
}

export interface CalendarStudyEvent {
  id: string;
  dateIso: string; // YYYY-MM-DD
  title: string;
  timeLabel?: string;
  subject: SubjectCode;
  kind: 'study' | 'mock' | 'exam';
}

export interface StudyBookmarkItem {
  id: string;
  subject: SubjectCode;
  kind: 'topic' | 'question' | 'mock';
  title: string;
  subtitle: string;
  route: AppRoute;
  savedAt: string;
}

export interface MockAttemptRecord {
  id: string;
  subject: SubjectCode;
  title: string;
  mode: string;
  scorePct?: number;
  earnedMarks?: number;
  totalMarks?: number;
  durationSeconds: number;
  completedAt: string;
  source: 'procedural' | 'ai-pdf-vault';
}

export interface DashboardStoreState {
  version: 1;
  dailyGoalMinutes: number;
  dailyMinutesByDate: Record<string, number>;
  examDates: ExamCountdownItem[];
  tasks: StudyTaskItem[];
  calendarEvents: CalendarStudyEvent[];
  bookmarks: StudyBookmarkItem[];
  mockHistory: MockAttemptRecord[];
}

export const DASHBOARD_STORAGE_KEY = 'rifkis_notes_dashboard_state_v1';

export function formatDateIsoLocal(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysIso(dateIso: string, deltaDays: number): string {
  const parts = dateIso.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => !Number.isFinite(n))) {
    return dateIso;
  }
  const dt = new Date(parts[0], parts[1] - 1, parts[2] + deltaDays);
  return formatDateIsoLocal(dt);
}

export function createDefaultDashboardState(todayIso: string = formatDateIsoLocal()): DashboardStoreState {
  return {
    version: 1,
    dailyGoalMinutes: 60,
    dailyMinutesByDate: {},
    examDates: [],
    tasks: [],
    calendarEvents: [],
    bookmarks: [],
    mockHistory: [],
  };
}

export function loadDashboardState(): DashboardStoreState {
  const fallback = createDefaultDashboardState();
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(DASHBOARD_STORAGE_KEY);
    if (!raw) return fallback;
    const parsedRaw: unknown = JSON.parse(raw);
    if (!parsedRaw || typeof parsedRaw !== 'object' || Array.isArray(parsedRaw)) {
      return fallback;
    }
    const parsed = parsedRaw as Partial<DashboardStoreState>;

    const safeMinutesMap: Record<string, number> = {};
    if (
      parsed.dailyMinutesByDate &&
      typeof parsed.dailyMinutesByDate === 'object' &&
      !Array.isArray(parsed.dailyMinutesByDate)
    ) {
      for (const [k, v] of Object.entries(parsed.dailyMinutesByDate)) {
        if (typeof k === 'string' && typeof v === 'number' && Number.isFinite(v) && v >= 0) {
          safeMinutesMap[k] = v;
        }
      }
    }

    const safeBookmarks = Array.isArray(parsed.bookmarks)
      ? parsed.bookmarks.filter(
          (b): b is StudyBookmarkItem =>
            Boolean(b) &&
            typeof b === 'object' &&
            typeof b.id === 'string' &&
            typeof b.title === 'string' &&
            Boolean(b.route) &&
            typeof b.route === 'object' &&
            typeof b.route.view === 'string'
        )
      : [];

    const safeExamDates = Array.isArray(parsed.examDates)
      ? parsed.examDates.filter(
          (e): e is ExamCountdownItem =>
            Boolean(e) &&
            typeof e === 'object' &&
            typeof e.id === 'string' &&
            typeof e.title === 'string' &&
            typeof e.dateIso === 'string'
        )
      : [];

    const safeTasks = Array.isArray(parsed.tasks)
      ? parsed.tasks.filter(
          (t): t is StudyTaskItem =>
            Boolean(t) &&
            typeof t === 'object' &&
            typeof t.id === 'string' &&
            typeof t.title === 'string' &&
            typeof t.done === 'boolean'
        )
      : [];

    const safeCalendarEvents = Array.isArray(parsed.calendarEvents)
      ? parsed.calendarEvents.filter(
          (ev): ev is CalendarStudyEvent =>
            Boolean(ev) &&
            typeof ev === 'object' &&
            typeof ev.id === 'string' &&
            typeof ev.dateIso === 'string' &&
            typeof ev.title === 'string'
        )
      : [];

    const safeMockHistory = Array.isArray(parsed.mockHistory)
      ? parsed.mockHistory.filter(
          (m): m is MockAttemptRecord =>
            Boolean(m) &&
            typeof m === 'object' &&
            typeof m.id === 'string' &&
            typeof m.title === 'string'
        )
      : [];

    return {
      version: 1,
      dailyGoalMinutes:
        typeof parsed.dailyGoalMinutes === 'number' &&
        Number.isFinite(parsed.dailyGoalMinutes) &&
        parsed.dailyGoalMinutes >= 10 &&
        parsed.dailyGoalMinutes <= 480
          ? parsed.dailyGoalMinutes
          : 60,
      dailyMinutesByDate: safeMinutesMap,
      examDates: safeExamDates,
      tasks: safeTasks,
      calendarEvents: safeCalendarEvents,
      bookmarks: safeBookmarks,
      mockHistory: safeMockHistory,
    };
  } catch {
    return fallback;
  }
}

export function saveDashboardState(state: DashboardStoreState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(DASHBOARD_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function computeDaysUntilExam(dateIso: string, todayIso: string = formatDateIsoLocal()): number | null {
  const targetParts = dateIso.split('-').map(Number);
  const todayParts = todayIso.split('-').map(Number);
  if (
    targetParts.length !== 3 ||
    todayParts.length !== 3 ||
    targetParts.some((n) => !Number.isFinite(n)) ||
    todayParts.some((n) => !Number.isFinite(n))
  ) {
    return null;
  }
  const targetUtc = Date.UTC(targetParts[0], targetParts[1] - 1, targetParts[2]);
  const todayUtc = Date.UTC(todayParts[0], todayParts[1] - 1, todayParts[2]);
  return Math.round((targetUtc - todayUtc) / 86_400_000);
}

/**
 * Counts consecutive study days ending at `todayIso` (or `yesterday` if today has 0 min yet).
 */
export function computeStudyStreak(
  dailyMinutesByDate: Record<string, number>,
  todayIso: string = formatDateIsoLocal(),
  minMinutesPerDay = 1
): number {
  const todayMin = dailyMinutesByDate[todayIso] ?? 0;
  let cursor = todayMin >= minMinutesPerDay ? todayIso : addDaysIso(todayIso, -1);
  let streak = 0;

  for (let i = 0; i < 365; i += 1) {
    if ((dailyMinutesByDate[cursor] ?? 0) >= minMinutesPerDay) {
      streak += 1;
      cursor = addDaysIso(cursor, -1);
    } else {
      break;
    }
  }

  return streak;
}

export interface DailyTrendPoint {
  dateIso: string;
  dayLabel: string;
  shortDate: string;
  minutes: number;
}

const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function computeWeeklyTrend(
  dailyMinutesByDate: Record<string, number>,
  todayIso: string = formatDateIsoLocal(),
  daysCount = 7
): DailyTrendPoint[] {
  const points: DailyTrendPoint[] = [];
  for (let offset = -(daysCount - 1); offset <= 0; offset += 1) {
    const dateIso = addDaysIso(todayIso, offset);
    const [y, m, d] = dateIso.split('-').map(Number);
    const dt = new Date(y, m - 1, d);
    points.push({
      dateIso,
      dayLabel: WEEKDAY_LABELS[dt.getDay()] ?? '',
      shortDate: `${d}/${m}`,
      minutes: Math.max(0, Math.round(dailyMinutesByDate[dateIso] ?? 0)),
    });
  }
  return points;
}

export interface CalendarCell {
  dateIso: string;
  dayOfMonth: number;
  inCurrentMonth: boolean;
}

export function buildMonthlyCalendarGrid(year: number, monthZeroIndexed: number): CalendarCell[] {
  const firstOfMonth = new Date(year, monthZeroIndexed, 1);
  const startDayOfWeek = firstOfMonth.getDay(); // 0 = Sun
  const daysInMonth = new Date(year, monthZeroIndexed + 1, 0).getDate();
  const totalCells = startDayOfWeek + daysInMonth > 35 ? 42 : 35;

  const cells: CalendarCell[] = [];
  for (let i = 0; i < totalCells; i += 1) {
    const dt = new Date(year, monthZeroIndexed, 1 - startDayOfWeek + i);
    cells.push({
      dateIso: formatDateIsoLocal(dt),
      dayOfMonth: dt.getDate(),
      inCurrentMonth: dt.getMonth() === monthZeroIndexed && dt.getFullYear() === year,
    });
  }
  return cells;
}

export interface MilestonesSummary {
  notesStudiedCount: number;
  notesTotalCount: number;
  notesProgressPct: number;
  weakTopicsCount: number;
  mocksCompletedCount: number;
  averageMockScorePct: number | null;
  flashcardsMasteredCount: number;
  flashcardsTotalCount: number;
}

export function computeMilestonesSummary(params: {
  studiedTopicIds: string[];
  weakTopicIds: string[];
  totalTopicsCount: number;
  mockHistory: MockAttemptRecord[];
  subject: SubjectCode;
  flashcardsMasteredCount: number;
  flashcardsTotalCount: number;
}): MilestonesSummary {
  const {
    studiedTopicIds,
    weakTopicIds,
    totalTopicsCount,
    mockHistory,
    subject,
    flashcardsMasteredCount,
    flashcardsTotalCount,
  } = params;

  const subjectMocks = mockHistory.filter((m) => m.subject === subject);
  const scoredMocks = subjectMocks.filter((m) => typeof m.scorePct === 'number');
  const averageMockScorePct =
    scoredMocks.length > 0
      ? Math.round(
          scoredMocks.reduce((acc, m) => acc + (m.scorePct ?? 0), 0) / scoredMocks.length
        )
      : null;

  const safeTotal = Math.max(1, totalTopicsCount);
  const notesProgressPct = Math.min(100, Math.round((studiedTopicIds.length / safeTotal) * 100));

  return {
    notesStudiedCount: studiedTopicIds.length,
    notesTotalCount: totalTopicsCount,
    notesProgressPct,
    weakTopicsCount: weakTopicIds.length,
    mocksCompletedCount: subjectMocks.length,
    averageMockScorePct,
    flashcardsMasteredCount,
    flashcardsTotalCount,
  };
}
