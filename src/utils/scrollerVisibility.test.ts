import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canUseScrollerHover,
  shouldAutoHideScroller,
  shouldRevealScrollerOnScroll,
  UNIVERSAL_SCROLLER_AUTO_HIDE_MS,
} from './scrollerVisibility';

test('canUseScrollerHover only allows real fine-pointer mice and rejects touch/pen/coarse tablets', () => {
  assert.equal(canUseScrollerHover('mouse', true), true);
  assert.equal(canUseScrollerHover('mouse', false), false);
  assert.equal(canUseScrollerHover('touch', true), false);
  assert.equal(canUseScrollerHover('pen', true), false);
  assert.equal(canUseScrollerHover('touch', false), false);
});

test('shouldAutoHideScroller hides by default and never gets stuck from stale hover refs', () => {
  assert.equal(UNIVERSAL_SCROLLER_AUTO_HIDE_MS <= 1000, true);

  // Actively dragging keeps scroller open
  assert.equal(
    shouldAutoHideScroller({
      isDragging: true,
      isHoveringAside: false,
      asideStillHovered: false,
      supportsFineHover: true,
    }),
    false
  );

  // Real desktop mouse genuinely inside aside pauses auto-hide
  assert.equal(
    shouldAutoHideScroller({
      isDragging: false,
      isHoveringAside: true,
      asideStillHovered: true,
      supportsFineHover: true,
    }),
    false
  );

  // Stale hover ref when cursor left aside (or brushed wake strip) MUST auto-hide
  assert.equal(
    shouldAutoHideScroller({
      isDragging: false,
      isHoveringAside: true,
      asideStillHovered: false,
      supportsFineHover: true,
    }),
    true
  );

  // Non-fine-hover tablet/touch devices MUST auto-hide even if synthetic hover flag flipped
  assert.equal(
    shouldAutoHideScroller({
      isDragging: false,
      isHoveringAside: true,
      asideStillHovered: true,
      supportsFineHover: false,
    }),
    true
  );
});

test('shouldRevealScrollerOnScroll ignores micro layout shifts and fullscreen annotator mode', () => {
  assert.equal(shouldRevealScrollerOnScroll(100, 103, false), false);
  assert.equal(shouldRevealScrollerOnScroll(100, 112, false), true);
  assert.equal(shouldRevealScrollerOnScroll(200, 140, false), true);
  assert.equal(shouldRevealScrollerOnScroll(100, 180, true), false);
});
