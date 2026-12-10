import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_NAV_DROPDOWN_STATE,
  reduceNavDropdown,
} from './navDropdown';
import { buildWarmupStagePlan } from './backgroundPreloader';

test('reduceNavDropdown keeps Topical menu pinned when clicked after hover or on touch tap', () => {
  // 1. Desktop mouse hover opens unpinned; clicking button pins it instead of snapping shut!
  const hovered = reduceNavDropdown(INITIAL_NAV_DROPDOWN_STATE, {
    type: 'mouseEnter',
    pointerType: 'mouse',
  });
  assert.deepEqual(hovered.next, { open: true, pinned: false });

  const clickedWhileHovered = reduceNavDropdown(hovered.next, {
    type: 'clickButton',
  });
  assert.deepEqual(clickedWhileHovered.next, { open: true, pinned: true });
  assert.equal(clickedWhileHovered.cancelHoverClose, true);

  // Moving mouse away while pinned must NOT schedule a hover close!
  const leftWhilePinned = reduceNavDropdown(clickedWhileHovered.next, {
    type: 'mouseLeave',
  });
  assert.deepEqual(leftWhilePinned.next, { open: true, pinned: true });
  assert.equal(leftWhilePinned.scheduleHoverClose, false);

  // Second click toggles closed cleanly
  const secondClick = reduceNavDropdown(clickedWhileHovered.next, {
    type: 'clickButton',
  });
  assert.deepEqual(secondClick.next, INITIAL_NAV_DROPDOWN_STATE);
});

test('reduceNavDropdown ignores touch mouseEnter so mobile/tablet tap opens cleanly without racing', () => {
  const touchEnter = reduceNavDropdown(INITIAL_NAV_DROPDOWN_STATE, {
    type: 'mouseEnter',
    pointerType: 'touch',
  });
  assert.deepEqual(touchEnter.next, INITIAL_NAV_DROPDOWN_STATE);

  const touchClick = reduceNavDropdown(touchEnter.next, { type: 'clickButton' });
  assert.deepEqual(touchClick.next, { open: true, pinned: true });

  const escape = reduceNavDropdown(touchClick.next, { type: 'escape' });
  assert.deepEqual(escape.next, INITIAL_NAV_DROPDOWN_STATE);
});

test('reduceNavDropdown schedules hover close only when unpinned and closes on selectItem or outside click', () => {
  const hovered = reduceNavDropdown(INITIAL_NAV_DROPDOWN_STATE, {
    type: 'mouseEnter',
    pointerType: 'mouse',
  });
  const mouseLeft = reduceNavDropdown(hovered.next, { type: 'mouseLeave' });
  assert.equal(mouseLeft.scheduleHoverClose, true);

  const selected = reduceNavDropdown(hovered.next, { type: 'selectItem' });
  assert.deepEqual(selected.next, INITIAL_NAV_DROPDOWN_STATE);

  const outside = reduceNavDropdown({ open: true, pinned: true }, { type: 'outsidePointerDown' });
  assert.deepEqual(outside.next, INITIAL_NAV_DROPDOWN_STATE);
});

test('buildWarmupStagePlan prioritizes sibling view and skips heavy WASM/PDF prefetch on Save-Data or offline', () => {
  const fastDashboardPlan = buildWarmupStagePlan({
    initialView: 'dashboard',
    activeSubject: '0580',
    dataSaver: false,
    online: true,
    hasActiveTopic: false,
  });
  assert.equal(fastDashboardPlan.prioritySiblingView, 'notes');
  assert.equal(fastDashboardPlan.otherSubject, '0606');
  assert.equal(fastDashboardPlan.shouldWarmPdfEngine, true);
  assert.equal(fastDashboardPlan.shouldWarmWasmAssets, true);
  assert.equal(fastDashboardPlan.shouldWarmActiveTopicPdfs, false);

  const slowNotesPlan = buildWarmupStagePlan({
    initialView: 'notes',
    activeSubject: '0606',
    dataSaver: true,
    online: true,
    hasActiveTopic: true,
  });
  assert.equal(slowNotesPlan.prioritySiblingView, 'dashboard');
  assert.equal(slowNotesPlan.otherSubject, '0580');
  assert.equal(slowNotesPlan.shouldWarmPdfEngine, true);
  assert.equal(slowNotesPlan.shouldWarmWasmAssets, false);
  assert.equal(slowNotesPlan.shouldWarmActiveTopicPdfs, false);
});
