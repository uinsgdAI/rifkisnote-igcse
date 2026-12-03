import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildMonthlyCalendarGrid,
  computeDaysUntilExam,
  computeMilestonesSummary,
  computeStudyStreak,
  computeWeeklyTrend,
  DASHBOARD_STORAGE_KEY,
  loadDashboardState,
} from './studyDashboard';
import {
  buildAutoFlashcardsFromSyllabus,
  countFlashcardMastery,
  CUSTOM_FLASHCARDS_STORAGE_KEY,
  filterFlashcards,
  FLASHCARD_MASTERY_STORAGE_KEY,
  loadCustomFlashcards,
  loadFlashcardMasteryMap,
} from './flashcardEngine';
import {
  buildDefaultMockSlots,
  mergeManifestWithDefaults,
  selectMockSlotForStudent,
  validateSlotId,
} from './mockExamCatalog';
import { handleMockPdfApiRequest, type MockPdfStorageAdapter } from './mockPdfServer';
import { SYLLABUS_0580 } from '../data/syllabus0580';
import { SYLLABUS_0606 } from '../data/syllabus0606';
import {
  buildAppRoutePath,
  parseAppRoute,
  readToolsSidebarHidden,
  resolvePracticeSection,
  TOOLS_SIDEBAR_HIDDEN_KEY,
  writeToolsSidebarHidden,
} from './examLogic';

function createMemoryMockStorage(): MockPdfStorageAdapter {
  const jsonMap = new Map<string, string>();
  const pdfMap = new Map<string, Uint8Array>();

  return {
    async readJson<T>(key: string): Promise<T | null> {
      const raw = jsonMap.get(key);
      return raw ? (JSON.parse(raw) as T) : null;
    },
    async writeJson(key: string, value: unknown): Promise<void> {
      jsonMap.set(key, JSON.stringify(value));
    },
    async readPdf(key: string) {
      const bytes = pdfMap.get(key);
      return bytes ? { body: bytes, size: bytes.byteLength } : null;
    },
    async writePdf(key: string, bytes: Uint8Array): Promise<void> {
      pdfMap.set(key, new Uint8Array(bytes));
    },
    async deleteObject(key: string): Promise<void> {
      jsonMap.delete(key);
      pdfMap.delete(key);
    },
  };
}

test('Dashboard streak, exam countdown, weekly trend, calendar grid, and milestones compute accurately', () => {
  assert.equal(computeDaysUntilExam('2026-12-10', '2026-12-03'), 7);
  assert.equal(computeDaysUntilExam('2026-12-03', '2026-12-03'), 0);

  const minutesMap = {
    '2026-11-30': 25,
    '2026-12-01': 45,
    '2026-12-02': 30,
  };
  assert.equal(computeStudyStreak(minutesMap, '2026-12-03'), 3);
  assert.equal(computeStudyStreak({ ...minutesMap, '2026-12-03': 20 }, '2026-12-03'), 4);

  const trend = computeWeeklyTrend(minutesMap, '2026-12-03', 7);
  assert.equal(trend.length, 7);
  assert.equal(trend[5].minutes, 30);
  assert.equal(trend[6].dateIso, '2026-12-03');

  const grid = buildMonthlyCalendarGrid(2026, 11); // December 2026
  assert.ok(grid.length === 35 || grid.length === 42);
  assert.equal(grid.filter((c) => c.inCurrentMonth).length, 31);

  const milestones = computeMilestonesSummary({
    studiedTopicIds: ['1.1', '1.2', '1.3'],
    weakTopicIds: ['4.8'],
    totalTopicsCount: 10,
    mockHistory: [
      {
        id: 'm1',
        subject: '0580',
        title: 'Paper 2 Mock',
        mode: 'mock-ext-p2',
        scorePct: 80,
        durationSeconds: 1200,
        completedAt: '2026-12-03T10:00:00Z',
        source: 'procedural',
      },
      {
        id: 'm2',
        subject: '0580',
        title: 'Paper 4 Mock',
        mode: 'ai-pdf-vault',
        scorePct: 90,
        durationSeconds: 1800,
        completedAt: '2026-12-03T11:00:00Z',
        source: 'ai-pdf-vault',
      },
    ],
    subject: '0580',
    flashcardsMasteredCount: 14,
    flashcardsTotalCount: 40,
  });

  assert.equal(milestones.notesProgressPct, 30);
  assert.equal(milestones.mocksCompletedCount, 2);
  assert.equal(milestones.averageMockScorePct, 85);
});

test('Flashcard engine generates KaTeX cards from 0580 and 0606 notes and supports filtering/mastery counts', () => {
  const cards0580 = buildAutoFlashcardsFromSyllabus('0580', SYLLABUS_0580);
  const cards0606 = buildAutoFlashcardsFromSyllabus('0606', SYLLABUS_0606);

  assert.ok(cards0580.length > 80, `Expected >80 0580 cards, got ${cards0580.length}`);
  assert.ok(cards0606.length > 30, `Expected >30 0606 cards, got ${cards0606.length}`);

  const customCard = {
    id: 'custom-1',
    subject: '0580' as const,
    chapterId: 4,
    chapterTitle: 'Geometry',
    topicId: '4.8',
    topicTitle: 'Circle theorems II',
    source: 'custom' as const,
    front: 'Opposite angles in a cyclic quadrilateral',
    back: 'Sum to $180^\\circ$',
  };

  const combined = [customCard, ...cards0580];
  const masteryMap = { [cards0580[0].id]: 'mastered' as const, 'custom-1': 'review' as const };
  const reviewOnly = filterFlashcards({
    cards: combined,
    subject: '0580',
    chapterId: 4,
    sourceFilter: 'review',
    searchQuery: 'cyclic',
    masteryMap,
  });
  assert.ok(reviewOnly.some((c) => c.id === 'custom-1'));

  const counts = countFlashcardMastery(combined, masteryMap);
  assert.equal(counts.mastered, 1);
  assert.equal(counts.review, 1);
});

test('Mock Exam Catalog generates 24 slots (4 per paper across 0580 P1-P4 and 0606 P1-P2) and rotates student selection', () => {
  const slots = buildDefaultMockSlots();
  assert.equal(slots.length, 24);
  assert.equal(slots.filter((s) => s.subject === '0580').length, 16);
  assert.equal(slots.filter((s) => s.subject === '0606').length, 8);

  assert.deepEqual(validateSlotId('0580-p2-m4'), {
    subject: '0580',
    paperCode: 'P2',
    slotIndex: 4,
  });
  assert.equal(validateSlotId('../evil-path'), null);

  const patched = mergeManifestWithDefaults([
    { id: '0580-p2-m1', qpUploaded: true, msUploaded: true, difficulty: 'Standard' },
    { id: '0580-p2-m2', qpUploaded: true, msUploaded: true, difficulty: 'Exam-Ready' },
  ]);

  const first = selectMockSlotForStudent({
    slots: patched,
    subject: '0580',
    paperCode: 'P2',
  });
  assert.equal(first?.id, '0580-p2-m1');

  const second = selectMockSlotForStudent({
    slots: patched,
    subject: '0580',
    paperCode: 'P2',
    lastServedSlotId: '0580-p2-m1',
  });
  assert.equal(second?.id, '0580-p2-m2');
});

test('Mock PDF Server enforces Admin PIN claim/auth, Bearer protection, %PDF- validation, and serves uploaded PDFs', async () => {
  const storage = createMemoryMockStorage();

  // Unauthenticated upload rejected with 401
  const unauthResp = await handleMockPdfApiRequest({
    request: new Request('https://example.com/api/mock-pdfs/upload?slotId=0580-p2-m1&docType=qp', {
      method: 'POST',
      body: new TextEncoder().encode('%PDF-1.4\n1 0 obj\n<<>>\nendobj'),
    }),
    storage,
  });
  assert.equal(unauthResp?.status, 401);

  // Claim initial PIN
  const claimResp = await handleMockPdfApiRequest({
    request: new Request('https://example.com/api/mock-pdfs/admin/claim', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin: '4829' }),
    }),
    storage,
  });
  assert.equal(claimResp?.status, 201);
  const { token } = (await claimResp!.json()) as { token: string };
  assert.ok(token.length > 20);

  // Second claim attempt locked with 409
  const secondClaim = await handleMockPdfApiRequest({
    request: new Request('https://example.com/api/mock-pdfs/admin/claim', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pin: '9999' }),
    }),
    storage,
  });
  assert.equal(secondClaim?.status, 409);

  // Non-PDF file rejected with 400
  const badUpload = await handleMockPdfApiRequest({
    request: new Request('https://example.com/api/mock-pdfs/upload?slotId=0580-p2-m1&docType=qp', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/pdf',
      },
      body: new TextEncoder().encode('<html>Not a PDF</html>'),
    }),
    storage,
  });
  assert.equal(badUpload?.status, 400);

  // Valid PDF upload succeeds & streams back
  const pdfBytes = new TextEncoder().encode('%PDF-1.4\n%MockExamPaper\n%%EOF\n');
  const goodUpload = await handleMockPdfApiRequest({
    request: new Request('https://example.com/api/mock-pdfs/upload?slotId=0580-p2-m1&docType=qp&filename=mock2.pdf', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/pdf',
      },
      body: pdfBytes,
    }),
    storage,
  });
  assert.equal(goodUpload?.status, 200);

  const fetchPdf = await handleMockPdfApiRequest({
    request: new Request('https://example.com/api/mock-pdfs/file?slotId=0580-p2-m1&docType=qp'),
    storage,
  });
  assert.equal(fetchPdf?.status, 200);
  assert.equal(fetchPdf?.headers.get('Content-Type'), 'application/pdf');
  const gotText = await fetchPdf!.text();
  assert.ok(gotText.startsWith('%PDF-1.4'));
});

test('App routes support /dashboard, /flashcards, and /practice/*/mock-builder for 0580 and 0606', () => {
  assert.deepEqual(parseAppRoute('/dashboard'), { view: 'dashboard', subject: '0580' });
  assert.deepEqual(parseAppRoute('/0606/dashboard'), { view: 'dashboard', subject: '0606' });
  assert.deepEqual(parseAppRoute('/flashcards'), { view: 'flashcards', subject: '0580' });
  assert.deepEqual(parseAppRoute('/0606/flashcards'), { view: 'flashcards', subject: '0606' });
  assert.equal(buildAppRoutePath({ view: 'dashboard', subject: '0606' }), '/0606/dashboard');
  assert.equal(buildAppRoutePath({ view: 'flashcards', subject: '0580' }), '/flashcards');
  assert.equal(resolvePracticeSection('mock-builder'), 'mock-builder');
});

test('Storage loaders recover safely from null, array, or malformed legacy localStorage payloads', () => {
  const prevWindow = (globalThis as { window?: unknown }).window;
  const store = new Map<string, string>();
  (globalThis as { window: unknown }).window = {
    localStorage: {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => store.set(k, v),
      removeItem: (k: string) => store.delete(k),
    },
  };

  try {
    store.set(DASHBOARD_STORAGE_KEY, 'null');
    store.set(CUSTOM_FLASHCARDS_STORAGE_KEY, 'null');
    store.set(FLASHCARD_MASTERY_STORAGE_KEY, '[]');
    const d1 = loadDashboardState();
    assert.equal(d1.dailyGoalMinutes, 60);
    assert.deepEqual(d1.bookmarks, []);
    assert.deepEqual(loadCustomFlashcards(), []);
    assert.deepEqual(loadFlashcardMasteryMap(), {});

    store.set(
      DASHBOARD_STORAGE_KEY,
      JSON.stringify({
        dailyGoalMinutes: 'bad',
        dailyMinutesByDate: ['invalid'],
        bookmarks: [{ id: 'broken-only' }, null],
        tasks: [{ bad: true }],
      })
    );
    const d2 = loadDashboardState();
    assert.equal(d2.dailyGoalMinutes, 60);
    assert.deepEqual(d2.dailyMinutesByDate, {});
    assert.deepEqual(d2.bookmarks, []);
    assert.deepEqual(d2.tasks, []);

    assert.equal(readToolsSidebarHidden(), false);
    writeToolsSidebarHidden(true);
    assert.equal(store.get(TOOLS_SIDEBAR_HIDDEN_KEY), 'true');
    assert.equal(readToolsSidebarHidden(), true);
    writeToolsSidebarHidden(false);
    assert.equal(readToolsSidebarHidden(), false);
  } finally {
    if (prevWindow === undefined) {
      delete (globalThis as { window?: unknown }).window;
    } else {
      (globalThis as { window?: unknown }).window = prevWindow;
    }
  }
});
