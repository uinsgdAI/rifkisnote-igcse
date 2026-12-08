import test from 'node:test';
import assert from 'node:assert/strict';
import { SYLLABUS_0580 } from '../data/syllabus0580';
import { SYLLABUS_0606 } from '../data/syllabus0606';
import { buildAppRoutePath, parseAppRoute } from './examLogic';
import {
  advanceSimulatedClockHours,
  applyPyramidTierResult,
  buildBlankSolveProblem,
  buildChapterPyramidSet,
  buildRetrievalSummaryCounts,
  classifyRetrievalItem,
  complete48hRetrievalAttempt,
  createDefaultRetrievalStore,
  FORTY_EIGHT_HOURS_MS,
  getEffectiveNowMs,
  getPyramidChapterKey,
  resetSimulatedClock,
  scheduleTopicFor48hRetrieval,
  togglePyramidFreeAscent,
  type PyramidProgressMap,
} from './practiceSessionEngine';

test('Blank Solve generates problems for both 0580 and 0606 and masks MCQ options for open reasoning', () => {
  const p0580 = buildBlankSolveProblem({
    subject: '0580',
    chapterId: 1,
    attemptNumber: 1,
  });
  assert.ok(p0580.question.question.length > 10);
  assert.equal(p0580.question.options, undefined);
  assert.ok(p0580.prompts.strategyTags.length >= 3);

  const p0606 = buildBlankSolveProblem({
    subject: '0606',
    chapterId: 2,
    attemptNumber: 1,
  });
  assert.ok(p0606.question.question.length > 10);
  assert.equal(p0606.question.options, undefined);
  assert.ok(p0606.prompts.strategyPrompt.length > 10);
});

test('Pyramid Build creates 3 tiers and unlocks Tier 2 and Tier 3 sequentially', () => {
  let progressMap: PyramidProgressMap = {};
  const chKey = getPyramidChapterKey('0580', 2);

  const initialCards = buildChapterPyramidSet({
    subject: '0580',
    syllabus: SYLLABUS_0580,
    chapterId: 2,
    progress: progressMap[chKey],
  });
  assert.equal(initialCards.length, 3);
  assert.equal(initialCards[0].tier, 1);
  assert.equal(initialCards[0].status, 'active');
  assert.equal(initialCards[1].status, 'locked');
  assert.equal(initialCards[2].status, 'locked');

  progressMap = applyPyramidTierResult({
    progressMap,
    subject: '0580',
    chapterId: 2,
    tier: 1,
    outcome: 'mastered',
  });

  const afterTier1 = buildChapterPyramidSet({
    subject: '0580',
    syllabus: SYLLABUS_0580,
    chapterId: 2,
    progress: progressMap[chKey],
  });
  assert.equal(afterTier1[0].status, 'mastered');
  assert.equal(afterTier1[1].status, 'active');
  assert.equal(afterTier1[2].status, 'locked');

  // Marking 'gap' on Tier 2 triggers diagnostic drop suggestion back to Tier 1 without locking Tier 2
  progressMap = applyPyramidTierResult({
    progressMap,
    subject: '0580',
    chapterId: 2,
    tier: 2,
    outcome: 'gap',
  });
  assert.equal(progressMap[chKey].diagnosticDropToTier, 1);

  // Completing Tier 2 unlocks Tier 3
  progressMap = applyPyramidTierResult({
    progressMap,
    subject: '0580',
    chapterId: 2,
    tier: 2,
    outcome: 'slip',
  });
  assert.equal(progressMap[chKey].diagnosticDropToTier, null);

  const afterTier2 = buildChapterPyramidSet({
    subject: '0580',
    syllabus: SYLLABUS_0580,
    chapterId: 2,
    progress: progressMap[chKey],
  });
  assert.equal(afterTier2[2].status, 'active');
});

test('Pyramid Build supports 0606 chapters and free-ascent unlock toggle', () => {
  let progressMap: PyramidProgressMap = {};
  progressMap = togglePyramidFreeAscent({
    progressMap,
    subject: '0606',
    chapterId: 12,
    unlocked: true,
  });

  const key = getPyramidChapterKey('0606', 12);
  const cards = buildChapterPyramidSet({
    subject: '0606',
    syllabus: SYLLABUS_0606,
    chapterId: 12,
    progress: progressMap[key],
  });
  assert.equal(cards.length, 3);
  assert.equal(cards[0].status, 'active');
  assert.equal(cards[1].status, 'active');
  assert.equal(cards[2].status, 'active');
});

test('48-Hour Retrieval Rule schedules +48h window, transitions with +48h sim clock, and updates cycles', () => {
  const t0 = 1_700_000_000_000;
  let store = createDefaultRetrievalStore();

  store = scheduleTopicFor48hRetrieval(
    store,
    {
      subject: '0606',
      chapterId: 2,
      topicId: '2.2',
      topicTitle: 'The discriminant & line-curve intersections',
      questionPrompt: 'Find k for equal roots',
      sourceRef: '0606 Paper 1',
      outcome: 'slip',
      reasoningNote: 'Use b^2 - 4ac = 0 before solving',
    },
    t0
  );

  assert.equal(store.items.length, 1);
  assert.equal(store.items[0].dueAtMs, t0 + FORTY_EIGHT_HOURS_MS);

  // At t0, item must be cooling down with English labels
  const coolingCls = classifyRetrievalItem(store.items[0], getEffectiveNowMs(store, t0));
  assert.equal(coolingCls.bucket, 'cooling');
  assert.match(coolingCls.statusLabel, /^Cooling down \(48h\)/);

  // Simulate advancing +48 hours
  store = advanceSimulatedClockHours(store, 48);
  const effectiveAfter48h = getEffectiveNowMs(store, t0);
  const dueCls = classifyRetrievalItem(store.items[0], effectiveAfter48h);
  assert.equal(dueCls.bucket, 'due');
  assert.equal(dueCls.countdownLabel, 'Ready to retest');
  assert.equal(dueCls.statusLabel, 'Due Now · 48-Hour Rule Reached');

  const countsDue = buildRetrievalSummaryCounts(store, '0606', t0);
  assert.deepEqual(countsDue, { dueCount: 1, coolingCount: 0, retainedCount: 1 - 1, totalCount: 1 });

  // Passing the 48h retrieval check advances to Cycle 2 (Retained / 7d window)
  store = complete48hRetrievalAttempt(
    store,
    {
      subject: '0606',
      topicId: '2.2',
      outcome: 'mastered',
    },
    t0
  );
  assert.equal(store.items[0].cycle, 2);
  const afterPassCls = classifyRetrievalItem(store.items[0], effectiveAfter48h);
  assert.equal(afterPassCls.bucket, 'retained');
  assert.match(afterPassCls.statusLabel, /^Passed 48h · Next check in /);

  // Failing after a later simulation resets back to Cycle 1 (+48h)
  store = complete48hRetrievalAttempt(
    store,
    {
      subject: '0606',
      topicId: '2.2',
      outcome: 'gap',
    },
    t0
  );
  assert.equal(store.items[0].cycle, 1);
  assert.equal(classifyRetrievalItem(store.items[0], effectiveAfter48h).bucket, 'cooling');

  store = resetSimulatedClock(store);
  assert.equal(store.simulatedOffsetMs, 0);
});

test('parseAppRoute and buildAppRoutePath support standalone Practice Session routes for 0580 and 0606', () => {
  assert.deepEqual(parseAppRoute('/practice-session'), {
    view: 'practice-session',
    subject: '0580',
    method: undefined,
  });
  assert.deepEqual(parseAppRoute('/practice-session/pyramid-build'), {
    view: 'practice-session',
    subject: '0580',
    method: 'pyramid-build',
  });
  assert.deepEqual(parseAppRoute('/0606/practice-session/retrieval-48h'), {
    view: 'practice-session',
    subject: '0606',
    method: 'retrieval-48h',
  });
  assert.equal(
    buildAppRoutePath({ view: 'practice-session', subject: '0580', method: 'blank-solve' }),
    '/practice-session/blank-solve'
  );
  assert.equal(
    buildAppRoutePath({ view: 'practice-session', subject: '0606', method: 'pyramid-build' }),
    '/0606/practice-session/pyramid-build'
  );
});
