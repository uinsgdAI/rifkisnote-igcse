import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, ChevronsUp } from 'lucide-react';
import {
  computeScrollThumbMetrics,
  computeScrollTopFromTrackY,
} from '../utils/pdfAnnotations';
import {
  canUseScrollerHover,
  shouldAutoHideScroller,
  shouldRevealScrollerOnScroll,
  UNIVERSAL_SCROLLER_AUTO_HIDE_MS,
} from '../utils/scrollerVisibility';

function hasFineHoverDevice(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

export const UniversalPageScroller: React.FC = () => {
  const asideRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef<{ active: boolean; grabOffsetRatio: number }>({
    active: false,
    grabOffsetRatio: 0.5,
  });
  const hideTimerRef = useRef<number | null>(null);
  const isMouseHoveringRef = useRef(false);
  const lastScrollTopRef = useRef<number>(
    typeof window !== 'undefined' ? window.scrollY || 0 : 0
  );

  const [isVisible, setIsVisible] = useState(false);
  const [metrics, setMetrics] = useState({
    scrollTop: 0,
    scrollHeight: 0,
    clientHeight: 0,
    trackHeight: 240,
  });

  const clearHideTimer = useCallback(() => {
    if (hideTimerRef.current !== null) {
      window.clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  const hideImmediately = useCallback(() => {
    isMouseHoveringRef.current = false;
    draggingRef.current.active = false;
    clearHideTimer();
    setIsVisible(false);
  }, [clearHideTimer]);

  const scheduleHide = useCallback(() => {
    clearHideTimer();
    hideTimerRef.current = window.setTimeout(() => {
      hideTimerRef.current = null;
      const fineHover = hasFineHoverDevice();
      const asideStillHovered = Boolean(asideRef.current?.matches?.(':hover'));
      const shouldHide = shouldAutoHideScroller({
        isDragging: draggingRef.current.active,
        isHoveringAside: isMouseHoveringRef.current,
        asideStillHovered,
        supportsFineHover: fineHover,
      });
      if (shouldHide) {
        isMouseHoveringRef.current = false;
        setIsVisible(false);
      }
    }, UNIVERSAL_SCROLLER_AUTO_HIDE_MS);
  }, [clearHideTimer]);

  const revealTemporarily = useCallback(() => {
    if (
      typeof document !== 'undefined' &&
      document.body?.dataset.annotatorFullscreen === 'true'
    ) {
      return;
    }
    setIsVisible(true);
    scheduleHide();
  }, [scheduleHide]);

  const syncMetrics = useCallback(() => {
    const doc = document.documentElement;
    const track = trackRef.current;
    const currentTop = window.scrollY || doc.scrollTop || 0;
    setMetrics({
      scrollTop: currentTop,
      scrollHeight: Math.max(doc.scrollHeight, document.body?.scrollHeight || 0),
      clientHeight: window.innerHeight || doc.clientHeight,
      trackHeight: track ? track.clientHeight : 240,
    });
    if (
      typeof document !== 'undefined' &&
      document.body?.dataset.annotatorFullscreen === 'true'
    ) {
      hideImmediately();
    }
  }, [hideImmediately]);

  useEffect(() => {
    syncMetrics();
    const onScroll = () => {
      const nextTop = window.scrollY || document.documentElement.scrollTop || 0;
      const prevTop = lastScrollTopRef.current;
      lastScrollTopRef.current = nextTop;
      syncMetrics();
      const annotatorFullscreen =
        typeof document !== 'undefined' &&
        document.body?.dataset.annotatorFullscreen === 'true';
      if (shouldRevealScrollerOnScroll(prevTop, nextTop, annotatorFullscreen)) {
        revealTemporarily();
      }
    };
    const onResize = () => syncMetrics();
    const onWindowPointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest('[data-testid="universal-page-scroller"]')) {
        hideImmediately();
      }
    };
    const onWindowBlur = () => hideImmediately();
    const onVisibilityChange = () => {
      if (document.hidden) hideImmediately();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('pointerdown', onWindowPointerDown, { capture: true, passive: true });
    window.addEventListener('blur', onWindowBlur);
    document.addEventListener('visibilitychange', onVisibilityChange);

    let observer: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => syncMetrics());
      observer.observe(document.documentElement);
      if (document.body) observer.observe(document.body);
      if (trackRef.current) observer.observe(trackRef.current);
    }

    const timer = window.setInterval(syncMetrics, 800);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointerdown', onWindowPointerDown, { capture: true });
      window.removeEventListener('blur', onWindowBlur);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      observer?.disconnect();
      window.clearInterval(timer);
      clearHideTimer();
    };
  }, [syncMetrics, revealTemporarily, clearHideTimer, hideImmediately]);

  const thumb = useMemo(
    () =>
      computeScrollThumbMetrics({
        scrollTop: metrics.scrollTop,
        scrollHeight: metrics.scrollHeight,
        clientHeight: metrics.clientHeight,
        trackHeight: metrics.trackHeight,
        minThumbHeight: 52,
      }),
    [metrics]
  );

  const applyTrackY = useCallback(
    (clientY: number, grabOffsetRatio: number) => {
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const doc = document.documentElement;
      const scrollHeight = Math.max(doc.scrollHeight, document.body?.scrollHeight || 0);
      const clientHeight = window.innerHeight || doc.clientHeight;

      const targetY = computeScrollTopFromTrackY({
        pointerY: clientY,
        trackTop: rect.top,
        trackHeight: rect.height,
        thumbHeight: thumb.thumbHeight,
        scrollHeight,
        clientHeight,
        grabOffsetRatio,
      });
      window.scrollTo({ top: targetY, behavior: 'auto' });
      syncMetrics();
    },
    [thumb.thumbHeight, syncMetrics]
  );

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!thumb.canScroll || !isVisible) return;
    e.preventDefault();
    const track = trackRef.current;
    if (!track) return;
    track.setPointerCapture(e.pointerId);

    const rect = track.getBoundingClientRect();
    const localY = e.clientY - rect.top;
    const hitThumb =
      localY >= thumb.thumbTop && localY <= thumb.thumbTop + thumb.thumbHeight;
    const grabRatio = hitThumb
      ? (localY - thumb.thumbTop) / Math.max(1, thumb.thumbHeight)
      : 0.5;

    draggingRef.current = { active: true, grabOffsetRatio: grabRatio };
    clearHideTimer();
    setIsVisible(true);
    applyTrackY(e.clientY, grabRatio);
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    e.preventDefault();
    applyTrackY(e.clientY, draggingRef.current.grabOffsetRatio);
  };

  const handleTrackPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    draggingRef.current.active = false;
    scheduleHide();
    const track = trackRef.current;
    if (track && track.hasPointerCapture(e.pointerId)) {
      try {
        track.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  };

  const scrollStep = (dir: -1 | 1) => {
    if (!isVisible) return;
    const delta = Math.max(220, Math.round(window.innerHeight * 0.65));
    window.scrollBy({ top: dir * delta, behavior: 'smooth' });
    revealTemporarily();
  };

  const preventContextMenu = (e: React.MouseEvent | React.PointerEvent) => {
    e.preventDefault();
  };

  // Edge wake strip only wakes briefly for fine desktop mouse and never sets hover lock
  const handleWakeStripMouseEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (!canUseScrollerHover(e.pointerType, hasFineHoverDevice())) return;
    revealTemporarily();
  };

  const handleAsideMouseEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (!isVisible) return;
    if (!canUseScrollerHover(e.pointerType, hasFineHoverDevice())) return;
    isMouseHoveringRef.current = true;
    revealTemporarily();
  };

  const handleAsideMouseLeave = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse') return;
    isMouseHoveringRef.current = false;
    scheduleHide();
  };

  if (!thumb.canScroll) {
    return null;
  }

  return (
    <>
      {/* Desktop-only slim fine-mouse hover wake strip (never intercepts touch, pen, or coarse tablets) */}
      <div
        data-testid="universal-wake-strip"
        aria-hidden="true"
        onPointerEnter={handleWakeStripMouseEnter}
        onPointerLeave={handleAsideMouseLeave}
        className="hidden md:block fixed right-0 top-24 bottom-40 w-2.5 z-30"
      />

      <aside
        ref={asideRef}
        data-testid="universal-page-scroller"
        data-visible={isVisible ? 'true' : 'false'}
        aria-label="Universal page scroller"
        aria-hidden={!isVisible}
        onPointerEnter={handleAsideMouseEnter}
        onPointerLeave={handleAsideMouseLeave}
        onContextMenu={preventContextMenu}
        style={{
          touchAction: 'none',
          WebkitTouchCallout: 'none',
          WebkitUserSelect: 'none',
          userSelect: 'none',
        }}
        className={`fixed right-1.5 top-24 bottom-24 md:bottom-40 z-40 w-8 sm:w-9 bg-white/95 backdrop-blur-xs border-2 border-[var(--sk-ink)] rounded-[14px] shadow-[3px_3px_0_var(--sk-soft)] flex flex-col items-center overflow-hidden select-none transition-all duration-200 ${
          isVisible
            ? 'opacity-100 translate-x-0 pointer-events-auto'
            : 'opacity-0 translate-x-4 pointer-events-none'
        }`}
      >
        <button
          type="button"
          tabIndex={isVisible ? 0 : -1}
          disabled={!isVisible}
          onClick={() => {
            if (!isVisible) return;
            window.scrollTo({ top: 0, behavior: 'smooth' });
            revealTemporarily();
          }}
          onContextMenu={preventContextMenu}
          aria-label="Scroll page to top"
          title="Back to top of page"
          className="w-full h-8 flex items-center justify-center text-[var(--sk-pri-hover)] hover:bg-[var(--sk-chip)] active:bg-[var(--sk-soft)]/40 border-b-[1.5px] border-[var(--sk-line)] cursor-pointer"
        >
          <ChevronsUp className="w-4 h-4" />
        </button>

        <button
          type="button"
          tabIndex={isVisible ? 0 : -1}
          disabled={!isVisible}
          onClick={() => scrollStep(-1)}
          onContextMenu={preventContextMenu}
          aria-label="Scroll page up"
          title="Scroll page up"
          className="w-full h-8 flex items-center justify-center text-[var(--sk-ink)] hover:bg-[var(--sk-chip)] active:bg-[var(--sk-soft)]/40 border-b-[1.5px] border-[var(--sk-line)] cursor-pointer"
        >
          <ChevronUp className="w-4 h-4" />
        </button>

        <div
          ref={trackRef}
          data-testid="universal-page-track"
          onPointerDown={handleTrackPointerDown}
          onPointerMove={handleTrackPointerMove}
          onPointerUp={handleTrackPointerUp}
          onPointerCancel={handleTrackPointerUp}
          onLostPointerCapture={handleTrackPointerUp}
          onContextMenu={preventContextMenu}
          style={{
            touchAction: 'none',
            WebkitTouchCallout: 'none',
            WebkitUserSelect: 'none',
            userSelect: 'none',
          }}
          className="relative flex-1 w-full bg-[var(--sk-chip)] cursor-pointer"
        >
          <div
            data-testid="universal-page-thumb"
            style={{
              height: `${thumb.thumbHeight}px`,
              transform: `translateY(${thumb.thumbTop}px)`,
            }}
            className="absolute inset-x-1 top-0 rounded-lg bg-[var(--sk-pri)] hover:bg-[var(--sk-pri-hover)] border border-[var(--sk-ink)] shadow-xs flex flex-col items-center justify-center gap-1 pointer-events-none"
          >
            <span className="w-3 h-0.5 rounded-full bg-white/90" />
            <span className="text-[7px] font-mono font-bold text-white leading-none tracking-tighter">
              PAGE
            </span>
            <span className="w-3 h-0.5 rounded-full bg-white/90" />
          </div>
        </div>

        <button
          type="button"
          tabIndex={isVisible ? 0 : -1}
          disabled={!isVisible}
          onClick={() => scrollStep(1)}
          onContextMenu={preventContextMenu}
          aria-label="Scroll page down"
          title="Scroll page down"
          className="w-full h-8 flex items-center justify-center text-[var(--sk-ink)] hover:bg-[var(--sk-chip)] active:bg-[var(--sk-soft)]/40 border-t-[1.5px] border-[var(--sk-line)] cursor-pointer"
        >
          <ChevronDown className="w-4 h-4" />
        </button>
      </aside>
    </>
  );
};
