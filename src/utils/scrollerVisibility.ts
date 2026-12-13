export interface ScrollerAutoHideCheck {
  isDragging: boolean;
  isHoveringAside: boolean;
  asideStillHovered: boolean;
  supportsFineHover: boolean;
}

/**
 * Minimum window scroll delta (px) needed to wake the universal scroller.
 * Prevents tiny layout shifts or browser scroll clamping from popping it up.
 */
export const UNIVERSAL_SCROLLER_MIN_SCROLL_DELTA_PX = 8;

/**
 * Duration (ms) before the universal scroller auto-hides after scrolling or interaction stops.
 */
export const UNIVERSAL_SCROLLER_AUTO_HIDE_MS = 800;

/**
 * Only real desktop mouse cursors on hover-capable devices may wake or hold
 * the scroller open on pointer hover. Touch and stylus hover must never lock it.
 */
export function canUseScrollerHover(
  pointerType: string,
  supportsFineHover: boolean
): boolean {
  return pointerType === 'mouse' && supportsFineHover;
}

/**
 * Evaluates whether a scheduled auto-hide timer should actually hide the scroller.
 * Fails safe to hiding unless actively dragging OR a fine mouse cursor is
 * genuinely hovering inside the scroller panel right now.
 */
export function shouldAutoHideScroller(check: ScrollerAutoHideCheck): boolean {
  if (check.isDragging) return false;
  if (
    check.supportsFineHover &&
    check.isHoveringAside &&
    check.asideStillHovered
  ) {
    return false;
  }
  return true;
}

/**
 * Returns true if the page actually moved enough from user scrolling to reveal
 * the temporary scroll rail, ignoring tiny < 8px layout/anchor adjustments.
 */
export function shouldRevealScrollerOnScroll(
  previousTop: number,
  nextTop: number,
  annotatorFullscreen: boolean
): boolean {
  if (annotatorFullscreen) return false;
  return Math.abs(nextTop - previousTop) >= UNIVERSAL_SCROLLER_MIN_SCROLL_DELTA_PX;
}
