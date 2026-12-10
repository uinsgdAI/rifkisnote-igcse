import test from 'node:test';
import assert from 'node:assert/strict';
import { SYLLABUS_0580 } from '../data/syllabus0580';
import { SYLLABUS_0606 } from '../data/syllabus0606';
import { buildAppRoutePath, parseAppRoute } from './examLogic';
import katex from 'katex';
import {
  TOPICAL_PAST_PAPER_QUESTIONS_0580,
  TOPICAL_PAST_PAPER_QUESTIONS_0606,
} from '../data/topicalPracticeQuestions';
import { ALL_CONCEPTUAL_QUESTIONS } from '../data/conceptualQuestions';
import {
  advanceSimulatedClockHours,
  applyPyramidTierResult,
  buildBlankSolveProblem,
  buildChapterPyramidSet,
  buildNoteDerivedQuestions,
  buildRetrievalSummaryCounts,
  classifyRetrievalItem,
  complete48hRetrievalAttempt,
  createDefaultRetrievalStore,
  FORTY_EIGHT_HOURS_MS,
  getConceptualQuestions,
  getEffectiveNowMs,
  getMatchingTopicalPack,
  getPyramidChapterKey,
  getRelatedConceptsForTopic,
  getSubtopicForQuestion,
  getTargetDifficultyForRetrieval,
  resetSimulatedClock,
  scheduleTopicFor48hRetrieval,
  togglePyramidFreeAscent,
  type PyramidProgressMap,
} from './practiceSessionEngine';
import { tokenizeMathText } from './mathTextParser';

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
  assert.deepEqual(parseAppRoute('/practice-session/concepts-why'), {
    view: 'practice-session',
    subject: '0580',
    method: 'concepts-why',
  });
  assert.deepEqual(parseAppRoute('/0606/practice-session/concepts-why'), {
    view: 'practice-session',
    subject: '0606',
    method: 'concepts-why',
  });
  assert.equal(
    buildAppRoutePath({ view: 'practice-session', subject: '0580', method: 'concepts-why' }),
    '/practice-session/concepts-why'
  );
});

test('Study Notes workedExamples & quickChecks automatically sync into Practice Session for 0580 and 0606', () => {
  const derived0580 = buildNoteDerivedQuestions('0580', 3, '3.7');
  assert.ok(
    derived0580.length >= 2,
    'Expected 0580 Topic 3.7 (Perpendicular Lines & Bisectors) to emit multiple Study Note problems'
  );
  assert.ok(
    derived0580.some((entry) =>
      /perpendicular|bisector|74|midpoint/i.test(
        `${entry.question.question} ${entry.question.fullSolution}`
      )
    ),
    'Expected freshly updated 0580 3.7 Study Note worked example / quickCheck content in derived questions'
  );

  // Check Chapter coverage across all 0580 and 0606 chapters
  for (const ch of SYLLABUS_0580) {
    const chNotes = buildNoteDerivedQuestions('0580', ch.id);
    assert.ok(chNotes.length >= ch.subtopics.length, `0580 Ch ${ch.id} should yield note-derived items`);
  }
  for (const ch of SYLLABUS_0606) {
    const chNotes = buildNoteDerivedQuestions('0606', ch.id);
    assert.ok(chNotes.length >= ch.subtopics.length, `0606 Ch ${ch.id} should yield note-derived items`);
  }

  // Updated PDF note topics such as 0580 6.4, 9.7 and 0606 10.1 / 13.2 are directly playable
  const pTrig = buildBlankSolveProblem({
    subject: '0580',
    chapterId: 6,
    topicId: '6.4',
    sourceFilter: 'notes',
    attemptNumber: 1,
  });
  assert.equal(pTrig.question.topicId, '6.4');
  assert.ok(pTrig.question.sourceRef.includes('Study Notes'));

  const pGeom = buildBlankSolveProblem({
    subject: '0580',
    chapterId: 3,
    topicId: '3.7',
    sourceFilter: 'notes',
    attemptNumber: 1,
  });
  assert.equal(pGeom.question.topicId, '3.7');
  assert.ok(
    pGeom.prompts.strategyTags.some((t) => /m1 × m2|Midpoint/i.test(t)),
    'Expected Coordinate Geometry strategy tags for 3.7'
  );

  const p0606 = buildBlankSolveProblem({
    subject: '0606',
    chapterId: 10,
    topicId: '10.1',
    sourceFilter: 'notes',
    attemptNumber: 1,
  });
  assert.equal(p0606.question.topicId, '10.1');
  assert.ok(getSubtopicForQuestion('0606', '10.1')?.keyFormulas.length);
  assert.ok(getSubtopicForQuestion('0580', '9.7')?.bigIdea);
});

test('Pyramid Build Shuffle Tier Problems rotates items across attemptNumber and Study Note problems parse cleanly with KaTeX', () => {
  const firstRun = buildChapterPyramidSet({
    subject: '0580',
    syllabus: SYLLABUS_0580,
    chapterId: 3,
    attemptNumber: 1,
  });
  const secondRun = buildChapterPyramidSet({
    subject: '0580',
    syllabus: SYLLABUS_0580,
    chapterId: 3,
    attemptNumber: 2,
  });
  assert.equal(firstRun.length, 3);
  assert.equal(secondRun.length, 3);
  const changed = [0, 1, 2].some(
    (idx) => firstRun[idx].question.id !== secondRun[idx].question.id
  );
  assert.ok(changed, 'Incrementing attemptNumber should cycle at least one Pyramid tier item');

  const sampleDerived = [
    ...buildNoteDerivedQuestions('0580', 3),
    ...buildNoteDerivedQuestions('0580', 6),
    ...buildNoteDerivedQuestions('0580', 9),
    ...buildNoteDerivedQuestions('0606', 10),
    ...buildNoteDerivedQuestions('0606', 13),
  ];
  for (const entry of sampleDerived) {
    const q = entry.question;
    const texts = [
      q.question,
      q.correctAnswer,
      q.fullSolution,
      ...q.markScheme.map((s) => s.detail),
    ];
    for (const raw of texts) {
      for (const seg of tokenizeMathText(raw)) {
        if (seg.type === 'inline' || seg.type === 'display') {
          assert.doesNotThrow(() =>
            katex.renderToString(seg.content, {
              displayMode: seg.type === 'display',
              throwOnError: true,
              strict: false,
            })
          );
        }
      }
    }
  }
});

test('Blank Solve, Pyramid Build, and 48h Retrieval separate Topical/Past Papers vs Generated and scale Easy to Challenging by method', () => {
  const topicalProblem = buildBlankSolveProblem({
    subject: '0580',
    chapterId: 7,
    sourceFilter: 'topical-past-paper',
    difficulty: 'challenging',
    attemptNumber: 1,
  });
  assert.ok(
    topicalProblem.origin === 'topical-paper' || topicalProblem.origin === 'past-paper',
    `Expected topical/past-paper origin, got ${topicalProblem.origin}`
  );
  assert.equal(topicalProblem.difficulty, 'challenging');

  const easyGenerated = buildBlankSolveProblem({
    subject: '0580',
    chapterId: 1,
    sourceFilter: 'generated',
    difficulty: 'easy',
    attemptNumber: 1,
  });
  assert.equal(easyGenerated.origin, 'generated');
  assert.equal(easyGenerated.difficulty, 'easy');

  // Method 2: Pyramid Build aligns Tier 1 = easy, Tier 2 = medium, Tier 3 = challenging
  const pyr0580 = buildChapterPyramidSet({
    subject: '0580',
    syllabus: SYLLABUS_0580,
    chapterId: 3,
    attemptNumber: 1,
  });
  assert.equal(pyr0580[0].difficulty, 'easy');
  assert.equal(pyr0580[1].difficulty, 'medium');
  assert.equal(pyr0580[2].difficulty, 'challenging');

  const pyr0606 = buildChapterPyramidSet({
    subject: '0606',
    syllabus: SYLLABUS_0606,
    chapterId: 10,
    attemptNumber: 1,
  });
  assert.equal(pyr0606[0].difficulty, 'easy');
  assert.equal(pyr0606[2].difficulty, 'challenging');

  // Method 3: 48h Retrieval adapts difficulty by cycle & previous outcome
  assert.equal(
    getTargetDifficultyForRetrieval({ cycle: 1, lastOutcome: 'gap' }).difficulty,
    'easy'
  );
  assert.equal(
    getTargetDifficultyForRetrieval({ cycle: 1, lastOutcome: 'slip' }).difficulty,
    'medium'
  );
  assert.equal(
    getTargetDifficultyForRetrieval({ cycle: 2, lastOutcome: 'mastered' }).difficulty,
    'challenging'
  );

  // Matching topical paper PDF pack exists for curated topics
  assert.ok(getMatchingTopicalPack('0580', '3.7')?.id);
  assert.ok(getMatchingTopicalPack('0606', '10.1')?.id);

  // Validate KaTeX compilation across every curated Topical & Past Paper question
  for (const q of [...TOPICAL_PAST_PAPER_QUESTIONS_0580, ...TOPICAL_PAST_PAPER_QUESTIONS_0606]) {
    const texts = [
      q.question,
      q.correctAnswer,
      q.fullSolution,
      ...q.markScheme.map((s) => s.detail),
    ];
    for (const raw of texts) {
      for (const seg of tokenizeMathText(raw)) {
        if (seg.type === 'inline' || seg.type === 'display') {
          assert.doesNotThrow(() =>
            katex.renderToString(seg.content, {
              displayMode: seg.type === 'display',
              throwOnError: true,
              strict: false,
            })
          );
        }
      }
    }
  }
});

test('Key Concepts & Common "Why?" questions cover 0580/0606, filter cleanly, integrate into Blank Solve, and compile without KaTeX errors', () => {
  const concepts0580 = getConceptualQuestions('0580');
  const concepts0606 = getConceptualQuestions('0606');
  assert.ok(concepts0580.length >= 15, 'Expected rich 0580 concept & why deck');
  assert.ok(concepts0606.length >= 10, 'Expected rich 0606 concept & why deck');

  assert.ok(
    concepts0580.some((c) => c.kind === 'key-concept' && /what is a function/i.test(c.shortTitle)),
    'Expected 0580 "What is a function" key-concept card'
  );
  assert.ok(
    concepts0606.some((c) => c.kind === 'key-concept' && /what is a function/i.test(c.shortTitle)),
    'Expected 0606 "What is a function" key-concept card'
  );
  assert.ok(
    concepts0580.some((c) => c.kind === 'common-why'),
    'Expected 0580 common "Why?" entries'
  );
  assert.ok(
    concepts0606.some((c) => c.kind === 'common-why'),
    'Expected 0606 common "Why?" entries'
  );

  // Search & kind filters
  const fnHits = getConceptualQuestions('0606', { kind: 'key-concept', search: 'function' });
  assert.ok(fnHits.length >= 1);
  assert.ok(fnHits.every((item) => item.kind === 'key-concept'));

  // Topic concept bridge lookup
  const bridgeVec = getRelatedConceptsForTopic('0580', '7.4', 7);
  assert.ok(bridgeVec.some((item) => /collinear|trapezium/i.test(item.shortTitle)));

  // Blank Solve supports sourceFilter === 'concept-why' for both subjects
  const blankConcept0580 = buildBlankSolveProblem({
    subject: '0580',
    sourceFilter: 'concept-why',
    attemptNumber: 1,
  });
  assert.equal(blankConcept0580.origin, 'concept-why');
  assert.ok(blankConcept0580.question.markScheme.some((s) => s.code === 'Intuition'));

  const blankConcept0606 = buildBlankSolveProblem({
    subject: '0606',
    sourceFilter: 'concept-why',
    attemptNumber: 1,
  });
  assert.equal(blankConcept0606.origin, 'concept-why');

  // Strict KaTeX check across every field of ALL_CONCEPTUAL_QUESTIONS
  for (const item of ALL_CONCEPTUAL_QUESTIONS) {
    const fields = [
      item.shortTitle,
      item.question,
      item.intuition,
      item.formalRule,
      item.keyTakeaway,
      item.contrastExample,
      item.commonMisconception,
    ];
    for (const raw of fields) {
      for (const seg of tokenizeMathText(raw)) {
        if (seg.type === 'inline' || seg.type === 'display') {
          assert.doesNotThrow(() =>
            katex.renderToString(seg.content, {
              displayMode: seg.type === 'display',
              throwOnError: true,
              strict: false,
            })
          );
        }
      }
    }
  }
});
