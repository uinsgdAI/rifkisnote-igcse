import assert from 'node:assert/strict';
import test from 'node:test';
import { PDFDocument } from 'pdf-lib';
import {
  acquireFullscreenBodyLock,
  buildAnnotatedPdfBytes,
  buildStrokePdfSvgPath,
  capturePdfZoomAnchor,
  clampStrokeSize,
  computeAnchoredScrollPosition,
  computeFitWidthZoom,
  computePageJumpScrollTop,
  computePinchZoomScale,
  computeScrollThumbMetrics,
  computeScrollTopFromTrackY,
  computeTwoFingerPanAndZoom,
  eraseBrushAlongSegment,
  eraseStrokesAlongSegment,
  evaluateTwoFingerPinchEngagement,
  hasPdfHeader,
  nextScrollRailSide,
  resolveAnnotatorContainerClasses,
  resolveDefaultAnnotatorToolAndWidth,
  resolveStrokeSizeFromPreset,
  computeStraightLineEndpoint,
  isStrokeEligibleForHoldStraighten,
  snapStrokeOnHold,
  shouldIgnoreSinglePointerForPalmLock,
  shouldStartSinglePointerBackgroundPan,
  STROKE_SIZE_BOUNDS,
  type AnnotationStroke,
} from './pdfAnnotations';

test('capturePdfZoomAnchor selects visible page and preserves normalized focal offset', () => {
  const containerRect = { left: 20, top: 100, width: 700, height: 600 };
  const pages = [
    { pageNumber: 1, left: 70, top: -1600, width: 600, height: 840 },
    { pageNumber: 2, left: 70, top: -740, width: 600, height: 840 },
    { pageNumber: 3, left: 70, top: 120, width: 600, height: 840 },
    { pageNumber: 4, left: 70, top: 980, width: 600, height: 840 },
  ];

  const anchor = capturePdfZoomAnchor({
    pages,
    containerRect,
    anchorClientX: 370,
    anchorClientY: 370, // container top 100 + 270 -> inside Page 3 at relY = (370-120)/840
  });

  assert.ok(anchor);
  assert.equal(anchor.pageNumber, 3);
  assert.ok(Math.abs(anchor.relX - 0.5) < 1e-6);
  assert.ok(Math.abs(anchor.relY - 250 / 840) < 1e-6);
  assert.equal(anchor.anchorViewportX, 350);
  assert.equal(anchor.anchorViewportY, 270);
});

test('computeAnchoredScrollPosition locks page focal line in place after zooming in or out', () => {
  const anchor = {
    pageNumber: 3,
    relX: 0.5,
    relY: 0.5,
    anchorViewportX: 350,
    anchorViewportY: 270,
  };

  // Suppose zoom increased from 1.0 to 1.5 while scrollTop stayed at 1720.
  // Pages 1 & 2 pushed Page 3 down by +860px; Page 3 grew from 840px -> 1260px.
  const next = computeAnchoredScrollPosition({
    anchor,
    newPageRect: { left: 20, top: 1180, width: 900, height: 1260 },
    newContainerRect: { left: 20, top: 100, width: 700, height: 600 },
    currentScrollLeft: 0,
    currentScrollTop: 1720,
    scrollWidth: 960,
    scrollHeight: 5300,
    clientWidth: 700,
    clientHeight: 600,
  });

  // Anchored point is currently at 1180 + 0.5 * 1260 = 1810, should be at 100 + 270 = 370 -> delta = +1440
  assert.equal(next.scrollTop, 1720 + 1440);
  // Horizontal center: 20 + 0.5 * 900 = 470, desired = 20 + 350 = 370 -> delta = +100
  assert.equal(next.scrollLeft, 100);
});

test('computeTwoFingerPanAndZoom supports 2D pan/scroll when not pinching and midpoint-pinned pinch zoom when engaged', () => {
  const panResult = computeTwoFingerPanAndZoom({
    startMidX: 300,
    startMidY: 400,
    curMidX: 240, // dragged 60px left -> scrollRight +60
    curMidY: 250, // dragged 150px up -> scrollDown +150
    startScrollLeft: 40,
    startScrollTop: 500,
    maxScrollLeft: 400,
    maxScrollTop: 3000,
    pinchEngaged: false,
    pinchStartDist: 100,
    curDist: 102,
    pinchStartZoom: 1.2,
    pinchStartMidX: 300,
    pinchStartMidY: 400,
    pinchAnchorInnerX: 280,
    pinchAnchorInnerY: 850,
  });

  assert.equal(panResult.mode, 'pan');
  assert.equal(panResult.scrollLeft, 100);
  assert.equal(panResult.scrollTop, 650);
  assert.equal(panResult.previewScale, 1);

  const pinchResult = computeTwoFingerPanAndZoom({
    startMidX: 300,
    startMidY: 400,
    curMidX: 320,
    curMidY: 410,
    startScrollLeft: 100,
    startScrollTop: 650,
    maxScrollLeft: 400,
    maxScrollTop: 3000,
    pinchEngaged: true,
    pinchStartDist: 100,
    curDist: 150,
    pinchStartZoom: 1.0,
    pinchStartMidX: 300,
    pinchStartMidY: 400,
    pinchAnchorInnerX: 280,
    pinchAnchorInnerY: 850,
  });

  assert.equal(pinchResult.mode, 'pinch');
  assert.equal(pinchResult.targetZoom, 1.5);
  assert.equal(pinchResult.previewScale, 1.5);
  // tx = (320 - 300) + (1 - 1.5) * 280 = 20 - 140 = -120
  assert.ok(Math.abs(pinchResult.previewTx - -120) < 1e-6);
  // ty = (410 - 400) + (1 - 1.5) * 850 = 10 - 425 = -415
  assert.ok(Math.abs(pinchResult.previewTy - -415) < 1e-6);
});

test('pinch zoom clamping, scroll rail math, and Galaxy Notes straight line snap remain accurate', () => {
  assert.equal(
    computePinchZoomScale({ initialZoom: 1, startDistance: 100, currentDistance: 400 }),
    2.5
  );
  assert.equal(
    computePinchZoomScale({ initialZoom: 1, startDistance: 200, currentDistance: 50 }),
    0.65
  );

  const metrics = computeScrollThumbMetrics({
    scrollTop: 500,
    scrollHeight: 2000,
    clientHeight: 500,
    trackHeight: 400,
  });
  assert.equal(metrics.canScroll, true);
  assert.equal(metrics.thumbHeight, 100);
  assert.equal(metrics.thumbTop, 100);

  const topFromTrack = computeScrollTopFromTrackY({
    pointerY: 250,
    trackTop: 100,
    trackHeight: 400,
    thumbHeight: 100,
    scrollHeight: 2000,
    clientHeight: 500,
    grabOffsetRatio: 0.5,
  });
  assert.equal(topFromTrack, 500);

  // Near-horizontal stroke snaps cleanly to 0° horizontal
  const horizSnap = computeStraightLineEndpoint(100, 200, 300, 204);
  assert.equal(horizSnap.snappedAxisLabel, 'Horizontal 0°');
  assert.equal(horizSnap.angleDeg, 0);
  assert.ok(Math.abs(horizSnap.clientY - 200) < 1e-6);

  // Near-vertical stroke snaps cleanly to 90° vertical
  const vertSnap = computeStraightLineEndpoint(100, 200, 103, 380);
  assert.equal(vertSnap.snappedAxisLabel, 'Vertical 90°');
  assert.equal(vertSnap.angleDeg, 90);
  assert.ok(Math.abs(vertSnap.clientX - 100) < 1e-6);

  // Arbitrary diagonal (e.g. ~22°) stays free-angle without snapping
  const freeDiag = computeStraightLineEndpoint(100, 200, 200, 240);
  assert.equal(freeDiag.snappedAxisLabel, null);
  assert.equal(freeDiag.clientX, 200);
  assert.equal(freeDiag.clientY, 240);

  // Hold-to-straighten accepts slightly wobbly long lines, rejects short ticks and curved/L strokes
  assert.equal(
    isStrokeEligibleForHoldStraighten(
      [
        { x: 0.1, y: 0.2 },
        { x: 0.3, y: 0.205 },
        { x: 0.5, y: 0.2 },
      ],
      { width: 595, height: 842 }
    ),
    true
  );
  assert.equal(
    isStrokeEligibleForHoldStraighten(
      [
        { x: 0.1, y: 0.2 },
        { x: 0.12, y: 0.2 },
      ],
      { width: 595, height: 842 }
    ),
    false
  );
  assert.equal(
    isStrokeEligibleForHoldStraighten(
      [
        { x: 0.1, y: 0.2 },
        { x: 0.1, y: 0.4 },
        { x: 0.3, y: 0.4 },
      ],
      { width: 595, height: 842 }
    ),
    false
  );
});

test('evaluateTwoFingerPinchEngagement resists single-finger pan stagger while engaging deliberate pinches', () => {
  // Single finger moves ahead in a parallel pan -> exceededDeadband true, engage false
  const stagger = evaluateTwoFingerPinchEngagement({
    startDist: 80,
    curDist: 140,
    movedPointerCount: 1,
    pendingDurationMs: 4,
  });
  assert.equal(stagger.exceededDeadband, true);
  assert.equal(stagger.engage, false);

  // Partner finger catches up restoring distance -> exceededDeadband false, stays panning
  const caughtUp = evaluateTwoFingerPinchEngagement({
    startDist: 80,
    curDist: 82,
    movedPointerCount: 2,
    pendingDurationMs: 6,
  });
  assert.equal(caughtUp.exceededDeadband, false);
  assert.equal(caughtUp.engage, false);

  // Both fingers spread -> engages immediately with deadband-adjusted pinchStartDist
  const spread = evaluateTwoFingerPinchEngagement({
    startDist: 80,
    curDist: 170,
    movedPointerCount: 2,
    pendingDurationMs: 8,
  });
  assert.equal(spread.engage, true);
  assert.equal(spread.pinchStartDist, 102);

  // Stationary anchor thumb + single dragging finger sustained past staggerHoldMs -> engages
  const anchoredPinch = evaluateTwoFingerPinchEngagement({
    startDist: 200,
    curDist: 140,
    movedPointerCount: 1,
    pendingDurationMs: 80,
  });
  assert.equal(anchoredPinch.engage, true);
  assert.equal(anchoredPinch.pinchStartDist, 172);
});

test('resolveDefaultAnnotatorToolAndWidth defaults MS/answers to pan(scroll) and QP/questions to pen+fine', () => {
  assert.deepEqual(resolveDefaultAnnotatorToolAndWidth('qp'), {
    tool: 'pen',
    widthPreset: 'fine',
  });
  assert.deepEqual(resolveDefaultAnnotatorToolAndWidth('questions'), {
    tool: 'pen',
    widthPreset: 'fine',
  });
  assert.deepEqual(resolveDefaultAnnotatorToolAndWidth('ms'), {
    tool: 'pan',
    widthPreset: 'fine',
  });
  assert.deepEqual(resolveDefaultAnnotatorToolAndWidth('answers'), {
    tool: 'pan',
    widthPreset: 'fine',
  });
});

test('computeFitWidthZoom fits A4 page cleanly to tablet portrait/landscape containers and clamps bounds', () => {
  // Tablet portrait ~710px container, A4 base width 595px, 48px padding -> 662 / 595 = 1.11
  assert.equal(
    computeFitWidthZoom({ containerWidth: 710, pageWidth: 595, horizontalPadding: 48 }),
    1.11
  );
  // Tablet landscape ~1200px container -> (1200 - 48) / 595 = 1.94
  assert.equal(
    computeFitWidthZoom({ containerWidth: 1200, pageWidth: 595, horizontalPadding: 48 }),
    1.94
  );
  // Clamps extremely narrow / wide containers safely
  assert.equal(computeFitWidthZoom({ containerWidth: 260, pageWidth: 595 }), 0.65);
  assert.equal(computeFitWidthZoom({ containerWidth: 2200, pageWidth: 595 }), 2.5);
  assert.equal(computeFitWidthZoom({ containerWidth: 0, pageWidth: 0 }), 1);
});

test('resolveAnnotatorContainerClasses switches cleanly between inline, parent split fullscreen, and annotator fullscreen', () => {
  const inlineLayout = resolveAnnotatorContainerClasses({
    isAnnotatorFullscreen: false,
    isParentFullscreen: false,
    defaultHeightClass: 'h-[620px]',
  });
  assert.equal(inlineLayout.isImmersive, false);
  assert.equal(inlineLayout.scrollContainerClass, 'h-[620px]');

  const splitFsLayout = resolveAnnotatorContainerClasses({
    isAnnotatorFullscreen: false,
    isParentFullscreen: true,
  });
  assert.equal(splitFsLayout.isImmersive, true);
  assert.equal(splitFsLayout.scrollContainerClass, 'flex-1 min-h-0');
  assert.ok(splitFsLayout.rootClass.includes('flex-1'));

  const soloFsLayout = resolveAnnotatorContainerClasses({
    isAnnotatorFullscreen: true,
    isParentFullscreen: true,
  });
  assert.equal(soloFsLayout.isImmersive, true);
  assert.ok(soloFsLayout.rootClass.includes('fixed inset-0'));
  assert.ok(soloFsLayout.rootClass.includes('z-[70]'));
  assert.ok(soloFsLayout.rootClass.includes('h-[100dvh]'));
  assert.equal(soloFsLayout.scrollContainerClass, 'flex-1 min-h-0');

  // Safe no-op in Node SSR environment
  const release = acquireFullscreenBodyLock();
  release();
  release();
});

test('eraseStrokesAlongSegment erases strokes crossed by fast slide gestures without requiring endpoint proximity', () => {
  const strokes = [
    {
      id: 'vertical-stroke',
      tool: 'pen' as const,
      color: '#1d4ed8',
      size: 2,
      points: [
        { x: 0.5, y: 0.2 },
        { x: 0.5, y: 0.8 },
      ],
    },
    {
      id: 'untouched-stroke',
      tool: 'pen' as const,
      color: '#0f172a',
      size: 2,
      points: [
        { x: 0.1, y: 0.1 },
        { x: 0.2, y: 0.15 },
      ],
    },
    {
      id: 'thick-highlighter',
      tool: 'highlighter' as const,
      color: '#facc15',
      size: 26,
      points: [
        { x: 0.3, y: 0.9 },
        { x: 0.7, y: 0.9 },
      ],
    },
  ];

  // Fast swipe jumps across x=0.5 from x=0.2 to x=0.8 (neither endpoint is within 0.024 of x=0.5)
  const fastSwipe = eraseStrokesAlongSegment(
    strokes,
    { x: 0.2, y: 0.45 },
    { x: 0.8, y: 0.55 },
    0.024
  );
  assert.equal(fastSwipe.removedAny, true);
  assert.deepEqual(
    fastSwipe.remaining.map((s) => s.id),
    ['untouched-stroke', 'thick-highlighter']
  );

  // Sliding along edge of bold highlighter also erases it cleanly
  const hlSwipe = eraseStrokesAlongSegment(
    fastSwipe.remaining,
    { x: 0.45, y: 0.865 },
    { x: 0.55, y: 0.865 },
    0.024
  );
  assert.equal(hlSwipe.removedAny, true);
  assert.deepEqual(
    hlSwipe.remaining.map((s) => s.id),
    ['untouched-stroke']
  );
});

test('shouldStartSinglePointerBackgroundPan allows 1-finger scroll outside paper while requiring 2 fingers inside paper during draw/erase', () => {
  // Outside paper (background / margin / inter-page gap): 1 finger scrolls even when Pen/Eraser is active
  for (const activeTool of ['pen', 'highlighter', 'eraser', 'pan'] as const) {
    assert.equal(
      shouldStartSinglePointerBackgroundPan({
        activeTool,
        hasDocument: true,
        isInteractiveControl: false,
        isInsidePaperPage: false,
        activeTouchCount: 1,
        isMultiTouchActive: false,
        pointerType: 'touch',
        button: 0,
      }),
      true
    );
  }

  // Inside paper: 1 finger draws/erases (does NOT pan) unless Scroll ('pan') tool is active
  for (const activeTool of ['pen', 'highlighter', 'eraser'] as const) {
    assert.equal(
      shouldStartSinglePointerBackgroundPan({
        activeTool,
        hasDocument: true,
        isInteractiveControl: false,
        isInsidePaperPage: true,
        activeTouchCount: 1,
        isMultiTouchActive: false,
        pointerType: 'touch',
        button: 0,
      }),
      false
    );
  }
  assert.equal(
    shouldStartSinglePointerBackgroundPan({
      activeTool: 'pan',
      hasDocument: true,
      isInteractiveControl: false,
      isInsidePaperPage: true,
      activeTouchCount: 1,
      isMultiTouchActive: false,
      pointerType: 'touch',
      button: 0,
    }),
    true
  );

  // When 2nd finger is down, single-pointer pan yields immediately to two-finger pan/pinch
  assert.equal(
    shouldStartSinglePointerBackgroundPan({
      activeTool: 'pen',
      hasDocument: true,
      isInteractiveControl: false,
      isInsidePaperPage: false,
      activeTouchCount: 2,
      isMultiTouchActive: true,
      pointerType: 'touch',
      button: 0,
    }),
    false
  );
});

test('clampStrokeSize and resolveStrokeSizeFromPreset enforce manual slider bounds for pen and highlighter', () => {
  assert.equal(clampStrokeSize('pen', 0.2), STROKE_SIZE_BOUNDS.pen.min);
  assert.equal(clampStrokeSize('pen', 25), STROKE_SIZE_BOUNDS.pen.max);
  assert.equal(clampStrokeSize('pen', 4.3), 4.5);
  assert.equal(clampStrokeSize('pen', Number.NaN), STROKE_SIZE_BOUNDS.pen.defaultSize);

  assert.equal(clampStrokeSize('highlighter', 2), STROKE_SIZE_BOUNDS.highlighter.min);
  assert.equal(clampStrokeSize('highlighter', 50), STROKE_SIZE_BOUNDS.highlighter.max);
  assert.equal(clampStrokeSize('highlighter', 16.6), 17);

  assert.equal(clampStrokeSize('eraser', 1), STROKE_SIZE_BOUNDS.eraser.min);
  assert.equal(clampStrokeSize('eraser', 80), STROKE_SIZE_BOUNDS.eraser.max);
  assert.equal(clampStrokeSize('eraser', 15), 16);
  assert.equal(clampStrokeSize('eraser', Number.NaN), STROKE_SIZE_BOUNDS.eraser.defaultSize);

  assert.equal(resolveStrokeSizeFromPreset('pen', 'fine'), 2);
  assert.equal(resolveStrokeSizeFromPreset('pen', 'med'), 3.5);
  assert.equal(resolveStrokeSizeFromPreset('pen', 'bold'), 6);
  assert.equal(resolveStrokeSizeFromPreset('highlighter', 'fine'), 12);
  assert.equal(resolveStrokeSizeFromPreset('highlighter', 'med'), 18);
  assert.equal(resolveStrokeSizeFromPreset('highlighter', 'bold'), 26);
  assert.equal(resolveStrokeSizeFromPreset('eraser', 'fine'), 10);
  assert.equal(resolveStrokeSizeFromPreset('eraser', 'med'), 16);
  assert.equal(resolveStrokeSizeFromPreset('eraser', 'bold'), 28);
});

test('S Pen Mode restricts Pen/Highlight/Eraser to S Pen & mouse while allowing finger touch to scroll smoothly', () => {
  assert.equal(
    shouldIgnoreSinglePointerForPalmLock({
      palmLockActive: true,
      activeTool: 'pen',
      pointerType: 'touch',
    }),
    true
  );
  assert.equal(
    shouldIgnoreSinglePointerForPalmLock({
      palmLockActive: true,
      activeTool: 'highlighter',
      pointerType: 'touch',
    }),
    true
  );
  assert.equal(
    shouldIgnoreSinglePointerForPalmLock({
      palmLockActive: true,
      activeTool: 'eraser',
      pointerType: 'touch',
    }),
    true
  );
  assert.equal(
    shouldIgnoreSinglePointerForPalmLock({
      palmLockActive: true,
      activeTool: 'pen',
      pointerType: 'pen',
    }),
    false
  );
  assert.equal(
    shouldIgnoreSinglePointerForPalmLock({
      palmLockActive: true,
      activeTool: 'pen',
      pointerType: 'mouse',
    }),
    false
  );
  assert.equal(
    shouldIgnoreSinglePointerForPalmLock({
      palmLockActive: true,
      activeTool: 'pan',
      pointerType: 'touch',
    }),
    false
  );

  // In S Pen Mode, finger touch inside paper OR on margin triggers single-finger scroll
  assert.equal(
    shouldStartSinglePointerBackgroundPan({
      activeTool: 'pen',
      hasDocument: true,
      isInteractiveControl: false,
      isInsidePaperPage: true,
      activeTouchCount: 1,
      isMultiTouchActive: false,
      pointerType: 'touch',
      button: 0,
      palmLockActive: true,
      isStylusActiveRecently: false,
    }),
    true
  );
  assert.equal(
    shouldStartSinglePointerBackgroundPan({
      activeTool: 'eraser',
      hasDocument: true,
      isInteractiveControl: false,
      isInsidePaperPage: false,
      activeTouchCount: 1,
      isMultiTouchActive: false,
      pointerType: 'touch',
      button: 0,
      palmLockActive: true,
      isStylusActiveRecently: false,
    }),
    true
  );

  // While S Pen is actively touching or hovering, resting palm touch must NOT trigger accidental scroll
  assert.equal(
    shouldStartSinglePointerBackgroundPan({
      activeTool: 'pen',
      hasDocument: true,
      isInteractiveControl: false,
      isInsidePaperPage: true,
      activeTouchCount: 1,
      isMultiTouchActive: false,
      pointerType: 'touch',
      button: 0,
      palmLockActive: true,
      isStylusActiveRecently: true,
    }),
    false
  );

  // S Pen itself never pans when Pen/Eraser is active
  assert.equal(
    shouldStartSinglePointerBackgroundPan({
      activeTool: 'pen',
      hasDocument: true,
      isInteractiveControl: false,
      isInsidePaperPage: false,
      activeTouchCount: 0,
      isMultiTouchActive: false,
      pointerType: 'pen',
      button: 0,
      palmLockActive: true,
    }),
    false
  );
});

test('nextScrollRailSide cycles left -> right -> off and computePageJumpScrollTop resolves clean page positions', () => {
  assert.equal(nextScrollRailSide('left'), 'right');
  assert.equal(nextScrollRailSide('right'), 'off');
  assert.equal(nextScrollRailSide('off'), 'left');

  assert.equal(
    computePageJumpScrollTop({
      targetPage: 1,
      numPages: 10,
      pageTopOffsets: [20, 900, 1780],
      scrollHeight: 9000,
      clientHeight: 700,
    }),
    0
  );
  assert.equal(
    computePageJumpScrollTop({
      targetPage: 3,
      numPages: 10,
      pageTopOffsets: [20, 900, 1780],
      scrollHeight: 9000,
      clientHeight: 700,
      topPaddingPx: 12,
    }),
    1768
  );
  assert.equal(
    computePageJumpScrollTop({
      targetPage: 12,
      numPages: 5,
      scrollHeight: 4000,
      clientHeight: 700,
    }),
    3200
  );
});

test('eraseBrushAlongSegment splits crossed long strokes around the brush capsule without deleting unrelated parts', () => {
  const pageDims = { width: 595, height: 842 };
  const longHorizontal = {
    id: 'h1',
    tool: 'pen' as const,
    color: '#1d4ed8',
    size: 2,
    points: [
      { x: 0.1, y: 0.5 },
      { x: 0.9, y: 0.5 },
    ],
  };
  // Parallel line ~16px below (y = 0.5 + 16/842 ≈ 0.519)
  const parallelNearby = {
    id: 'h2',
    tool: 'pen' as const,
    color: '#0f172a',
    size: 2,
    points: [
      { x: 0.1, y: 0.5 + 16 / 842 },
      { x: 0.9, y: 0.5 + 16 / 842 },
    ],
  };

  // Small 10px brush swipes vertically through x=0.5 near h1 only (y=0.45 -> y=0.502)
  const smallCut = eraseBrushAlongSegment(
    [longHorizontal, parallelNearby],
    { x: 0.5, y: 0.45 },
    { x: 0.5, y: 0.502 },
    10,
    pageDims
  );

  assert.equal(smallCut.removedAny, true);
  // h1 was split into 2 pieces, h2 remained completely untouched -> 3 total strokes
  assert.equal(smallCut.remaining.length, 3);
  const h1Parts = smallCut.remaining.filter((s) => s.id.startsWith('h1'));
  assert.equal(h1Parts.length, 2);
  assert.notEqual(h1Parts[0].id, h1Parts[1].id);
  // Left segment ends left of x=0.5, right segment begins right of x=0.5
  assert.ok(h1Parts[0].points[h1Parts[0].points.length - 1].x < 0.5);
  assert.ok(h1Parts[1].points[0].x > 0.5);
  // Nearby parallel stroke h2 survived intact
  const h2After = smallCut.remaining.find((s) => s.id === 'h2');
  assert.ok(h2After);
  assert.equal(h2After.points[0].x, 0.1);
  assert.equal(h2After.points[1].x, 0.9);

  // Larger 44px brush at same line cuts both h1 and h2 cleanly
  const wideCut = eraseBrushAlongSegment(
    [longHorizontal, parallelNearby],
    { x: 0.5, y: 0.48 },
    { x: 0.5, y: 0.502 },
    44,
    pageDims
  );
  assert.equal(wideCut.removedAny, true);
  assert.equal(wideCut.remaining.length, 4); // both strokes split in two
});

test('eraseBrushAlongSegment handles dots, multi-split unique IDs, and continuous multi-stroke slides', () => {
  const pageDims = { width: 595, height: 842 };
  const strokes = [
    {
      id: 'dot-hit',
      tool: 'pen' as const,
      color: '#dc2626',
      size: 2,
      points: [{ x: 0.2, y: 0.3 }],
    },
    {
      id: 'dot-miss',
      tool: 'pen' as const,
      color: '#dc2626',
      size: 2,
      points: [{ x: 0.2 + 20 / 595, y: 0.3 }],
    },
    {
      id: 'diag',
      tool: 'pen' as const,
      color: '#1d4ed8',
      size: 3,
      points: [
        { x: 0.1, y: 0.2 },
        { x: 0.5, y: 0.2 },
        { x: 0.9, y: 0.2 },
      ],
    },
  ];

  // Slide horizontally along y=0.3 around dot-hit with 14px brush
  const res1 = eraseBrushAlongSegment(
    strokes,
    { x: 0.15, y: 0.3 },
    { x: 0.21, y: 0.3 },
    14,
    pageDims
  );
  assert.equal(res1.removedAny, true);
  assert.equal(res1.remaining.some((s) => s.id === 'dot-hit'), false);
  assert.equal(res1.remaining.some((s) => s.id === 'dot-miss'), true);

  // Cut diag once at x=0.3 and then cut the right piece again at x=0.7 -> 3 pieces with unique IDs
  const cut1 = eraseBrushAlongSegment(
    res1.remaining,
    { x: 0.3, y: 0.18 },
    { x: 0.3, y: 0.22 },
    12,
    pageDims
  );
  const cut2 = eraseBrushAlongSegment(
    cut1.remaining,
    { x: 0.7, y: 0.18 },
    { x: 0.7, y: 0.22 },
    12,
    pageDims
  );
  const diagIds = cut2.remaining.filter((s) => s.id.startsWith('diag')).map((s) => s.id);
  assert.equal(diagIds.length, 3);
  assert.equal(new Set(diagIds).size, 3);
});

test('eraseBrushAlongSegment cleanly erases all remaining pieces of a dense curved stroke after partial deletion', () => {
  const pageDims = { width: 595, height: 842 };
  const curvePoints = Array.from({ length: 65 }, (_, i) => {
    const t = i / 64;
    return {
      x: 0.15 + 0.7 * t,
      y: 0.45 + 0.06 * Math.sin(t * Math.PI * 2),
    };
  });
  let strokes: AnnotationStroke[] = [
    {
      id: 'curve-1',
      tool: 'pen',
      color: '#1d4ed8',
      size: 2.5,
      points: curvePoints,
    },
  ];

  // 1) Erase middle section -> splits stroke into left and right pieces
  const firstErase = eraseBrushAlongSegment(
    strokes,
    { x: 0.5, y: 0.36 },
    { x: 0.5, y: 0.54 },
    16,
    pageDims
  );
  assert.equal(firstErase.removedAny, true);
  assert.equal(firstErase.remaining.length, 2);
  strokes = firstErase.remaining;

  // 2) Sweep across left remainder and right remainder consecutively -> 0 strokes remain
  let prev = curvePoints[0];
  for (let i = 1; i <= 50; i++) {
    const t = i / 50;
    const next = {
      x: 0.15 + 0.7 * t,
      y: 0.45 + 0.06 * Math.sin(t * Math.PI * 2),
    };
    const res = eraseBrushAlongSegment(strokes, prev, next, 16, pageDims);
    strokes = res.remaining;
    prev = next;
  }
  assert.equal(strokes.length, 0);
});

test('snapStrokeOnHold classifies and smooths closed circles, elongated ovals, open curves, and straight lines', () => {
  const pageDims = { width: 800, height: 600 };
  const toNorm = (px: { x: number; y: number }) => ({
    x: px.x / pageDims.width,
    y: px.y / pageDims.height,
  });

  // 1) Noisy closed hand-drawn circle -> snaps cleanly to 'circle' with uniform radius & 58 seam-closed points
  const circlePts = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 47) * Math.PI * 1.96;
    const wobble = 60 + 3.2 * Math.sin(a * 7);
    return toNorm({ x: 300 + wobble * Math.cos(a), y: 240 + wobble * Math.sin(a) });
  });
  const circleSnap = snapStrokeOnHold({
    points: circlePts,
    pageDims,
    startClient: { x: 360, y: 240 },
    endClient: { x: circlePts[circlePts.length - 1].x * pageDims.width, y: circlePts[circlePts.length - 1].y * pageDims.height },
    toNormalizedPoint: toNorm,
  });
  assert.ok(circleSnap);
  assert.equal(circleSnap.kind, 'circle');
  assert.equal(circleSnap.points.length, 58);
  const circleRadii = circleSnap.points.map((p) =>
    Math.hypot(p.x * pageDims.width - 300, p.y * pageDims.height - 240)
  );
  const minR = Math.min(...circleRadii);
  const maxR = Math.max(...circleRadii);
  assert.ok(maxR - minR < 6, `Expected near-uniform circle radius, got spread ${maxR - minR}`);

  // 2) Tilted/elongated hand-drawn oval -> snaps to 'oval' with distinct semi-axes
  const ovalPts = Array.from({ length: 48 }, (_, i) => {
    const a = (i / 47) * Math.PI * 1.95;
    const wobX = 110 + 4 * Math.cos(a * 5);
    const wobY = 48 + 3 * Math.sin(a * 4);
    return toNorm({ x: 400 + wobX * Math.cos(a), y: 300 + wobY * Math.sin(a) });
  });
  const ovalSnap = snapStrokeOnHold({
    points: ovalPts,
    pageDims,
    startClient: { x: 510, y: 300 },
    endClient: { x: ovalPts[ovalPts.length - 1].x * pageDims.width, y: ovalPts[ovalPts.length - 1].y * pageDims.height },
    toNormalizedPoint: toNorm,
  });
  assert.ok(ovalSnap);
  assert.equal(ovalSnap.kind, 'oval');
  assert.equal(ovalSnap.points.length, 58);
  const xs = ovalSnap.points.map((p) => p.x * pageDims.width);
  const ys = ovalSnap.points.map((p) => p.y * pageDims.height);
  const spanX = Math.max(...xs) - Math.min(...xs);
  const spanY = Math.max(...ys) - Math.min(...ys);
  assert.ok(spanX > spanY * 1.7, `Expected elongated oval width > 1.7 * height (${spanX} vs ${spanY})`);

  // 3) Wobbly open parabolic/S-curve stroke -> snaps to smooth 'curve' preserving start and end
  const curvePts = Array.from({ length: 40 }, (_, i) => {
    const t = i / 39;
    const xPx = 120 + 360 * t;
    const yPx = 380 - 150 * Math.sin(t * Math.PI) + 4.5 * Math.sin(i * 1.9);
    return toNorm({ x: xPx, y: yPx });
  });
  const curveSnap = snapStrokeOnHold({
    points: curvePts,
    pageDims,
    startClient: { x: 120, y: 380 },
    endClient: { x: 480, y: 380 },
    toNormalizedPoint: toNorm,
  });
  assert.ok(curveSnap);
  assert.equal(curveSnap.kind, 'curve');
  assert.ok(curveSnap.points.length >= 12);
  assert.ok(Math.abs(curveSnap.points[0].x * pageDims.width - 120) < 1e-6);
  assert.ok(Math.abs(curveSnap.points[curveSnap.points.length - 1].x * pageDims.width - 480) < 1e-6);

  // 4) Nearly straight stroke -> snaps to 'line' with cardinal 0° axis label
  const linePts = [
    toNorm({ x: 100, y: 200 }),
    toNorm({ x: 220, y: 202 }),
    toNorm({ x: 340, y: 203 }),
  ];
  const lineSnap = snapStrokeOnHold({
    points: linePts,
    pageDims,
    startClient: { x: 100, y: 200 },
    endClient: { x: 340, y: 203 },
    toNormalizedPoint: toNorm,
  });
  assert.ok(lineSnap);
  assert.equal(lineSnap.kind, 'line');
  assert.equal(lineSnap.snappedAxisLabel, 'Horizontal 0°');
  assert.equal(lineSnap.points.length, 2);
});

test('snapStrokeOnHold smooths rough jagged curves without collapsing arch height and keeps gentle bows as curves', () => {
  const pageDims = { width: 800, height: 600 };
  const toNorm = (px: { x: number; y: number }) => ({
    x: px.x / pageDims.width,
    y: px.y / pageDims.height,
  });

  const totalTurningAngle = (pts: Array<{ x: number; y: number }>) => {
    let sum = 0;
    for (let i = 1; i < pts.length - 1; i++) {
      const ax = pts[i].x - pts[i - 1].x;
      const ay = pts[i].y - pts[i - 1].y;
      const bx = pts[i + 1].x - pts[i].x;
      const by = pts[i + 1].y - pts[i].y;
      const la = Math.hypot(ax, ay);
      const lb = Math.hypot(bx, by);
      if (la > 1e-4 && lb > 1e-4) {
        const dot = Math.max(-1, Math.min(1, (ax * bx + ay * by) / (la * lb)));
        sum += Math.acos(dot);
      }
    }
    return sum;
  };

  // 1) Very rough/jagged parabolic arch (+-15px zig-zag wobble along a 120px tall arch)
  const roughArchPx = Array.from({ length: 56 }, (_, i) => {
    const t = i / 55;
    const wobble = i === 0 || i === 55 ? 0 : (i % 2 === 0 ? 15 : -15);
    return {
      x: 140 + t * 320,
      y: 360 - 120 * Math.sin(t * Math.PI) + wobble,
    };
  });
  const archSnap = snapStrokeOnHold({
    points: roughArchPx.map(toNorm),
    pageDims,
    startClient: roughArchPx[0],
    endClient: roughArchPx[roughArchPx.length - 1],
    toNormalizedPoint: toNorm,
  });
  assert.ok(archSnap);
  assert.equal(archSnap.kind, 'curve');
  const smoothArchPx = archSnap.points.map((p) => ({
    x: p.x * pageDims.width,
    y: p.y * pageDims.height,
  }));
  const rawTurn = totalTurningAngle(roughArchPx);
  const smoothTurn = totalTurningAngle(smoothArchPx);
  // Rough zig-zags should be dramatically smoothed out (>70% reduction in total turning angle)
  assert.ok(
    smoothTurn < rawTurn * 0.3,
    `Expected >70% turning-noise reduction (raw=${rawTurn.toFixed(2)}, smooth=${smoothTurn.toFixed(2)})`
  );
  // Arch height must be preserved (peak y near 240, i.e., rise >= 100px above 360)
  const peakRise = 360 - Math.min(...smoothArchPx.map((p) => p.y));
  assert.ok(peakRise >= 100, `Expected arch height preserved (>=100px), got ${peakRise.toFixed(1)}px`);

  // 2) Gentle 22px bow over 280px must classify as 'curve', not 'line'
  const gentleBowPx = Array.from({ length: 28 }, (_, i) => {
    const t = i / 27;
    return {
      x: 160 + t * 280,
      y: 300 - 22 * Math.sin(t * Math.PI),
    };
  });
  const gentleSnap = snapStrokeOnHold({
    points: gentleBowPx.map(toNorm),
    pageDims,
    startClient: gentleBowPx[0],
    endClient: gentleBowPx[gentleBowPx.length - 1],
    toNormalizedPoint: toNorm,
  });
  assert.ok(gentleSnap);
  assert.equal(gentleSnap.kind, 'curve');
});

test('snapStrokeOnHold fits ripple-free single Quadratic & Cubic Bezier curves and buildAnnotatedPdfBytes exports valid full PDF', async () => {
  const pageDims = { width: 800, height: 600 };
  const toNorm = (px: { x: number; y: number }) => ({
    x: px.x / pageDims.width,
    y: px.y / pageDims.height,
  });

  // 1) Rough arch with both high-freq and medium-freq hand wobble -> pure Quadratic Bezier (monotonic curvature sign!)
  const wobblyArch = Array.from({ length: 50 }, (_, i) => {
    const t = i / 49;
    const medWobble = i === 0 || i === 49 ? 0 : 7 * Math.sin(t * Math.PI * 5);
    const fineWobble = i === 0 || i === 49 ? 0 : (i % 2 === 0 ? 6 : -6);
    return {
      x: 100 + t * 340,
      y: 350 - 110 * Math.sin(t * Math.PI) + medWobble + fineWobble,
    };
  });
  const quadFit = snapStrokeOnHold({
    points: wobblyArch.map(toNorm),
    pageDims,
    startClient: wobblyArch[0],
    endClient: wobblyArch[wobblyArch.length - 1],
    toNormalizedPoint: toNorm,
  });
  assert.ok(quadFit);
  assert.equal(quadFit.kind, 'curve');
  assert.equal(quadFit.points.length, 45);
  // Verify zero curvature reversals (cross-product of consecutive deltas stays consistently signed)
  const quadPx = quadFit.points.map((p) => ({ x: p.x * pageDims.width, y: p.y * pageDims.height }));
  for (let i = 1; i < quadPx.length - 1; i++) {
    const cross =
      (quadPx[i].x - quadPx[i - 1].x) * (quadPx[i + 1].y - quadPx[i].y) -
      (quadPx[i].y - quadPx[i - 1].y) * (quadPx[i + 1].x - quadPx[i].x);
    assert.ok(cross >= -1e-4, `Expected ripple-free single-arch curvature at i=${i}, got cross=${cross}`);
  }

  // 2) Rough S-curve -> pure Cubic Bezier (49 points, smooth crest and trough)
  const wobblyS = Array.from({ length: 52 }, (_, i) => {
    const t = i / 51;
    const wobble = i === 0 || i === 51 ? 0 : 6 * Math.sin(t * Math.PI * 7);
    return {
      x: 120 + t * 300,
      y: 260 - 70 * Math.sin(t * Math.PI * 2) + wobble,
    };
  });
  const cubicFit = snapStrokeOnHold({
    points: wobblyS.map(toNorm),
    pageDims,
    startClient: wobblyS[0],
    endClient: wobblyS[wobblyS.length - 1],
    toNormalizedPoint: toNorm,
  });
  assert.ok(cubicFit);
  assert.equal(cubicFit.kind, 'curve');
  assert.equal(cubicFit.points.length, 49);

  // 3) Full PDF annotation export via pdf-lib
  const baseDoc = await PDFDocument.create();
  baseDoc.addPage([595, 842]);
  baseDoc.addPage([595, 842]);
  const originalBytes = await baseDoc.save();

  const svgPath = buildStrokePdfSvgPath(
    {
      id: 'c1',
      tool: 'pen',
      color: '#1d4ed8',
      size: 2.5,
      points: quadFit.points,
    },
    (pt) => [pt.x * 595, (1 - pt.y) * 842]
  );
  assert.ok(svgPath && svgPath.startsWith('M ') && svgPath.includes(' Q ') && svgPath.includes(' L '));

  const outBytes = await buildAnnotatedPdfBytes({
    originalPdfBytes: originalBytes,
    annotations: {
      1: [
        { id: 'c1', tool: 'pen', color: '#1d4ed8', size: 2.5, points: quadFit.points },
        { id: 'dot', tool: 'pen', color: '#dc2626', size: 3, points: [{ x: 0.5, y: 0.5 }] },
      ],
      2: [
        { id: 'hl', tool: 'highlighter', color: '#facc15', size: 16, points: cubicFit.points },
      ],
    },
  });

  assert.equal(hasPdfHeader(outBytes), true);
  assert.ok(outBytes.byteLength > originalBytes.byteLength);
  const reloaded = await PDFDocument.load(outBytes);
  assert.equal(reloaded.getPageCount(), 2);
});

test('snapStrokeOnHold snaps angular & math shapes (rectangle, square, triangle, diamond, square root, arrow, polyline) with crisp corners', () => {
  const pageDims = { width: 800, height: 600 };
  const toNorm = (px: { x: number; y: number }) => ({
    x: px.x / pageDims.width,
    y: px.y / pageDims.height,
  });
  const sampleEdge = (a: { x: number; y: number }, b: { x: number; y: number }, steps = 12, jitterAmp = 1.8) =>
    Array.from({ length: steps }, (_, i) => {
      const t = i / steps;
      const wob = i === 0 ? 0 : jitterAmp * Math.sin(i * 1.7);
      return {
        x: a.x + (b.x - a.x) * t + wob,
        y: a.y + (b.y - a.y) * t - wob * 0.7,
      };
    });

  // 1) Noisy hand-drawn Rectangle (not misclassified as Oval!)
  const rectRaw = [
    ...sampleEdge({ x: 120, y: 140 }, { x: 340, y: 143 }),
    ...sampleEdge({ x: 340, y: 143 }, { x: 337, y: 260 }),
    ...sampleEdge({ x: 337, y: 260 }, { x: 118, y: 258 }),
    ...sampleEdge({ x: 118, y: 258 }, { x: 122, y: 146 }),
  ];
  const rectSnap = snapStrokeOnHold({
    points: rectRaw.map(toNorm),
    pageDims,
    startClient: rectRaw[0],
    endClient: rectRaw[rectRaw.length - 1],
    toNormalizedPoint: toNorm,
  });
  assert.ok(rectSnap);
  assert.equal(rectSnap.kind, 'rectangle');
  assert.equal(rectSnap.label, 'Rectangle');
  // Verify duplicated corner vertices are present so quadratic midpoint keeps 0-radius crisp corners
  const rectPx = rectSnap.points.map((p) => ({ x: p.x * pageDims.width, y: p.y * pageDims.height }));
  let dupCorners = 0;
  for (let i = 1; i < rectPx.length; i++) {
    if (Math.hypot(rectPx[i].x - rectPx[i - 1].x, rectPx[i].y - rectPx[i - 1].y) < 1e-4) {
      dupCorners++;
    }
  }
  assert.equal(dupCorners, 3, 'Expected 3 doubled interior corners on 4-edge closed rectangle');

  // 2) Noisy hand-drawn Square (must NOT turn into Circle!)
  const sqRaw = [
    ...sampleEdge({ x: 400, y: 150 }, { x: 520, y: 152 }),
    ...sampleEdge({ x: 520, y: 152 }, { x: 518, y: 270 }),
    ...sampleEdge({ x: 518, y: 270 }, { x: 398, y: 269 }),
    ...sampleEdge({ x: 398, y: 269 }, { x: 401, y: 155 }),
  ];
  const sqSnap = snapStrokeOnHold({
    points: sqRaw.map(toNorm),
    pageDims,
    startClient: sqRaw[0],
    endClient: sqRaw[sqRaw.length - 1],
    toNormalizedPoint: toNorm,
  });
  assert.ok(sqSnap);
  assert.equal(sqSnap.kind, 'rectangle');
  assert.equal(sqSnap.label, 'Square');

  // 3) Noisy hand-drawn Triangle
  const triRaw = [
    ...sampleEdge({ x: 240, y: 120 }, { x: 340, y: 280 }),
    ...sampleEdge({ x: 340, y: 280 }, { x: 140, y: 277 }),
    ...sampleEdge({ x: 140, y: 277 }, { x: 238, y: 125 }),
  ];
  const triSnap = snapStrokeOnHold({
    points: triRaw.map(toNorm),
    pageDims,
    startClient: triRaw[0],
    endClient: triRaw[triRaw.length - 1],
    toNormalizedPoint: toNorm,
  });
  assert.ok(triSnap);
  assert.equal(triSnap.kind, 'triangle');
  assert.equal(triSnap.label, 'Triangle');

  // 4) Diamond / Rhombus
  const diaRaw = [
    ...sampleEdge({ x: 300, y: 120 }, { x: 390, y: 200 }),
    ...sampleEdge({ x: 390, y: 200 }, { x: 300, y: 280 }),
    ...sampleEdge({ x: 300, y: 280 }, { x: 210, y: 200 }),
    ...sampleEdge({ x: 210, y: 200 }, { x: 298, y: 124 }),
  ];
  const diaSnap = snapStrokeOnHold({
    points: diaRaw.map(toNorm),
    pageDims,
    startClient: diaRaw[0],
    endClient: diaRaw[diaRaw.length - 1],
    toNormalizedPoint: toNorm,
  });
  assert.ok(diaSnap);
  assert.equal(diaSnap.kind, 'diamond');
  assert.equal(diaSnap.label, 'Diamond');

  // 5) Square root √ symbol (tick down-right -> steep up-right -> horizontal top bar)
  const rootRaw = [
    ...sampleEdge({ x: 160, y: 220 }, { x: 190, y: 270 }, 8, 1.2),
    ...sampleEdge({ x: 190, y: 270 }, { x: 225, y: 150 }, 12, 1.4),
    ...sampleEdge({ x: 225, y: 150 }, { x: 360, y: 154 }, 14, 1.5),
    { x: 360, y: 154 },
  ];
  const rootSnap = snapStrokeOnHold({
    points: rootRaw.map(toNorm),
    pageDims,
    startClient: rootRaw[0],
    endClient: rootRaw[rootRaw.length - 1],
    toNormalizedPoint: toNorm,
  });
  assert.ok(rootSnap);
  assert.equal(rootSnap.kind, 'root');
  assert.equal(rootSnap.label, 'Square root √');
  const rootPx = rootSnap.points.map((p) => ({ x: p.x * pageDims.width, y: p.y * pageDims.height }));
  // Verify top vinculum bar ends level horizontally
  assert.ok(
    Math.abs(rootPx[rootPx.length - 1].y - rootPx[rootPx.length - 3].y) < 1e-3,
    'Expected top vinculum bar of √ to snap cleanly horizontal'
  );

  // 6) Arrow (straight shaft + V arrowhead)
  const arrowRaw = [
    ...sampleEdge({ x: 140, y: 300 }, { x: 340, y: 302 }, 16, 1.4),
    ...sampleEdge({ x: 340, y: 302 }, { x: 318, y: 282 }, 6, 0.8),
    ...sampleEdge({ x: 318, y: 282 }, { x: 340, y: 302 }, 6, 0.8),
    ...sampleEdge({ x: 340, y: 302 }, { x: 318, y: 320 }, 6, 0.8),
    { x: 318, y: 320 },
  ];
  const arrowSnap = snapStrokeOnHold({
    points: arrowRaw.map(toNorm),
    pageDims,
    startClient: arrowRaw[0],
    endClient: arrowRaw[arrowRaw.length - 1],
    toNormalizedPoint: toNorm,
  });
  assert.ok(arrowSnap);
  assert.equal(arrowSnap.kind, 'arrow');
  assert.equal(arrowSnap.snappedAxisLabel, 'Horizontal 0°');

  // 7) Right-angle L-corner / coordinate axes
  const lRaw = [
    ...sampleEdge({ x: 160, y: 140 }, { x: 163, y: 310 }, 14, 1.2),
    ...sampleEdge({ x: 163, y: 310 }, { x: 340, y: 307 }, 14, 1.2),
    { x: 340, y: 307 },
  ];
  const lSnap = snapStrokeOnHold({
    points: lRaw.map(toNorm),
    pageDims,
    startClient: lRaw[0],
    endClient: lRaw[lRaw.length - 1],
    toNormalizedPoint: toNorm,
  });
  assert.ok(lSnap);
  assert.equal(lSnap.kind, 'polyline');
  assert.equal(lSnap.label, 'Right-angle L');
  const lPx = lSnap.points.map((p) => ({ x: p.x * pageDims.width, y: p.y * pageDims.height }));
  assert.ok(Math.abs(lPx[0].x - lPx[Math.floor(lPx.length / 2)].x) < 1e-3, 'Expected vertical leg orthogonal');
  assert.ok(Math.abs(lPx[lPx.length - 1].y - lPx[Math.floor(lPx.length / 2)].y) < 1e-3, 'Expected horizontal leg orthogonal');
});




