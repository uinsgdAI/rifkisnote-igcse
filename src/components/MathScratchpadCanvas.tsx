import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Eraser,
  Grid3X3,
  Highlighter,
  Pen,
  Redo2,
  Shield,
  Square,
  Trash2,
  Undo2,
} from 'lucide-react';
import {
  clampStrokeSize,
  computeStraightLineEndpoint,
  createInitialAnnotationHistory,
  eraseBrushAlongSegment,
  isStrokeEligibleForHoldStraighten,
  loadPaperAnnotations,
  normalizePointerToPage,
  PALM_LOCK_STORAGE_KEY,
  pushAnnotationHistory,
  redoAnnotationHistory,
  renderStrokesToCanvas,
  resolveStrokeSizeFromPreset,
  savePaperAnnotations,
  shouldIgnoreSinglePointerForPalmLock,
  snapStrokeOnHold,
  undoAnnotationHistory,
  type AnnotationHistoryState,
  type AnnotationStroke,
  type HoldSnapShapeKind,
  type NormalizedPoint,
  type StrokeWidthPresetId,
} from '../utils/pdfAnnotations';
import type { ScratchpadPaperPattern } from '../utils/practiceSessionEngine';

interface MathScratchpadCanvasProps {
  storageKey: string;
  paperPattern: ScratchpadPaperPattern;
  onChangePaperPattern: (pattern: ScratchpadPaperPattern) => void;
  titleLabel?: string;
}

const PEN_COLORS = [
  { id: 'ink', label: 'Deep Ink', hex: '#0f2557' },
  { id: 'cobalt', label: 'Cobalt Blue', hex: '#2563eb' },
  { id: 'crimson', label: 'Crimson Red', hex: '#dc2626' },
  { id: 'emerald', label: 'Emerald Green', hex: '#059669' },
] as const;

const HIGHLIGHT_COLOR = '#facc15';
const BASE_VIRTUAL_WIDTH = 960;
const BASE_VIRTUAL_HEIGHT = 600;

export const MathScratchpadCanvas: React.FC<MathScratchpadCanvasProps> = ({
  storageKey,
  paperPattern,
  onChangePaperPattern,
  titleLabel = 'Blank Working Canvas',
}) => {
  const [tool, setTool] = useState<'pen' | 'highlighter' | 'eraser'>('pen');
  const [penColor, setPenColor] = useState<string>(PEN_COLORS[0].hex);
  const [widthPreset, setWidthPreset] = useState<StrokeWidthPresetId>('fine');
  const [palmLock, setPalmLock] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem(PALM_LOCK_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [snappedHint, setSnappedHint] = useState<string | null>(null);

  const [history, setHistory] = useState<AnnotationHistoryState>(() =>
    createInitialAnnotationHistory(loadPaperAnnotations(storageKey))
  );

  // Sync storageKey switches cleanly
  const prevStorageKeyRef = useRef(storageKey);
  useEffect(() => {
    if (prevStorageKeyRef.current !== storageKey) {
      prevStorageKeyRef.current = storageKey;
      setHistory(createInitialAnnotationHistory(loadPaperAnnotations(storageKey)));
      activeStrokeRef.current = null;
      setLiveStrokeTick((t) => t + 1);
    }
  }, [storageKey]);

  // Persist strokes per storageKey whenever history changes
  useEffect(() => {
    savePaperAnnotations(storageKey, history.present);
  }, [storageKey, history.present]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [canvasSize, setCanvasSize] = useState<{ width: number; height: number }>({
    width: 720,
    height: 460,
  });

  const activeStrokeRef = useRef<{
    pointerId: number;
    stroke: AnnotationStroke;
    startClientX: number;
    startClientY: number;
    lastClientX: number;
    lastClientY: number;
    lastHoldClientX: number;
    lastHoldClientY: number;
    snappedKind: HoldSnapShapeKind | null;
  } | null>(null);
  const eraserLastPtRef = useRef<NormalizedPoint | null>(null);
  const eraserMutatedRef = useRef(false);
  const holdTimerRef = useRef<number | null>(null);
  const hintTimerRef = useRef<number | null>(null);
  const [liveStrokeTick, setLiveStrokeTick] = useState(0);

  const clearHoldTimer = useCallback(() => {
    if (holdTimerRef.current !== null) {
      window.clearTimeout(holdTimerRef.current);
      holdTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearHoldTimer();
      if (hintTimerRef.current !== null) {
        window.clearTimeout(hintTimerRef.current);
      }
    };
  }, [clearHoldTimer]);

  // Keep canvas bitmap crisp on resize / DPR changes
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 40 && rect.height > 40) {
        setCanvasSize({
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const currentStrokes = history.present[1] ?? [];

  // Render canvas background pattern + strokes
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const widthPx = canvasSize.width;
    const heightPx = canvasSize.height;

    if (canvas.width !== Math.round(widthPx * dpr) || canvas.height !== Math.round(heightPx * dpr)) {
      canvas.width = Math.round(widthPx * dpr);
      canvas.height = Math.round(heightPx * dpr);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, widthPx, heightPx);

    // Paper background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, widthPx, heightPx);

    if (paperPattern === 'dots') {
      ctx.fillStyle = 'rgba(107, 132, 184, 0.34)';
      const step = 22;
      for (let x = step; x < widthPx; x += step) {
        for (let y = step; y < heightPx; y += step) {
          ctx.beginPath();
          ctx.arc(x, y, 1.15, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (paperPattern === 'grid') {
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.32)';
      ctx.lineWidth = 1;
      const step = 24;
      ctx.beginPath();
      for (let x = step; x < widthPx; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, heightPx);
      }
      for (let y = step; y < heightPx; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(widthPx, y + 0.5);
      }
      ctx.stroke();
    }

    const strokesToDraw = activeStrokeRef.current
      ? [...currentStrokes, activeStrokeRef.current.stroke]
      : currentStrokes;

    const scaleFactor = Math.max(0.75, widthPx / BASE_VIRTUAL_WIDTH);
    renderStrokesToCanvas(ctx, strokesToDraw, widthPx, heightPx, scaleFactor);
    ctx.restore();
  }, [canvasSize, currentStrokes, paperPattern, liveStrokeTick]);

  const showSnapNotice = useCallback((label: string) => {
    setSnappedHint(label);
    if (hintTimerRef.current !== null) window.clearTimeout(hintTimerRef.current);
    hintTimerRef.current = window.setTimeout(() => {
      setSnappedHint(null);
    }, 1400);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    if (
      shouldIgnoreSinglePointerForPalmLock({
        palmLockActive: palmLock,
        activeTool: tool,
        pointerType: e.pointerType,
      })
    ) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    e.preventDefault();
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture is unsupported
    }

    const rect = canvas.getBoundingClientRect();
    const pt = normalizePointerToPage(e.clientX, e.clientY, rect);

    if (tool === 'eraser') {
      eraserLastPtRef.current = pt;
      eraserMutatedRef.current = false;
      const eraserSize = resolveStrokeSizeFromPreset('eraser', widthPreset);
      const res = eraseBrushAlongSegment(currentStrokes, pt, pt, eraserSize, {
        width: BASE_VIRTUAL_WIDTH,
        height: BASE_VIRTUAL_HEIGHT,
      });
      if (res.removedAny) {
        eraserMutatedRef.current = true;
        setHistory((prev) => pushAnnotationHistory(prev, { 1: res.remaining }));
      }
      return;
    }

    const strokeSize = clampStrokeSize(
      tool,
      resolveStrokeSizeFromPreset(tool, widthPreset)
    );
    const stroke: AnnotationStroke = {
      id: `sp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      tool,
      color: tool === 'highlighter' ? HIGHLIGHT_COLOR : penColor,
      size: strokeSize,
      points: [pt],
    };

    activeStrokeRef.current = {
      pointerId: e.pointerId,
      stroke,
      startClientX: e.clientX,
      startClientY: e.clientY,
      lastClientX: e.clientX,
      lastClientY: e.clientY,
      lastHoldClientX: e.clientX,
      lastHoldClientY: e.clientY,
      snappedKind: null,
    };
    setLiveStrokeTick((t) => t + 1);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const pt = normalizePointerToPage(e.clientX, e.clientY, rect);

    if (tool === 'eraser' && eraserLastPtRef.current) {
      e.preventDefault();
      const eraserSize = resolveStrokeSizeFromPreset('eraser', widthPreset);
      const fromPt = eraserLastPtRef.current;
      eraserLastPtRef.current = pt;
      const latest = history.present[1] ?? [];
      const res = eraseBrushAlongSegment(latest, fromPt, pt, eraserSize, {
        width: BASE_VIRTUAL_WIDTH,
        height: BASE_VIRTUAL_HEIGHT,
      });
      if (res.removedAny) {
        if (!eraserMutatedRef.current) {
          eraserMutatedRef.current = true;
          setHistory((prev) => pushAnnotationHistory(prev, { 1: res.remaining }));
        } else {
          setHistory((prev) => ({
            ...prev,
            present:
              res.remaining.length > 0
                ? { 1: res.remaining }
                : ({} as Record<number, AnnotationStroke[]>),
          }));
        }
      }
      return;
    }

    const active = activeStrokeRef.current;
    if (!active || active.pointerId !== e.pointerId) return;
    e.preventDefault();

    if (active.snappedKind === 'line') {
      const snapped = computeStraightLineEndpoint(
        active.startClientX,
        active.startClientY,
        e.clientX,
        e.clientY,
        { snapAngles: true }
      );
      const endPt = normalizePointerToPage(snapped.clientX, snapped.clientY, rect);
      active.stroke.points = [active.stroke.points[0], endPt];
      setLiveStrokeTick((t) => t + 1);
      return;
    }

    if (active.snappedKind !== null) {
      // Keep snapped circle / oval / smooth curve locked cleanly until pointer up
      return;
    }

    active.lastClientX = e.clientX;
    active.lastClientY = e.clientY;

    const lastPt = active.stroke.points[active.stroke.points.length - 1];
    const dist = Math.hypot((pt.x - lastPt.x) * rect.width, (pt.y - lastPt.y) * rect.height);
    if (dist >= 1.5) {
      active.stroke.points.push(pt);
      setLiveStrokeTick((t) => t + 1);
    }

    // Hold-still Samsung Notes shape smoothing (ignore <=8px pressure jitter while holding)
    const holdMoveDist = Math.hypot(
      e.clientX - active.lastHoldClientX,
      e.clientY - active.lastHoldClientY
    );
    if (
      (holdMoveDist >= 8 || holdTimerRef.current === null) &&
      (active.stroke.tool === 'pen' || active.stroke.tool === 'highlighter')
    ) {
      active.lastHoldClientX = e.clientX;
      active.lastHoldClientY = e.clientY;
      clearHoldTimer();
      holdTimerRef.current = window.setTimeout(() => {
        holdTimerRef.current = null;
        const curr = activeStrokeRef.current;
        const currentCanvas = canvasRef.current;
        if (!curr || !currentCanvas || curr.snappedKind !== null) return;
        const liveRect = currentCanvas.getBoundingClientRect();
        const snapped = snapStrokeOnHold({
          points: curr.stroke.points,
          pageDims: {
            width: liveRect.width > 1 ? liveRect.width : BASE_VIRTUAL_WIDTH,
            height: liveRect.height > 1 ? liveRect.height : BASE_VIRTUAL_HEIGHT,
          },
          startClient: { x: curr.startClientX, y: curr.startClientY },
          endClient: { x: curr.lastClientX, y: curr.lastClientY },
          toNormalizedPoint: (px) =>
            normalizePointerToPage(liveRect.left + px.x, liveRect.top + px.y, liveRect),
        });
        if (!snapped) return;
        curr.stroke.points = snapped.points;
        curr.snappedKind = snapped.kind;
        setLiveStrokeTick((t) => t + 1);
        showSnapNotice(snapped.label);
      }, 460);
    }
  };

  const finishPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    clearHoldTimer();
    if (eraserLastPtRef.current) {
      eraserLastPtRef.current = null;
      eraserMutatedRef.current = false;
    }

    const active = activeStrokeRef.current;
    if (!active || active.pointerId !== e.pointerId) return;
    activeStrokeRef.current = null;

    const committedStroke: AnnotationStroke = {
      ...active.stroke,
      points: [...active.stroke.points],
    };

    setHistory((prev) => {
      const existing = prev.present[1] ?? [];
      return pushAnnotationHistory(prev, { 1: [...existing, committedStroke] });
    });
    setLiveStrokeTick((t) => t + 1);
  };

  const handleTogglePalmLock = () => {
    setPalmLock((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(PALM_LOCK_STORAGE_KEY, next ? 'true' : 'false');
      } catch {
        // ignore storage failure
      }
      return next;
    });
  };

  const handleClear = () => {
    if (currentStrokes.length === 0) return;
    setHistory((prev) => pushAnnotationHistory(prev, {}));
  };

  return (
    <div
      data-pdf-annotator-root="true"
      className="flex flex-col border-2 border-[var(--sk-ink)] rounded-[18px] bg-white shadow-[4px_5px_0_var(--sk-soft)] overflow-hidden"
    >
      {/* Compact Drawing Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 bg-[var(--sk-surface)] border-b-[1.5px] border-[var(--sk-line)]">
        <div className="flex flex-wrap items-center gap-1.5">
          {/* Primary Tool Selector */}
          <div role="group" aria-label="Scratchpad drawing tools" className="inline-flex items-center gap-1 p-0.5 bg-white border border-[var(--sk-line)] rounded-xl">
            <button
              type="button"
              onClick={() => setTool('pen')}
              aria-pressed={tool === 'pen'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                tool === 'pen'
                  ? 'bg-[var(--sk-pri)] text-white'
                  : 'text-[var(--sk-dim)] hover:text-[var(--sk-ink)] hover:bg-[var(--sk-chip)]'
              }`}
            >
              <Pen className="w-3.5 h-3.5" />
              <span>Pen</span>
            </button>
            <button
              type="button"
              onClick={() => setTool('highlighter')}
              aria-pressed={tool === 'highlighter'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                tool === 'highlighter'
                  ? 'bg-amber-400 text-[var(--sk-ink)]'
                  : 'text-[var(--sk-dim)] hover:text-[var(--sk-ink)] hover:bg-[var(--sk-chip)]'
              }`}
            >
              <Highlighter className="w-3.5 h-3.5" />
              <span>Highlight</span>
            </button>
            <button
              type="button"
              onClick={() => setTool('eraser')}
              aria-pressed={tool === 'eraser'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                tool === 'eraser'
                  ? 'bg-[var(--sk-ink)] text-white'
                  : 'text-[var(--sk-dim)] hover:text-[var(--sk-ink)] hover:bg-[var(--sk-chip)]'
              }`}
            >
              <Eraser className="w-3.5 h-3.5" />
              <span>Eraser</span>
            </button>
          </div>

          {/* Pen Color Swatches */}
          {tool === 'pen' && (
            <div className="inline-flex items-center gap-1 pl-1" role="group" aria-label="Pen ink colors">
              {PEN_COLORS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={c.label}
                  aria-pressed={penColor === c.hex}
                  onClick={() => setPenColor(c.hex)}
                  className={`w-6 h-6 rounded-full border-2 transition-transform cursor-pointer ${
                    penColor === c.hex
                      ? 'border-[var(--sk-ink)] scale-110 ring-2 ring-[var(--sk-ring)]'
                      : 'border-white shadow-sm hover:scale-105'
                  }`}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}

          {/* Stroke Width Presets */}
          <div className="inline-flex items-center gap-0.5 p-0.5 bg-white border border-[var(--sk-line)] rounded-xl" role="group" aria-label="Stroke size">
            {(['fine', 'med', 'bold'] as const).map((preset) => (
              <button
                key={preset}
                type="button"
                aria-pressed={widthPreset === preset}
                onClick={() => setWidthPreset(preset)}
                className={`px-2 py-1 text-[11px] font-bold rounded-lg capitalize cursor-pointer whitespace-nowrap ${
                  widthPreset === preset
                    ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)] border border-[var(--sk-line)]'
                    : 'text-[var(--sk-dim)] hover:text-[var(--sk-ink)]'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Paper Style, Palm Lock, Undo/Redo, Clear */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="inline-flex items-center gap-0.5 p-0.5 bg-white border border-[var(--sk-line)] rounded-xl" role="group" aria-label="Paper pattern">
            <button
              type="button"
              aria-label="Dotted paper"
              aria-pressed={paperPattern === 'dots'}
              onClick={() => onChangePaperPattern('dots')}
              className={`px-2 py-1 text-[11px] font-bold rounded-lg cursor-pointer whitespace-nowrap ${
                paperPattern === 'dots'
                  ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)]'
                  : 'text-[var(--sk-dim)] hover:text-[var(--sk-ink)]'
              }`}
            >
              Dots
            </button>
            <button
              type="button"
              aria-label="Grid paper"
              aria-pressed={paperPattern === 'grid'}
              onClick={() => onChangePaperPattern('grid')}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold rounded-lg cursor-pointer whitespace-nowrap ${
                paperPattern === 'grid'
                  ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)]'
                  : 'text-[var(--sk-dim)] hover:text-[var(--sk-ink)]'
              }`}
            >
              <Grid3X3 className="w-3 h-3" />
              <span>Grid</span>
            </button>
            <button
              type="button"
              aria-label="Blank paper"
              aria-pressed={paperPattern === 'blank'}
              onClick={() => onChangePaperPattern('blank')}
              className={`inline-flex items-center gap-1 px-2 py-1 text-[11px] font-bold rounded-lg cursor-pointer whitespace-nowrap ${
                paperPattern === 'blank'
                  ? 'bg-[var(--sk-chip)] text-[var(--sk-ink)]'
                  : 'text-[var(--sk-dim)] hover:text-[var(--sk-ink)]'
              }`}
            >
              <Square className="w-3 h-3" />
              <span>Blank</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleTogglePalmLock}
            aria-pressed={palmLock}
            title="S Pen Palm Lock: Stylus & mouse draw, finger touch ignored on canvas"
            className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-bold rounded-xl border cursor-pointer whitespace-nowrap ${
              palmLock
                ? 'bg-[var(--sk-ink)] text-white border-[var(--sk-ink)]'
                : 'bg-white text-[var(--sk-dim)] border-[var(--sk-line)] hover:text-[var(--sk-ink)]'
            }`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>{palmLock ? 'S Pen Lock On' : 'Palm Lock'}</span>
          </button>

          <button
            type="button"
            aria-label="Undo scratchpad stroke"
            disabled={history.past.length === 0}
            onClick={() => setHistory((prev) => undoAnnotationHistory(prev))}
            className="p-1.5 rounded-lg bg-white border border-[var(--sk-line)] text-[var(--sk-ink)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-[var(--sk-chip)]"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Redo scratchpad stroke"
            disabled={history.future.length === 0}
            onClick={() => setHistory((prev) => redoAnnotationHistory(prev))}
            className="p-1.5 rounded-lg bg-white border border-[var(--sk-line)] text-[var(--sk-ink)] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-[var(--sk-chip)]"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            aria-label="Clear scratchpad"
            disabled={currentStrokes.length === 0}
            onClick={handleClear}
            className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg bg-white border border-[var(--sk-line)] text-[11px] font-bold text-rose-700 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed hover:bg-rose-50"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        </div>
      </div>

      {/* Canvas Stage */}
      <div
        ref={containerRef}
        className="relative w-full h-[360px] sm:h-[430px] lg:h-[470px] select-none touch-none bg-white"
      >
        <canvas
          ref={canvasRef}
          data-testid="math-scratchpad-canvas"
          data-stroke-count={currentStrokes.length}
          aria-label={`${titleLabel} interactive math drawing surface`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointer}
          onPointerCancel={finishPointer}
          onContextMenu={(e) => e.preventDefault()}
          style={{
            touchAction: 'none',
            WebkitTouchCallout: 'none',
            WebkitUserSelect: 'none',
            userSelect: 'none',
          }}
          className="w-full h-full block cursor-crosshair touch-none"
        />

        {currentStrokes.length === 0 && (
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <p className="text-sm font-semibold text-[var(--sk-dim)]">
              Blank Workspace — Write definitions, sketch diagrams, &amp; work step by step here
            </p>
            <p className="text-xs text-[var(--sk-mute)] mt-1">
              Hold at the end of a stroke to tidy lines, rectangles, triangles, √, circles &amp; curves · Auto-saved locally
            </p>
          </div>
        )}

        {snappedHint && (
          <div className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[var(--sk-ink)] text-white text-[11px] font-bold shadow-sm">
            {snappedHint}
          </div>
        )}
      </div>

      {/* Quiet Footer Metadata Line */}
      <div className="px-3.5 py-2 bg-[var(--sk-surface)] border-t border-[var(--sk-line)] flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--sk-dim)]">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-[var(--sk-ink)]">{titleLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">{currentStrokes.length} strokes saved</span>
        </div>
        <div>Auto-saved locally</div>
      </div>
    </div>
  );
};
