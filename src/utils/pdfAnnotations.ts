import { LineCapStyle, PDFDocument, rgb } from 'pdf-lib';
import { isDirectCorsPdfUrl } from './papacambridge';

export interface NormalizedPoint {
  x: number; // 0..1 relative to page width
  y: number; // 0..1 relative to page height
}

export type AnnotationTool = 'pen' | 'highlighter' | 'eraser' | 'pan';
export type StrokeWidthPresetId = 'fine' | 'med' | 'bold';

export const STROKE_SIZE_BOUNDS = {
  pen: { min: 1, max: 12, step: 0.5, defaultSize: 2 },
  highlighter: { min: 6, max: 36, step: 1, defaultSize: 12 },
  eraser: { min: 4, max: 48, step: 2, defaultSize: 16 },
} as const;

export function clampStrokeSize(
  tool: 'pen' | 'highlighter' | 'eraser',
  size: number
): number {
  const bounds = STROKE_SIZE_BOUNDS[tool];
  if (!Number.isFinite(size)) return bounds.defaultSize;
  const clamped = Math.min(bounds.max, Math.max(bounds.min, size));
  const stepped = Math.round((clamped - bounds.min) / bounds.step) * bounds.step + bounds.min;
  return Number(Math.min(bounds.max, Math.max(bounds.min, stepped)).toFixed(2));
}

export function resolveStrokeSizeFromPreset(
  tool: 'pen' | 'highlighter' | 'eraser',
  preset: StrokeWidthPresetId
): number {
  if (tool === 'eraser') {
    if (preset === 'fine') return 10;
    if (preset === 'bold') return 28;
    return 16;
  }
  if (tool === 'highlighter') {
    if (preset === 'fine') return 12;
    if (preset === 'bold') return 26;
    return 18;
  }
  if (preset === 'fine') return 2;
  if (preset === 'bold') return 6;
  return 3.5;
}

export function resolveDefaultAnnotatorToolAndWidth(
  docRole: 'qp' | 'questions' | 'ms' | 'answers' | 'general'
): { tool: AnnotationTool; widthPreset: StrokeWidthPresetId } {
  if (docRole === 'ms' || docRole === 'answers') {
    return { tool: 'pan', widthPreset: 'fine' };
  }
  return { tool: 'pen', widthPreset: 'fine' };
}

export interface AnnotationStroke {
  id: string;
  tool: 'pen' | 'highlighter';
  color: string;
  size: number; // stroke width in base CSS pixels at zoom 1.0
  points: NormalizedPoint[];
}

export type PaperAnnotationsMap = Record<number, AnnotationStroke[]>;

export interface AnnotationHistoryState {
  present: PaperAnnotationsMap;
  past: PaperAnnotationsMap[];
  future: PaperAnnotationsMap[];
}

export const ANNOTATION_STORAGE_PREFIX = 'cambridge_0580_pdf_notes_v1:';

export function clampNormalized(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function normalizePointerToPage(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number }
): NormalizedPoint {
  const width = rect.width > 0 ? rect.width : 1;
  const height = rect.height > 0 ? rect.height : 1;
  return {
    x: clampNormalized((clientX - rect.left) / width),
    y: clampNormalized((clientY - rect.top) / height),
  };
}

function pointToSegmentDistance(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): number {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) {
    return Math.hypot(px - ax, py - ay);
  }
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  const projX = ax + t * dx;
  const projY = ay + t * dy;
  return Math.hypot(px - projX, py - projY);
}

function cross2d(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number
): number {
  return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
}

function onSegmentBoundingBox(
  px: number,
  py: number,
  ax: number,
  ay: number,
  bx: number,
  by: number
): boolean {
  return (
    px <= Math.max(ax, bx) + 1e-9 &&
    px >= Math.min(ax, bx) - 1e-9 &&
    py <= Math.max(ay, by) + 1e-9 &&
    py >= Math.min(ay, by) - 1e-9
  );
}

function segmentsIntersect(
  a1: NormalizedPoint,
  a2: NormalizedPoint,
  b1: NormalizedPoint,
  b2: NormalizedPoint
): boolean {
  const d1 = cross2d(b1.x, b1.y, b2.x, b2.y, a1.x, a1.y);
  const d2 = cross2d(b1.x, b1.y, b2.x, b2.y, a2.x, a2.y);
  const d3 = cross2d(a1.x, a1.y, a2.x, a2.y, b1.x, b1.y);
  const d4 = cross2d(a1.x, a1.y, a2.x, a2.y, b2.x, b2.y);

  if (((d1 > 0 && d2 < 0) || (d1 < 0 && d2 > 0)) && ((d3 > 0 && d4 < 0) || (d3 < 0 && d4 > 0))) {
    return true;
  }
  if (Math.abs(d1) <= 1e-9 && onSegmentBoundingBox(a1.x, a1.y, b1.x, b1.y, b2.x, b2.y)) return true;
  if (Math.abs(d2) <= 1e-9 && onSegmentBoundingBox(a2.x, a2.y, b1.x, b1.y, b2.x, b2.y)) return true;
  if (Math.abs(d3) <= 1e-9 && onSegmentBoundingBox(b1.x, b1.y, a1.x, a1.y, a2.x, a2.y)) return true;
  if (Math.abs(d4) <= 1e-9 && onSegmentBoundingBox(b2.x, b2.y, a1.x, a1.y, a2.x, a2.y)) return true;
  return false;
}

export function segmentToSegmentDistance(
  a1: NormalizedPoint,
  a2: NormalizedPoint,
  b1: NormalizedPoint,
  b2: NormalizedPoint
): number {
  if (segmentsIntersect(a1, a2, b1, b2)) return 0;
  return Math.min(
    pointToSegmentDistance(a1.x, a1.y, b1.x, b1.y, b2.x, b2.y),
    pointToSegmentDistance(a2.x, a2.y, b1.x, b1.y, b2.x, b2.y),
    pointToSegmentDistance(b1.x, b1.y, a1.x, a1.y, a2.x, a2.y),
    pointToSegmentDistance(b2.x, b2.y, a1.x, a1.y, a2.x, a2.y)
  );
}

export function isPointNearStroke(
  point: NormalizedPoint,
  stroke: AnnotationStroke,
  normalizedRadius: number
): boolean {
  return isSegmentNearStroke(point, point, stroke, normalizedRadius);
}

export function isSegmentNearStroke(
  fromPoint: NormalizedPoint,
  toPoint: NormalizedPoint,
  stroke: AnnotationStroke,
  normalizedRadius: number
): boolean {
  if (stroke.points.length === 0) return false;
  const effectiveRadius = normalizedRadius + (stroke.size * 0.5) / 720;
  if (stroke.points.length === 1) {
    const p = stroke.points[0];
    return (
      pointToSegmentDistance(p.x, p.y, fromPoint.x, fromPoint.y, toPoint.x, toPoint.y) <=
      effectiveRadius
    );
  }
  for (let i = 0; i < stroke.points.length - 1; i++) {
    const a = stroke.points[i];
    const b = stroke.points[i + 1];
    if (segmentToSegmentDistance(fromPoint, toPoint, a, b) <= effectiveRadius) {
      return true;
    }
  }
  return false;
}

export function eraseStrokesAlongSegment(
  strokes: AnnotationStroke[],
  fromPoint: NormalizedPoint,
  toPoint: NormalizedPoint,
  normalizedRadius = 0.024
): { remaining: AnnotationStroke[]; removedAny: boolean } {
  let removedAny = false;
  const remaining = strokes.filter((stroke) => {
    const hit = isSegmentNearStroke(fromPoint, toPoint, stroke, normalizedRadius);
    if (hit) removedAny = true;
    return !hit;
  });
  return { remaining, removedAny };
}

export function eraseStrokesNearPoint(
  strokes: AnnotationStroke[],
  point: NormalizedPoint,
  normalizedRadius = 0.024
): { remaining: AnnotationStroke[]; removedAny: boolean } {
  return eraseStrokesAlongSegment(strokes, point, point, normalizedRadius);
}

interface PxPoint {
  x: number;
  y: number;
}

function splitSegmentOutsideCapsule(
  a: PxPoint,
  b: PxPoint,
  e0: PxPoint,
  e1: PxPoint,
  radius: number
): Array<[PxPoint, PxPoint]> {
  const minAx = Math.min(a.x, b.x) - radius;
  const maxAx = Math.max(a.x, b.x) + radius;
  const minEx = Math.min(e0.x, e1.x);
  const maxEx = Math.max(e0.x, e1.x);
  if (maxAx < minEx || minAx > maxEx) {
    return [[a, b]];
  }
  const minAy = Math.min(a.y, b.y) - radius;
  const maxAy = Math.max(a.y, b.y) + radius;
  const minEy = Math.min(e0.y, e1.y);
  const maxEy = Math.max(e0.y, e1.y);
  if (maxAy < minEy || minAy > maxEy) {
    return [[a, b]];
  }

  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const pointAt = (t: number): PxPoint => ({
    x: a.x + t * dx,
    y: a.y + t * dy,
  });
  const distAt = (t: number): number =>
    pointToSegmentDistance(a.x + t * dx, a.y + t * dy, e0.x, e0.y, e1.x, e1.y);

  const d0 = distAt(0);
  const d1 = distAt(1);

  // Distance to a convex line segment along a line is convex:
  // if both endpoints are inside the capsule, the entire segment is inside.
  if (d0 <= radius && d1 <= radius) {
    return [];
  }

  if (d0 <= radius && d1 > radius) {
    let lo = 0;
    let hi = 1;
    for (let iter = 0; iter < 22; iter++) {
      const mid = (lo + hi) * 0.5;
      if (distAt(mid) <= radius) lo = mid;
      else hi = mid;
    }
    return [[pointAt(hi), b]];
  }

  if (d0 > radius && d1 <= radius) {
    let lo = 0;
    let hi = 1;
    for (let iter = 0; iter < 22; iter++) {
      const mid = (lo + hi) * 0.5;
      if (distAt(mid) <= radius) hi = mid;
      else lo = mid;
    }
    return [[a, pointAt(lo)]];
  }

  // Both endpoints outside: fast check for segment-segment intersection first
  if (segmentToSegmentDistance(a, b, e0, e1) > radius) {
    return [[a, b]];
  }

  // Golden-section search to find minimum of convex distance function on [0, 1]
  let lo = 0;
  let hi = 1;
  const invPhi = 0.6180339887498949;
  let c = hi - invPhi * (hi - lo);
  let d = lo + invPhi * (hi - lo);
  let fc = distAt(c);
  let fd = distAt(d);
  for (let iter = 0; iter < 28; iter++) {
    if (fc <= fd) {
      hi = d;
      d = c;
      fd = fc;
      c = hi - invPhi * (hi - lo);
      fc = distAt(c);
    } else {
      lo = c;
      c = d;
      fc = fd;
      d = lo + invPhi * (hi - lo);
      fd = distAt(d);
    }
  }
  const tMin = (lo + hi) * 0.5;
  if (distAt(tMin) > radius) {
    return [[a, b]];
  }

  // Find tEnter on [0, tMin] where d(0) > radius and d(tMin) <= radius
  let eLo = 0;
  let eHi = tMin;
  for (let iter = 0; iter < 22; iter++) {
    const mid = (eLo + eHi) * 0.5;
    if (distAt(mid) <= radius) eHi = mid;
    else eLo = mid;
  }

  // Find tExit on [tMin, 1] where d(tMin) <= radius and d(1) > radius
  let xLo = tMin;
  let xHi = 1;
  for (let iter = 0; iter < 22; iter++) {
    const mid = (xLo + xHi) * 0.5;
    if (distAt(mid) <= radius) xLo = mid;
    else xHi = mid;
  }

  return [
    [a, pointAt(eLo)],
    [pointAt(xHi), b],
  ];
}

function polylineLengthPx(pts: PxPoint[]): number {
  let len = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    len += Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
  }
  return len;
}

function allocateSplitStrokeId(baseId: string, usedIds: Set<string>): string {
  const root = baseId.replace(/__p\d+$/, '');
  let counter = 1;
  while (usedIds.has(`${root}__p${counter}`)) {
    counter += 1;
  }
  const candidate = `${root}__p${counter}`;
  usedIds.add(candidate);
  return candidate;
}

export function eraseBrushAlongSegment(
  strokes: AnnotationStroke[],
  fromPoint: NormalizedPoint,
  toPoint: NormalizedPoint,
  eraserSizePx: number,
  pageDims: { width: number; height: number } = { width: 595, height: 842 }
): { remaining: AnnotationStroke[]; removedAny: boolean } {
  const pageW = pageDims.width > 1 ? pageDims.width : 595;
  const pageH = pageDims.height > 1 ? pageDims.height : 842;
  const brushRadiusPx = Math.max(2, eraserSizePx / 2);

  const e0: PxPoint = { x: fromPoint.x * pageW, y: fromPoint.y * pageH };
  const e1: PxPoint = { x: toPoint.x * pageW, y: toPoint.y * pageH };

  let removedAny = false;
  const usedIds = new Set<string>(strokes.map((s) => s.id));
  const remaining: AnnotationStroke[] = [];

  for (const stroke of strokes) {
    if (stroke.points.length === 0) {
      removedAny = true;
      continue;
    }

    const strokeAllowancePx = Math.min(stroke.size * 0.38, 9);
    const effectiveRadiusPx = brushRadiusPx + strokeAllowancePx;

    const pxPoints: PxPoint[] = stroke.points.map((pt) => ({
      x: pt.x * pageW,
      y: pt.y * pageH,
    }));

    if (pxPoints.length === 1 || polylineLengthPx(pxPoints) < 0.5) {
      const p = pxPoints[0];
      if (pointToSegmentDistance(p.x, p.y, e0.x, e0.y, e1.x, e1.y) <= effectiveRadiusPx) {
        removedAny = true;
      } else {
        remaining.push(stroke);
      }
      continue;
    }

    // Fast path: check bounding box of stroke vs brush capsule
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    for (const pt of pxPoints) {
      if (pt.x < minX) minX = pt.x;
      if (pt.y < minY) minY = pt.y;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.y > maxY) maxY = pt.y;
    }
    const minEx = Math.min(e0.x, e1.x) - effectiveRadiusPx;
    const maxEx = Math.max(e0.x, e1.x) + effectiveRadiusPx;
    const minEy = Math.min(e0.y, e1.y) - effectiveRadiusPx;
    const maxEy = Math.max(e0.y, e1.y) + effectiveRadiusPx;
    if (maxX < minEx || minX > maxEx || maxY < minEy || minY > maxEy) {
      remaining.push(stroke);
      continue;
    }

    const chains: PxPoint[][] = [];
    let currentChain: PxPoint[] = [];
    let strokeModified = false;

    for (let i = 0; i < pxPoints.length - 1; i++) {
      const a = pxPoints[i];
      const b = pxPoints[i + 1];
      const pieces = splitSegmentOutsideCapsule(a, b, e0, e1, effectiveRadiusPx);

      if (
        pieces.length === 1 &&
        pieces[0][0] === a &&
        pieces[0][1] === b
      ) {
        if (currentChain.length === 0) {
          currentChain = [a, b];
        } else {
          const last = currentChain[currentChain.length - 1];
          if (Math.hypot(last.x - a.x, last.y - a.y) < 1e-3) {
            currentChain.push(b);
          } else {
            if (currentChain.length >= 2 && polylineLengthPx(currentChain) >= 0.5) {
              chains.push(currentChain);
            }
            currentChain = [a, b];
          }
        }
        continue;
      }

      strokeModified = true;
      if (pieces.length === 0) {
        if (currentChain.length >= 2 && polylineLengthPx(currentChain) >= 0.5) {
          chains.push(currentChain);
        }
        currentChain = [];
        continue;
      }

      for (const [pStart, pEnd] of pieces) {
        if (Math.hypot(pEnd.x - pStart.x, pEnd.y - pStart.y) < 0.25) {
          if (currentChain.length >= 2 && polylineLengthPx(currentChain) >= 0.5) {
            chains.push(currentChain);
          }
          currentChain = [];
          continue;
        }
        if (currentChain.length === 0) {
          currentChain = [pStart, pEnd];
        } else {
          const last = currentChain[currentChain.length - 1];
          if (Math.hypot(last.x - pStart.x, last.y - pStart.y) < 1e-3) {
            currentChain.push(pEnd);
          } else {
            if (currentChain.length >= 2 && polylineLengthPx(currentChain) >= 0.5) {
              chains.push(currentChain);
            }
            currentChain = [pStart, pEnd];
          }
        }
      }
    }

    if (currentChain.length >= 2 && polylineLengthPx(currentChain) >= 0.5) {
      chains.push(currentChain);
    }

    if (!strokeModified) {
      remaining.push(stroke);
      continue;
    }

    removedAny = true;
    chains.forEach((chain, idx) => {
      const normalizedPts = chain.map((pt) => ({
        x: clampNormalized(pt.x / pageW),
        y: clampNormalized(pt.y / pageH),
      }));
      const id = idx === 0 ? stroke.id : allocateSplitStrokeId(stroke.id, usedIds);
      remaining.push({
        ...stroke,
        id,
        points: normalizedPts,
      });
    });
  }

  return { remaining, removedAny };
}

export function cloneAnnotationsMap(map: PaperAnnotationsMap): PaperAnnotationsMap {
  const copy: PaperAnnotationsMap = {};
  for (const [pageKey, list] of Object.entries(map)) {
    const pageNum = Number(pageKey);
    if (!Number.isNaN(pageNum) && Array.isArray(list) && list.length > 0) {
      copy[pageNum] = list.map((s) => ({
        ...s,
        points: s.points.map((pt) => ({ x: pt.x, y: pt.y })),
      }));
    }
  }
  return copy;
}

export function createInitialAnnotationHistory(
  initial: PaperAnnotationsMap = {}
): AnnotationHistoryState {
  return {
    present: cloneAnnotationsMap(initial),
    past: [],
    future: [],
  };
}

export function pushAnnotationHistory(
  state: AnnotationHistoryState,
  nextPresent: PaperAnnotationsMap,
  maxHistory = 40
): AnnotationHistoryState {
  const past = [...state.past, cloneAnnotationsMap(state.present)].slice(-maxHistory);
  return {
    present: cloneAnnotationsMap(nextPresent),
    past,
    future: [],
  };
}

export function undoAnnotationHistory(
  state: AnnotationHistoryState
): AnnotationHistoryState {
  if (state.past.length === 0) return state;
  const previous = state.past[state.past.length - 1];
  return {
    present: cloneAnnotationsMap(previous),
    past: state.past.slice(0, -1),
    future: [cloneAnnotationsMap(state.present), ...state.future].slice(0, 40),
  };
}

export function redoAnnotationHistory(
  state: AnnotationHistoryState
): AnnotationHistoryState {
  if (state.future.length === 0) return state;
  const [next, ...restFuture] = state.future;
  return {
    present: cloneAnnotationsMap(next),
    past: [...state.past, cloneAnnotationsMap(state.present)].slice(-40),
    future: restFuture,
  };
}

export function countTotalStrokes(map: PaperAnnotationsMap): number {
  return Object.values(map).reduce((sum, list) => sum + list.length, 0);
}

export function parseAnnotationsJson(raw: string | null): PaperAnnotationsMap {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const sanitized: PaperAnnotationsMap = {};
    for (const [pageStr, list] of Object.entries(parsed as Record<string, unknown>)) {
      const pageNum = Number(pageStr);
      if (!Number.isInteger(pageNum) || pageNum < 1 || !Array.isArray(list)) continue;
      const validStrokes: AnnotationStroke[] = [];
      for (const item of list) {
        if (!item || typeof item !== 'object') continue;
        const candidate = item as Partial<AnnotationStroke>;
        if (
          typeof candidate.id === 'string' &&
          (candidate.tool === 'pen' || candidate.tool === 'highlighter') &&
          typeof candidate.color === 'string' &&
          typeof candidate.size === 'number' &&
          Array.isArray(candidate.points) &&
          candidate.points.length > 0
        ) {
          const points = candidate.points
            .filter(
              (p): p is NormalizedPoint =>
                Boolean(p) &&
                typeof p.x === 'number' &&
                typeof p.y === 'number' &&
                Number.isFinite(p.x) &&
                Number.isFinite(p.y)
            )
            .map((p) => ({ x: clampNormalized(p.x), y: clampNormalized(p.y) }));
          if (points.length > 0) {
            validStrokes.push({
              id: candidate.id,
              tool: candidate.tool,
              color: candidate.color,
              size: Math.max(1, Math.min(48, candidate.size)),
              points,
            });
          }
        }
      }
      if (validStrokes.length > 0) {
        sanitized[pageNum] = validStrokes;
      }
    }
    return sanitized;
  } catch {
    return {};
  }
}

export function loadPaperAnnotations(storageKey: string): PaperAnnotationsMap {
  if (typeof window === 'undefined') return {};
  try {
    return parseAnnotationsJson(
      window.localStorage.getItem(`${ANNOTATION_STORAGE_PREFIX}${storageKey}`)
    );
  } catch {
    return {};
  }
}

export function savePaperAnnotations(
  storageKey: string,
  annotations: PaperAnnotationsMap
): void {
  if (typeof window === 'undefined') return;
  try {
    const key = `${ANNOTATION_STORAGE_PREFIX}${storageKey}`;
    if (countTotalStrokes(annotations) === 0) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, JSON.stringify(annotations));
    }
  } catch {
    // ignore storage quota errors cleanly
  }
}

export function renderStrokesToCanvas(
  ctx: CanvasRenderingContext2D,
  strokes: AnnotationStroke[],
  widthPx: number,
  heightPx: number,
  scaleFactor = 1
): void {
  for (const stroke of strokes) {
    if (stroke.points.length === 0) continue;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = stroke.color;
    ctx.fillStyle = stroke.color;
    ctx.globalAlpha = stroke.tool === 'highlighter' ? 0.34 : 1;
    const lineWidth = stroke.size * scaleFactor;
    ctx.lineWidth = lineWidth;

    if (stroke.points.length === 1) {
      const pt = stroke.points[0];
      ctx.beginPath();
      ctx.arc(pt.x * widthPx, pt.y * heightPx, Math.max(1, lineWidth / 2), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      continue;
    }

    ctx.beginPath();
    ctx.moveTo(stroke.points[0].x * widthPx, stroke.points[0].y * heightPx);
    for (let i = 1; i < stroke.points.length - 1; i++) {
      const curr = stroke.points[i];
      const next = stroke.points[i + 1];
      const midX = ((curr.x + next.x) / 2) * widthPx;
      const midY = ((curr.y + next.y) / 2) * heightPx;
      ctx.quadraticCurveTo(curr.x * widthPx, curr.y * heightPx, midX, midY);
    }
    const last = stroke.points[stroke.points.length - 1];
    ctx.lineTo(last.x * widthPx, last.y * heightPx);
    ctx.stroke();
    ctx.restore();
  }
}

export function hasPdfHeader(bytes: Uint8Array): boolean {
  if (bytes.length < 5) return false;
  const limit = Math.min(bytes.length - 4, 1024);
  for (let i = 0; i < limit; i++) {
    // Check for ASCII "%PDF-" (0x25, 0x50, 0x44, 0x46, 0x2D)
    if (
      bytes[i] === 0x25 &&
      bytes[i + 1] === 0x50 &&
      bytes[i + 2] === 0x44 &&
      bytes[i + 3] === 0x46 &&
      bytes[i + 4] === 0x2d
    ) {
      return true;
    }
  }
  return false;
}

export interface ScrollThumbMetrics {
  canScroll: boolean;
  thumbHeight: number;
  thumbTop: number;
  progress: number;
}

export function computeScrollThumbMetrics(params: {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
  trackHeight: number;
  minThumbHeight?: number;
}): ScrollThumbMetrics {
  const {
    scrollTop,
    scrollHeight,
    clientHeight,
    trackHeight,
    minThumbHeight = 56,
  } = params;

  const maxScroll = Math.max(0, scrollHeight - clientHeight);
  if (maxScroll <= 1 || trackHeight <= 0 || scrollHeight <= 0) {
    return {
      canScroll: false,
      thumbHeight: Math.max(0, trackHeight),
      thumbTop: 0,
      progress: 0,
    };
  }

  const ratio = Math.min(1, Math.max(0, clientHeight / scrollHeight));
  const rawThumb = Math.round(trackHeight * ratio);
  const thumbHeight = Math.min(trackHeight, Math.max(minThumbHeight, rawThumb));
  const maxThumbTop = Math.max(0, trackHeight - thumbHeight);
  const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));
  const thumbTop = Math.round(progress * maxThumbTop);

  return {
    canScroll: true,
    thumbHeight,
    thumbTop,
    progress,
  };
}

export function computeScrollTopFromTrackY(params: {
  pointerY: number;
  trackTop: number;
  trackHeight: number;
  thumbHeight: number;
  scrollHeight: number;
  clientHeight: number;
  grabOffsetRatio?: number;
}): number {
  const {
    pointerY,
    trackTop,
    trackHeight,
    thumbHeight,
    scrollHeight,
    clientHeight,
    grabOffsetRatio = 0.5,
  } = params;

  const maxScroll = Math.max(0, scrollHeight - clientHeight);
  const availableTrack = Math.max(1, trackHeight - thumbHeight);
  if (maxScroll <= 0) return 0;

  const desiredThumbTop = pointerY - trackTop - thumbHeight * grabOffsetRatio;
  const clampedThumbTop = Math.min(availableTrack, Math.max(0, desiredThumbTop));
  return Math.round((clampedThumbTop / availableTrack) * maxScroll);
}

export function estimateVisiblePage(params: {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
  numPages: number;
}): number {
  const { scrollTop, scrollHeight, clientHeight, numPages } = params;
  if (numPages <= 1 || scrollHeight <= 0) return 1;
  const centerY = scrollTop + clientHeight * 0.35;
  const ratio = Math.min(0.9999, Math.max(0, centerY / scrollHeight));
  return Math.min(numPages, Math.max(1, Math.floor(ratio * numPages) + 1));
}

export function computePinchZoomScale(params: {
  initialZoom: number;
  startDistance: number;
  currentDistance: number;
  minZoom?: number;
  maxZoom?: number;
}): number {
  const {
    initialZoom,
    startDistance,
    currentDistance,
    minZoom = 0.65,
    maxZoom = 2.5,
  } = params;
  if (
    !Number.isFinite(initialZoom) ||
    !Number.isFinite(startDistance) ||
    !Number.isFinite(currentDistance) ||
    startDistance <= 4 ||
    currentDistance <= 0
  ) {
    return Math.min(maxZoom, Math.max(minZoom, initialZoom || 1));
  }
  const raw = initialZoom * (currentDistance / startDistance);
  const clamped = Math.min(maxZoom, Math.max(minZoom, raw));
  return Number(clamped.toFixed(3));
}

export interface StraightLineEndpointResult {
  clientX: number;
  clientY: number;
  angleDeg: number;
  snappedAxisLabel: string | null;
}

const STRAIGHT_LINE_SNAP_TARGETS_DEG = [-180, -135, -90, -45, 0, 45, 90, 135, 180];

function formatStraightLineAxisLabel(deg: number): string {
  if (deg === 0 || deg === 180 || deg === -180) return 'Horizontal 0°';
  if (deg === 90 || deg === -90) return 'Vertical 90°';
  return `Diagonal ${Math.abs(deg) === 135 ? '45°' : `${Math.abs(deg)}°`}`;
}

export function computeStraightLineEndpoint(
  startClientX: number,
  startClientY: number,
  endClientX: number,
  endClientY: number,
  options: {
    snapAngles?: boolean;
    angleSnapToleranceDeg?: number;
    minSnapLengthPx?: number;
  } = {}
): StraightLineEndpointResult {
  const {
    snapAngles = true,
    angleSnapToleranceDeg = 3.5,
    minSnapLengthPx = 14,
  } = options;

  const dx = endClientX - startClientX;
  const dy = endClientY - startClientY;
  const len = Math.hypot(dx, dy);

  if (!Number.isFinite(len) || len < 1) {
    return {
      clientX: endClientX,
      clientY: endClientY,
      angleDeg: 0,
      snappedAxisLabel: null,
    };
  }

  const rawDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

  if (snapAngles && len >= minSnapLengthPx) {
    for (const targetDeg of STRAIGHT_LINE_SNAP_TARGETS_DEG) {
      if (Math.abs(rawDeg - targetDeg) <= angleSnapToleranceDeg) {
        const rad = (targetDeg * Math.PI) / 180;
        return {
          clientX: startClientX + len * Math.cos(rad),
          clientY: startClientY + len * Math.sin(rad),
          angleDeg: targetDeg === -180 ? 180 : targetDeg,
          snappedAxisLabel: formatStraightLineAxisLabel(targetDeg),
        };
      }
    }
  }

  return {
    clientX: endClientX,
    clientY: endClientY,
    angleDeg: Math.round(rawDeg),
    snappedAxisLabel: null,
  };
}

export function isStrokeEligibleForHoldStraighten(
  points: NormalizedPoint[],
  pageDims: { width: number; height: number } = { width: 595, height: 842 }
): boolean {
  if (points.length < 2) return false;
  const pageW = pageDims.width > 1 ? pageDims.width : 595;
  const pageH = pageDims.height > 1 ? pageDims.height : 842;

  const pxPoints = points.map((pt) => ({
    x: pt.x * pageW,
    y: pt.y * pageH,
  }));

  const first = pxPoints[0];
  const last = pxPoints[pxPoints.length - 1];
  const directDist = Math.hypot(last.x - first.x, last.y - first.y);
  if (directDist < 28) return false;

  const pathLen = polylineLengthPx(pxPoints);
  if (pathLen <= 0) return false;

  return directDist / pathLen >= 0.88;
}

export type HoldSnapShapeKind =
  | 'line'
  | 'rectangle'
  | 'triangle'
  | 'diamond'
  | 'polygon'
  | 'arrow'
  | 'root'
  | 'polyline'
  | 'circle'
  | 'oval'
  | 'curve';

export interface HoldSnapResult {
  kind: HoldSnapShapeKind;
  label: string;
  points: NormalizedPoint[];
  angleDeg?: number;
  snappedAxisLabel?: string | null;
}

interface PxPoint {
  x: number;
  y: number;
}

function resamplePolylinePx(points: PxPoint[], targetSpacingPx: number): PxPoint[] {
  if (points.length <= 2) return [...points];
  const totalLen = polylineLengthPx(points);
  if (totalLen <= targetSpacingPx) return [points[0], points[points.length - 1]];

  const steps = Math.max(4, Math.min(180, Math.round(totalLen / targetSpacingPx)));
  const stepLen = totalLen / steps;
  const result: PxPoint[] = [points[0]];

  let segIdx = 0;
  let segStart = points[0];
  let segEnd = points[1];
  let segLen = Math.hypot(segEnd.x - segStart.x, segEnd.y - segStart.y);
  let covered = 0;

  for (let s = 1; s < steps; s++) {
    const target = s * stepLen;
    while (covered + segLen < target && segIdx < points.length - 2) {
      covered += segLen;
      segIdx++;
      segStart = points[segIdx];
      segEnd = points[segIdx + 1];
      segLen = Math.hypot(segEnd.x - segStart.x, segEnd.y - segStart.y);
    }
    const remain = target - covered;
    const t = segLen > 1e-6 ? Math.min(1, Math.max(0, remain / segLen)) : 0;
    result.push({
      x: segStart.x + (segEnd.x - segStart.x) * t,
      y: segStart.y + (segEnd.y - segStart.y) * t,
    });
  }
  result.push(points[points.length - 1]);
  return result;
}

function pointToSegmentDistPx(p: PxPoint, a: PxPoint, b: PxPoint): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq <= 1e-6) return Math.hypot(p.x - a.x, p.y - a.y);
  const t = Math.min(1, Math.max(0, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

function rdpSimplifyPx(points: PxPoint[], epsilon: number): PxPoint[] {
  if (points.length <= 2) return points;
  let maxDist = -1;
  let maxIdx = 0;
  const first = points[0];
  const last = points[points.length - 1];
  for (let i = 1; i < points.length - 1; i++) {
    const d = pointToSegmentDistPx(points[i], first, last);
    if (d > maxDist) {
      maxDist = d;
      maxIdx = i;
    }
  }
  if (maxDist > epsilon) {
    const left = rdpSimplifyPx(points.slice(0, maxIdx + 1), epsilon);
    const right = rdpSimplifyPx(points.slice(maxIdx), epsilon);
    return [...left.slice(0, -1), ...right];
  }
  return [first, last];
}

function catmullRomCentripetal(
  p0: PxPoint,
  p1: PxPoint,
  p2: PxPoint,
  p3: PxPoint,
  samplesPerSegment: number
): PxPoint[] {
  const distPow = (a: PxPoint, b: PxPoint) => Math.max(1e-4, Math.sqrt(Math.hypot(b.x - a.x, b.y - a.y)));
  const t0 = 0;
  const t1 = t0 + distPow(p0, p1);
  const t2 = t1 + distPow(p1, p2);
  const t3 = t2 + distPow(p2, p3);

  const out: PxPoint[] = [];
  for (let s = 0; s < samplesPerSegment; s++) {
    const t = t1 + ((t2 - t1) * s) / samplesPerSegment;
    const lerp = (a: PxPoint, b: PxPoint, ta: number, tb: number): PxPoint => {
      const denom = tb - ta;
      if (Math.abs(denom) < 1e-6) return a;
      const w1 = (tb - t) / denom;
      const w2 = (t - ta) / denom;
      return { x: a.x * w1 + b.x * w2, y: a.y * w1 + b.y * w2 };
    };
    const A1 = lerp(p0, p1, t0, t1);
    const A2 = lerp(p1, p2, t1, t2);
    const A3 = lerp(p2, p3, t2, t3);
    const B1 = lerp(A1, A2, t0, t2);
    const B2 = lerp(A2, A3, t1, t3);
    out.push(lerp(B1, B2, t1, t2));
  }
  return out;
}

/**
 * Emits straight-edged polyline/polygon points with intermediate subdivisions and
 * duplicated interior corner vertices so quadratic midpoint rendering in both
 * Canvas and PDF SVG export preserves crisp 0-radius corners cleanly.
 */
function buildCrispPolygonPointsPx(vertices: PxPoint[], closed: boolean): PxPoint[] {
  if (vertices.length < 2) return [...vertices];
  const verts = closed ? [...vertices, vertices[0]] : [...vertices];
  const out: PxPoint[] = [{ x: verts[0].x, y: verts[0].y }];

  for (let e = 0; e < verts.length - 1; e++) {
    const a = verts[e];
    const b = verts[e + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    if (len < 1e-3) {
      if (e < verts.length - 2) {
        out.push({ x: b.x, y: b.y });
      }
      continue;
    }

    const steps = Math.max(2, Math.min(20, Math.ceil(len / 16)));
    const edgeInset = Math.min(0.12, 2.5 / len);
    const fracs: number[] = [edgeInset];
    for (let s = 1; s < steps; s++) {
      const f = s / steps;
      if (f > edgeInset + 0.02 && f < 1 - edgeInset - 0.02) {
        fracs.push(f);
      }
    }
    fracs.push(1 - edgeInset);

    for (const f of fracs) {
      out.push({
        x: a.x + (b.x - a.x) * f,
        y: a.y + (b.y - a.y) * f,
      });
    }

    out.push({ x: b.x, y: b.y });
    if (e < verts.length - 2) {
      // Duplicate corner vertex so quadratic midpoint stops cleanly at the exact corner
      out.push({ x: b.x, y: b.y });
    }
  }

  return out;
}

function polygonFitStatsPx(
  samples: PxPoint[],
  vertices: PxPoint[],
  closed: boolean
): { rms: number; max: number } {
  if (samples.length === 0 || vertices.length < 2) {
    return { rms: Infinity, max: Infinity };
  }
  const edges: Array<[PxPoint, PxPoint]> = [];
  for (let i = 0; i < vertices.length - 1; i++) {
    edges.push([vertices[i], vertices[i + 1]]);
  }
  if (closed) {
    edges.push([vertices[vertices.length - 1], vertices[0]]);
  }
  let sqSum = 0;
  let max = 0;
  for (const p of samples) {
    let best = Infinity;
    for (const [a, b] of edges) {
      const d = pointToSegmentDistPx(p, a, b);
      if (d < best) best = d;
    }
    sqSum += best * best;
    if (best > max) max = best;
  }
  return {
    rms: Math.sqrt(sqSum / samples.length),
    max,
  };
}

function turnAngleDeg(a: PxPoint, b: PxPoint, c: PxPoint): number {
  const v1x = b.x - a.x;
  const v1y = b.y - a.y;
  const v2x = c.x - b.x;
  const v2y = c.y - b.y;
  const l1 = Math.hypot(v1x, v1y);
  const l2 = Math.hypot(v2x, v2y);
  if (l1 < 1e-4 || l2 < 1e-4) return 0;
  const dot = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (l1 * l2)));
  return (Math.acos(dot) * 180) / Math.PI;
}

function findMonotonicVertexIndicesPx(resampled: PxPoint[], verts: PxPoint[]): number[] {
  const indices: number[] = [];
  let cursor = 0;
  for (const v of verts) {
    let bestIdx = cursor;
    let bestDist = Infinity;
    for (let i = cursor; i < resampled.length; i++) {
      const d = Math.hypot(resampled[i].x - v.x, resampled[i].y - v.y);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
        if (d < 1e-6) break;
      }
    }
    indices.push(bestIdx);
    cursor = bestIdx;
  }
  return indices;
}

function tryFitClosedEllipsePx(
  resampled: PxPoint[],
  bboxW: number,
  bboxH: number,
  directDist: number,
  pathLen: number
): { kind: 'circle' | 'oval'; points: PxPoint[]; rmsPx: number } | null {
  if (resampled.length < 10 || pathLen < 52) return null;
  const maxDim = Math.max(bboxW, bboxH);
  if (maxDim < 20 || Math.min(bboxW, bboxH) < 12) return null;

  // Endpoints must come near each other to indicate a closed loop
  if (directDist > Math.max(30, 0.36 * maxDim)) return null;

  // Compute centroid & verify full angular sweep (>= ~245 deg)
  let sumX = 0;
  let sumY = 0;
  for (const p of resampled) {
    sumX += p.x;
    sumY += p.y;
  }
  const cx0 = sumX / resampled.length;
  const cy0 = sumY / resampled.length;

  let totalAngle = 0;
  let prevAngle = Math.atan2(resampled[0].y - cy0, resampled[0].x - cx0);
  for (let i = 1; i < resampled.length; i++) {
    const a = Math.atan2(resampled[i].y - cy0, resampled[i].x - cx0);
    let diff = a - prevAngle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    totalAngle += diff;
    prevAngle = a;
  }
  if (Math.abs(totalAngle) < 4.25) return null;

  // 2x2 covariance for principal axis orientation
  let cxx = 0;
  let cyy = 0;
  let cxy = 0;
  for (const p of resampled) {
    const dx = p.x - cx0;
    const dy = p.y - cy0;
    cxx += dx * dx;
    cyy += dy * dy;
    cxy += dx * dy;
  }
  let theta = 0.5 * Math.atan2(2 * cxy, cxx - cyy);
  // Snap near-cardinal orientations cleanly to axis-aligned horizontal/vertical
  const degMod90 = (((theta * 180) / Math.PI) % 90 + 90) % 90;
  if (degMod90 < 9 || degMod90 > 81) {
    theta = Math.round((theta * 2) / Math.PI) * (Math.PI / 2);
  }

  const cosT = Math.cos(-theta);
  const sinT = Math.sin(-theta);
  let minU = Infinity;
  let maxU = -Infinity;
  let minV = Infinity;
  let maxV = -Infinity;
  for (const p of resampled) {
    const dx = p.x - cx0;
    const dy = p.y - cy0;
    const u = dx * cosT - dy * sinT;
    const v = dx * sinT + dy * cosT;
    if (u < minU) minU = u;
    if (u > maxU) maxU = u;
    if (v < minV) minV = v;
    if (v > maxV) maxV = v;
  }

  const rx = (maxU - minU) / 2;
  const ry = (maxV - minV) / 2;
  if (rx < 7 || ry < 7) return null;

  const midU = (minU + maxU) / 2;
  const midV = (minV + maxV) / 2;
  const cosBack = Math.cos(theta);
  const sinBack = Math.sin(theta);
  const cx = cx0 + midU * cosBack - midV * sinBack;
  const cy = cy0 + midU * sinBack + midV * cosBack;

  // Verify elliptical fit error across perimeter
  let errSum = 0;
  for (const p of resampled) {
    const dx = p.x - cx;
    const dy = p.y - cy;
    const u = dx * cosT - dy * sinT;
    const v = dx * sinT + dy * cosT;
    const normR = Math.hypot(u / rx, v / ry);
    errSum += Math.abs(normR - 1);
  }
  const meanErr = errSum / resampled.length;
  if (meanErr > 0.24) return null;

  const aspect = Math.min(rx, ry) / Math.max(rx, ry);
  const isCircle = aspect >= 0.8;
  const finalRx = isCircle ? (rx + ry) / 2 : rx;
  const finalRy = isCircle ? (rx + ry) / 2 : ry;

  // Generate 58 smooth points closing cleanly across the quadratic midpoint seam
  const segments = 56;
  const points: PxPoint[] = [];
  for (let i = 0; i <= segments + 1; i++) {
    const a = (i / segments) * Math.PI * 2;
    const u = finalRx * Math.cos(a);
    const v = finalRy * Math.sin(a);
    points.push({
      x: cx + u * cosBack - v * sinBack,
      y: cy + u * sinBack + v * cosBack,
    });
  }

  const rmsPx = polylineDistanceStats(resampled, points).rms;

  return {
    kind: isCircle ? 'circle' : 'oval',
    points,
    rmsPx,
  };
}

function tryFitClosedPolygonPx(
  resampled: PxPoint[],
  bboxW: number,
  bboxH: number,
  directDist: number,
  pathLen: number,
  ellipseRmsPx: number | null
): {
  kind: 'rectangle' | 'triangle' | 'diamond' | 'polygon';
  label: string;
  points: PxPoint[];
} | null {
  if (resampled.length < 8 || pathLen < 48) return null;
  const maxDim = Math.max(bboxW, bboxH);
  const minDim = Math.min(bboxW, bboxH);
  if (maxDim < 20 || minDim < 12) return null;
  if (directDist > Math.max(36, 0.42 * maxDim)) return null;

  let sumX = 0;
  let sumY = 0;
  for (const p of resampled) {
    sumX += p.x;
    sumY += p.y;
  }
  const cx0 = sumX / resampled.length;
  const cy0 = sumY / resampled.length;

  let totalAngle = 0;
  let prevAngle = Math.atan2(resampled[0].y - cy0, resampled[0].x - cx0);
  for (let i = 1; i < resampled.length; i++) {
    const a = Math.atan2(resampled[i].y - cy0, resampled[i].x - cx0);
    let diff = a - prevAngle;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    totalAngle += diff;
    prevAngle = a;
  }
  if (Math.abs(totalAngle) < 4.1) return null;

  // Start cyclic RDP at the point farthest from centroid (always sits on a real corner!)
  let farthestIdx = 0;
  let farthestDistSq = -1;
  for (let i = 0; i < resampled.length; i++) {
    const dSq = (resampled[i].x - cx0) ** 2 + (resampled[i].y - cy0) ** 2;
    if (dSq > farthestDistSq) {
      farthestDistSq = dSq;
      farthestIdx = i;
    }
  }
  const loop = [
    ...resampled.slice(farthestIdx),
    ...resampled.slice(0, farthestIdx + 1),
  ];

  const rdpEps = Math.max(7.5, Math.min(18, 0.052 * maxDim));
  const simplified = rdpSimplifyPx(loop, rdpEps);
  let verts = simplified.slice(0, -1);

  // Merge tiny edges cyclically
  const minEdgeLen = Math.max(13, 0.1 * maxDim);
  let changed = true;
  while (changed && verts.length >= 3) {
    changed = false;
    for (let i = 0; i < verts.length; i++) {
      const next = (i + 1) % verts.length;
      if (Math.hypot(verts[next].x - verts[i].x, verts[next].y - verts[i].y) < minEdgeLen) {
        verts.splice(next, 1);
        changed = true;
        break;
      }
    }
  }

  // Merge nearly collinear corners cyclically (< 26deg bend)
  changed = true;
  while (changed && verts.length >= 4) {
    changed = false;
    for (let i = 0; i < verts.length; i++) {
      const prev = verts[(i - 1 + verts.length) % verts.length];
      const curr = verts[i];
      const next = verts[(i + 1) % verts.length];
      if (turnAngleDeg(prev, curr, next) < 26) {
        verts.splice(i, 1);
        changed = true;
        break;
      }
    }
  }

  if (verts.length < 3 || verts.length > 6) return null;

  // Ensure every side is genuinely substantial
  for (let i = 0; i < verts.length; i++) {
    const a = verts[i];
    const b = verts[(i + 1) % verts.length];
    if (Math.hypot(b.x - a.x, b.y - a.y) < Math.max(14, 0.13 * maxDim)) {
      return null;
    }
  }

  const rawPolyStats = polygonFitStatsPx(resampled, verts, true);
  if (
    rawPolyStats.rms > Math.max(7.5, 0.058 * maxDim) ||
    rawPolyStats.max > Math.max(18, 0.14 * maxDim)
  ) {
    return null;
  }

  // If a rounded ellipse fits tighter than the polygon, prefer circle/oval
  if (ellipseRmsPx !== null && ellipseRmsPx < rawPolyStats.rms * 0.92) {
    return null;
  }

  // 1) Triangle (3 corners)
  if (verts.length === 3) {
    const tri = verts.map((v) => ({ ...v }));
    const snapSin = Math.sin((7 * Math.PI) / 180);
    for (let i = 0; i < 3; i++) {
      const a = tri[i];
      const b = tri[(i + 1) % 3];
      const len = Math.hypot(b.x - a.x, b.y - a.y);
      if (len < 1e-3) continue;
      if (Math.abs(b.y - a.y) / len <= snapSin) {
        const avgY = (a.y + b.y) / 2;
        a.y = avgY;
        b.y = avgY;
      } else if (Math.abs(b.x - a.x) / len <= snapSin) {
        const avgX = (a.x + b.x) / 2;
        a.x = avgX;
        b.x = avgX;
      }
    }
    return {
      kind: 'triangle',
      label: 'Triangle',
      points: buildCrispPolygonPointsPx(tri, true),
    };
  }

  // 2) Quadrilateral (4 corners): Diamond (cardinal diagonals) vs Rectangle/Square vs General Quad
  if (verts.length === 4) {
    // Check symmetric axis-aligned Diamond (top, right, bottom, left near bbox axes with diagonal edges)
    const minX = Math.min(...resampled.map((p) => p.x));
    const maxX = Math.max(...resampled.map((p) => p.x));
    const minY = Math.min(...resampled.map((p) => p.y));
    const maxY = Math.max(...resampled.map((p) => p.y));
    const midX = (minX + maxX) / 2;
    const midY = (minY + maxY) / 2;
    const topV = verts.reduce((a, b) => (a.y < b.y ? a : b));
    const botV = verts.reduce((a, b) => (a.y > b.y ? a : b));
    const leftV = verts.reduce((a, b) => (a.x < b.x ? a : b));
    const rightV = verts.reduce((a, b) => (a.x > b.x ? a : b));
    if (
      new Set([topV, botV, leftV, rightV]).size === 4 &&
      Math.abs(topV.x - midX) <= Math.max(12, 0.16 * bboxW) &&
      Math.abs(botV.x - midX) <= Math.max(12, 0.16 * bboxW) &&
      Math.abs(leftV.y - midY) <= Math.max(12, 0.16 * bboxH) &&
      Math.abs(rightV.y - midY) <= Math.max(12, 0.16 * bboxH)
    ) {
      const diamondCorners: PxPoint[] = [
        { x: midX, y: minY },
        { x: maxX, y: midY },
        { x: midX, y: maxY },
        { x: minX, y: midY },
      ];
      const dStats = polygonFitStatsPx(resampled, diamondCorners, true);
      if (dStats.rms <= Math.max(8, 0.065 * maxDim)) {
        return {
          kind: 'diamond',
          label: 'Diamond',
          points: buildCrispPolygonPointsPx(diamondCorners, true),
        };
      }
    }

    let isRightAngledQuad = true;
    for (let i = 0; i < 4; i++) {
      const prev = verts[(i + 3) % 4];
      const curr = verts[i];
      const next = verts[(i + 1) % 4];
      const turn = turnAngleDeg(prev, curr, next);
      if (turn < 62 || turn > 118) {
        isRightAngledQuad = false;
      }
    }

    if (isRightAngledQuad) {
      // Dominant edge orientation using circular 4*angle average mod 90deg
      let sumCos = 0;
      let sumSin = 0;
      for (let i = 0; i < 4; i++) {
        const a = verts[i];
        const b = verts[(i + 1) % 4];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy);
        const edgeAngle = Math.atan2(dy, dx);
        sumCos += len * Math.cos(4 * edgeAngle);
        sumSin += len * Math.sin(4 * edgeAngle);
      }
      let theta = 0.25 * Math.atan2(sumSin, sumCos);
      const degMod90 = (((theta * 180) / Math.PI) % 90 + 90) % 90;
      if (degMod90 < 12 || degMod90 > 78) {
        theta = 0;
      }

      const cosT = Math.cos(-theta);
      const sinT = Math.sin(-theta);
      let minU = Infinity;
      let maxU = -Infinity;
      let minV = Infinity;
      let maxV = -Infinity;
      for (const p of resampled) {
        const u = (p.x - cx0) * cosT - (p.y - cy0) * sinT;
        const v = (p.x - cx0) * sinT + (p.y - cy0) * cosT;
        if (u < minU) minU = u;
        if (u > maxU) maxU = u;
        if (v < minV) minV = v;
        if (v > maxV) maxV = v;
      }
      const w = maxU - minU;
      const h = maxV - minV;
      if (w >= 12 && h >= 12) {
        const aspect = Math.min(w, h) / Math.max(w, h);
        const isSquare = aspect >= 0.87;
        const finalW = isSquare ? (w + h) / 2 : w;
        const finalH = isSquare ? (w + h) / 2 : h;
        const midU = (minU + maxU) / 2;
        const midV = (minV + maxV) / 2;
        const cosBack = Math.cos(theta);
        const sinBack = Math.sin(theta);
        const toWorld = (u: number, v: number): PxPoint => ({
          x: cx0 + u * cosBack - v * sinBack,
          y: cy0 + u * sinBack + v * cosBack,
        });
        const hw = finalW / 2;
        const hh = finalH / 2;
        const rectCorners = [
          toWorld(midU - hw, midV - hh),
          toWorld(midU + hw, midV - hh),
          toWorld(midU + hw, midV + hh),
          toWorld(midU - hw, midV + hh),
        ];
        const rectStats = polygonFitStatsPx(resampled, rectCorners, true);
        if (
          rectStats.rms <= Math.max(8.5, 0.068 * maxDim) &&
          rectStats.max <= Math.max(20, 0.16 * maxDim) &&
          (ellipseRmsPx === null || rectStats.rms <= ellipseRmsPx * 1.05)
        ) {
          return {
            kind: 'rectangle',
            label: isSquare ? 'Square' : 'Rectangle',
            points: buildCrispPolygonPointsPx(rectCorners, true),
          };
        }
      }
    }

    if (rawPolyStats.rms <= Math.max(6.5, 0.05 * maxDim)) {
      return {
        kind: 'polygon',
        label: 'Quadrilateral',
        points: buildCrispPolygonPointsPx(verts, true),
      };
    }
    return null;
  }

  // 3) Pentagon / Hexagon (5-6 straight sides)
  if (rawPolyStats.rms <= Math.max(6.5, 0.05 * maxDim)) {
    return {
      kind: 'polygon',
      label: verts.length === 5 ? 'Pentagon' : 'Hexagon',
      points: buildCrispPolygonPointsPx(verts, true),
    };
  }

  return null;
}

function tryFitSquareRootPx(
  resampled: PxPoint[],
  bboxW: number,
  bboxH: number,
  scale: number
): { points: PxPoint[] } | null {
  if (resampled.length < 6 || bboxW < 24 || bboxH < 14) return null;

  const rdpEps = Math.max(5.5, Math.min(14, 0.042 * scale));
  let verts = rdpSimplifyPx(resampled, rdpEps);
  if (verts.length < 4 || verts.length > 5) return null;

  // Optionally absorb a small left horizontal hook (e.g. `¯\_/¯`) into clean tick start
  if (verts.length === 5) {
    const [h0, h1, v, apex, barEnd] = verts;
    const hookLen = Math.hypot(h1.x - h0.x, h1.y - h0.y);
    const upLen = Math.hypot(apex.x - v.x, apex.y - v.y);
    const isLeftHook =
      hookLen <= 0.45 * upLen &&
      h1.x >= h0.x - 4 &&
      Math.abs(h1.y - h0.y) <= Math.max(8, 0.45 * Math.abs(h1.x - h0.x)) &&
      v.y - h1.y > 6;
    if (!isLeftHook) return null;
    // Keep horizontal hook snapped flat and rest as standard √
    verts = [
      { x: h0.x, y: h1.y },
      h1,
      v,
      apex,
      { x: barEnd.x, y: apex.y },
    ];
    const stats = polygonFitStatsPx(resampled, verts, false);
    if (stats.rms > Math.max(7, 0.055 * scale) || stats.max > Math.max(16, 0.13 * scale)) {
      return null;
    }
    if (barEnd.x - apex.x < Math.max(14, 0.3 * upLen) || apex.y - v.y > -12) {
      return null;
    }
    return {
      points: buildCrispPolygonPointsPx(verts, false),
    };
  }

  // Standard 3-segment square root √: [p0 (tick top-left), p1 (valley), p2 (apex), p3 (bar end)]
  const [p0, p1, p2, p3] = verts;
  const dx1 = p1.x - p0.x;
  const dy1 = p1.y - p0.y;
  const len1 = Math.hypot(dx1, dy1);
  const dx2 = p2.x - p1.x;
  const dy2 = p2.y - p1.y;
  const len2 = Math.hypot(dx2, dy2);
  const dx3 = p3.x - p2.x;
  const dy3 = p3.y - p2.y;

  const tickDownRight = dy1 > 5 && len1 >= 7 && dx1 >= -0.35 * len1;
  const steepUpRight =
    dy2 < -14 &&
    dx2 > 2 &&
    Math.abs(dy2) >= 1.15 * Math.abs(dy1) &&
    p2.y <= p0.y + 8;
  const topBarRight =
    dx3 >= Math.max(16, 0.32 * len2) &&
    Math.abs(dy3) <= Math.max(10, 0.38 * dx3);

  if (!tickDownRight || !steepUpRight || !topBarRight) return null;

  // Verify every point sits close to the 3 straight segments
  const idx = findMonotonicVertexIndicesPx(resampled, verts);
  for (let s = 0; s < 3; s++) {
    const segPts = resampled.slice(idx[s], idx[s + 1] + 1);
    const segLen = Math.hypot(verts[s + 1].x - verts[s].x, verts[s + 1].y - verts[s].y);
    if (segPts.length >= 2 && segLen > 1) {
      let maxDev = 0;
      for (const p of segPts) {
        const d = pointToSegmentDistPx(p, verts[s], verts[s + 1]);
        if (d > maxDev) maxDev = d;
      }
      if (maxDev > Math.max(11, 0.16 * segLen)) return null;
    }
  }

  const barY = p2.y * 0.75 + p3.y * 0.25;
  const snappedRootVerts: PxPoint[] = [
    p0,
    p1,
    { x: p2.x, y: barY },
    { x: p3.x, y: barY },
  ];

  const stats = polygonFitStatsPx(resampled, snappedRootVerts, false);
  if (stats.rms > Math.max(7, 0.055 * scale) || stats.max > Math.max(16, 0.13 * scale)) {
    return null;
  }

  return {
    points: buildCrispPolygonPointsPx(snappedRootVerts, false),
  };
}

function tryFitArrowPx(
  pxPoints: PxPoint[],
  resampled: PxPoint[],
  startClient: PxPoint
): { points: PxPoint[]; angleDeg: number; snappedAxisLabel: string | null } | null {
  if (resampled.length < 7) return null;
  const start = pxPoints[0];

  // Locate overall max distance from start, then find the FIRST peak near that tip
  // so 1-stroke arrows that retrace `tip -> barb1 -> tip -> barb2` keep a clean shaft slice
  let maxStartDist = 0;
  for (let i = 1; i < resampled.length; i++) {
    const d = Math.hypot(resampled[i].x - start.x, resampled[i].y - start.y);
    if (d > maxStartDist) {
      maxStartDist = d;
    }
  }
  if (maxStartDist < 34) return null;

  let tipIdx = 0;
  let peakDist = 0;
  let enteredTipZone = false;
  for (let i = 1; i < resampled.length; i++) {
    const d = Math.hypot(resampled[i].x - start.x, resampled[i].y - start.y);
    if (d >= maxStartDist - 7) {
      enteredTipZone = true;
    }
    if (d >= peakDist) {
      peakDist = d;
      tipIdx = i;
    } else if (enteredTipZone && d < peakDist - 3) {
      break;
    }
  }
  if (tipIdx < 4 || tipIdx >= resampled.length - 2) return null;

  const tip = resampled[tipIdx];
  const tipDist = Math.hypot(tip.x - start.x, tip.y - start.y);
  const shaftSlice = resampled.slice(0, tipIdx + 1);
  const shaftPathLen = polylineLengthPx(shaftSlice);
  if (shaftPathLen <= 0 || tipDist / shaftPathLen < 0.94) return null;

  let maxShaftDev = 0;
  for (const p of shaftSlice) {
    const d = pointToSegmentDistPx(p, start, tip);
    if (d > maxShaftDev) maxShaftDev = d;
  }
  if (maxShaftDev > Math.max(7.5, 0.045 * tipDist)) return null;

  // Tail after tip must stay near tip (arrowhead barbs) and pull backward from tip
  const headSlice = resampled.slice(tipIdx);
  const shaftUx = (tip.x - start.x) / tipDist;
  const shaftUy = (tip.y - start.y) / tipDist;
  let maxHeadRadius = 0;
  let hasBackBarb = false;
  for (const p of headSlice) {
    const vx = p.x - tip.x;
    const vy = p.y - tip.y;
    const r = Math.hypot(vx, vy);
    if (r > maxHeadRadius) maxHeadRadius = r;
    const alongBack = -(vx * shaftUx + vy * shaftUy);
    const perp = Math.abs(-vx * shaftUy + vy * shaftUx);
    if (r >= 8 && alongBack >= 4 && perp >= 3) {
      hasBackBarb = true;
    }
  }

  if (
    !hasBackBarb ||
    maxHeadRadius < 8 ||
    maxHeadRadius > Math.max(36, 0.42 * tipDist)
  ) {
    return null;
  }

  const endClientGuess = {
    x: startClient.x + (tip.x - start.x),
    y: startClient.y + (tip.y - start.y),
  };
  const snappedLine = computeStraightLineEndpoint(
    startClient.x,
    startClient.y,
    endClientGuess.x,
    endClientGuess.y,
    { snapAngles: true }
  );
  const snappedTip: PxPoint = {
    x: start.x + (snappedLine.clientX - startClient.x),
    y: start.y + (snappedLine.clientY - startClient.y),
  };
  const snappedLen = Math.hypot(snappedTip.x - start.x, snappedTip.y - start.y);
  const ux = (snappedTip.x - start.x) / snappedLen;
  const uy = (snappedTip.y - start.y) / snappedLen;
  const barbLen = Math.max(10, Math.min(24, Math.min(maxHeadRadius * 0.9, 0.28 * snappedLen)));
  const wingAngle = (32 * Math.PI) / 180;
  const cosA = Math.cos(wingAngle);
  const sinA = Math.sin(wingAngle);

  const barb1: PxPoint = {
    x: snappedTip.x - barbLen * (ux * cosA - uy * sinA),
    y: snappedTip.y - barbLen * (ux * sinA + uy * cosA),
  };
  const barb2: PxPoint = {
    x: snappedTip.x - barbLen * (ux * cosA + uy * sinA),
    y: snappedTip.y - barbLen * (-ux * sinA + uy * cosA),
  };

  return {
    points: buildCrispPolygonPointsPx([start, snappedTip, barb1, snappedTip, barb2], false),
    angleDeg: snappedLine.angleDeg,
    snappedAxisLabel: snappedLine.snappedAxisLabel,
  };
}

function tryFitOpenPolylinePx(
  resampled: PxPoint[],
  directDist: number,
  bboxW: number,
  bboxH: number,
  scale: number
): { label: string; points: PxPoint[] } | null {
  const maxDim = Math.max(bboxW, bboxH);
  if (resampled.length < 6 || directDist <= Math.max(24, 0.28 * maxDim)) return null;

  const rdpEps = Math.max(6.5, Math.min(15, 0.045 * scale));
  const verts = rdpSimplifyPx(resampled, rdpEps);
  if (verts.length < 3 || verts.length > 7) return null;

  // Verify every corner bends sharply (>= 40deg) and every segment is genuinely straight
  const indices = findMonotonicVertexIndicesPx(resampled, verts);
  const minSegLen = Math.max(18, 0.13 * scale);
  let hasRightAngle = false;

  for (let i = 0; i < verts.length - 1; i++) {
    const a = verts[i];
    const b = verts[i + 1];
    const segLen = Math.hypot(b.x - a.x, b.y - a.y);
    if (segLen < minSegLen) return null;

    const segSlice = resampled.slice(indices[i], indices[i + 1] + 1);
    const subArcLen = polylineLengthPx(segSlice);
    if (subArcLen <= 0 || segLen / subArcLen < 0.94) return null;

    let sqSum = 0;
    let maxDev = 0;
    for (const p of segSlice) {
      const d = pointToSegmentDistPx(p, a, b);
      sqSum += d * d;
      if (d > maxDev) maxDev = d;
    }
    const segRms = Math.sqrt(sqSum / Math.max(1, segSlice.length));
    if (segRms > Math.max(4.2, 0.032 * segLen) || maxDev > Math.max(9.5, 0.075 * segLen)) {
      return null;
    }
  }

  for (let i = 1; i < verts.length - 1; i++) {
    const turn = turnAngleDeg(verts[i - 1], verts[i], verts[i + 1]);
    if (turn < 40) return null;
    if (verts.length === 3 && turn < 48) return null;
    if (turn >= 76 && turn <= 104) hasRightAngle = true;
  }

  // Snap near-cardinal (+/-8 deg) legs so L-axes & step polylines align cleanly
  const snappedVerts = verts.map((v) => ({ ...v }));
  const snapSin = Math.sin((8 * Math.PI) / 180);
  for (let i = 0; i < snappedVerts.length - 1; i++) {
    const a = snappedVerts[i];
    const b = snappedVerts[i + 1];
    const len = Math.hypot(b.x - a.x, b.y - a.y);
    if (len < 1e-3) continue;
    if (Math.abs(b.y - a.y) / len <= snapSin) {
      const avgY = (a.y + b.y) / 2;
      a.y = avgY;
      b.y = avgY;
    } else if (Math.abs(b.x - a.x) / len <= snapSin) {
      const avgX = (a.x + b.x) / 2;
      a.x = avgX;
      b.x = avgX;
    }
  }

  const label =
    snappedVerts.length === 3 && hasRightAngle ? 'Right-angle L' : 'Polyline';

  return {
    label,
    points: buildCrispPolygonPointsPx(snappedVerts, false),
  };
}

/**
 * Classifies and smooths a held hand-drawn stroke in Samsung Notes S-Pen style:
 * 1) Closed shapes -> Triangle / Square / Rectangle / Diamond / Polygon OR Circle / Oval
 * 2) Open straight / angular math shapes -> Arrow, Straight line, Square root √, Polyline / L-axes
 * 3) Open curved paths -> Smooth Quadratic/Cubic Bezier or Catmull-Rom spline
 */
export function snapStrokeOnHold(params: {
  points: NormalizedPoint[];
  pageDims: { width: number; height: number };
  startClient: { x: number; y: number };
  endClient: { x: number; y: number };
  toNormalizedPoint: (pxPoint: PxPoint) => NormalizedPoint;
}): HoldSnapResult | null {
  const { points, pageDims, startClient, endClient, toNormalizedPoint } = params;
  if (points.length < 3) return null;

  const pageW = pageDims.width > 1 ? pageDims.width : 595;
  const pageH = pageDims.height > 1 ? pageDims.height : 842;

  const pxPoints: PxPoint[] = points.map((pt) => ({
    x: pt.x * pageW,
    y: pt.y * pageH,
  }));

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of pxPoints) {
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  }
  const bboxW = maxX - minX;
  const bboxH = maxY - minY;
  const pathLen = polylineLengthPx(pxPoints);
  const first = pxPoints[0];
  const last = pxPoints[pxPoints.length - 1];
  const directDist = Math.hypot(last.x - first.x, last.y - first.y);

  if (pathLen < 24) return null;

  const resampled = resamplePolylinePx(pxPoints, 6);

  // 1) Closed shapes: compete Circle/Oval vs Triangle/Rectangle/Square/Diamond/Polygon
  const ellipseFit = tryFitClosedEllipsePx(resampled, bboxW, bboxH, directDist, pathLen);
  const polygonFit = tryFitClosedPolygonPx(
    resampled,
    bboxW,
    bboxH,
    directDist,
    pathLen,
    ellipseFit ? ellipseFit.rmsPx : null
  );

  if (polygonFit) {
    return {
      kind: polygonFit.kind,
      label: polygonFit.label,
      points: polygonFit.points.map(toNormalizedPoint),
    };
  }

  if (ellipseFit) {
    return {
      kind: ellipseFit.kind,
      label: ellipseFit.kind === 'circle' ? 'Circle' : 'Oval',
      points: ellipseFit.points.map(toNormalizedPoint),
    };
  }

  // 2) Arrow (straight shaft + V arrowhead)
  const arrowFit = tryFitArrowPx(pxPoints, resampled, startClient);
  if (arrowFit) {
    return {
      kind: 'arrow',
      label: arrowFit.snappedAxisLabel ? `Arrow (${arrowFit.snappedAxisLabel})` : 'Arrow',
      points: arrowFit.points.map(toNormalizedPoint),
      angleDeg: arrowFit.angleDeg,
      snappedAxisLabel: arrowFit.snappedAxisLabel,
    };
  }

  // 3) Try Straight Line (tight perpendicular tolerance so intentional gentle curves stay curves)
  let maxPerpDev = 0;
  for (const p of pxPoints) {
    const d = pointToSegmentDistPx(p, first, last);
    if (d > maxPerpDev) maxPerpDev = d;
  }
  const isStraight =
    directDist >= 26 &&
    directDist / pathLen >= 0.945 &&
    maxPerpDev <= Math.max(8, 0.045 * directDist);

  if (isStraight) {
    const snapped = computeStraightLineEndpoint(
      startClient.x,
      startClient.y,
      endClient.x,
      endClient.y,
      { snapAngles: true }
    );
    const startNorm = points[0];
    // Convert straight-line endpoint into page coordinates relative to current start/end offset
    const endPx = {
      x: first.x + (snapped.clientX - startClient.x),
      y: first.y + (snapped.clientY - startClient.y),
    };
    return {
      kind: 'line',
      label: snapped.snappedAxisLabel
        ? `Straight line (${snapped.snappedAxisLabel})`
        : 'Straight line',
      points: [startNorm, toNormalizedPoint(endPx)],
      angleDeg: snapped.angleDeg,
      snappedAxisLabel: snapped.snappedAxisLabel,
    };
  }

  const bboxDiag = Math.hypot(bboxW, bboxH);
  const scale = Math.max(bboxDiag, directDist);

  // 4) Math Square Root symbol (√)
  const rootFit = tryFitSquareRootPx(resampled, bboxW, bboxH, scale);
  if (rootFit) {
    return {
      kind: 'root',
      label: 'Square root √',
      points: rootFit.points.map(toNormalizedPoint),
    };
  }

  // 5) Open angular polyline (L-corner / coordinate axes / V / Z-step)
  const polylineFit = tryFitOpenPolylinePx(resampled, directDist, bboxW, bboxH, scale);
  if (polylineFit) {
    return {
      kind: 'polyline',
      label: polylineFit.label,
      points: polylineFit.points.map(toNormalizedPoint),
    };
  }

  // 6) Smooth Open Curve (parabola, arc, cubic S-curve, wave — Samsung Notes Bezier fitting)
  const denseCurve = resamplePolylinePx(pxPoints, 4);
  let smoothed = [...denseCurve];
  const taubinLambda = 0.5;
  const taubinMu = -0.51;
  for (let pass = 0; pass < 32; pass++) {
    const shrink: PxPoint[] = [smoothed[0]];
    for (let i = 1; i < smoothed.length - 1; i++) {
      const avgX = 0.5 * (smoothed[i - 1].x + smoothed[i + 1].x);
      const avgY = 0.5 * (smoothed[i - 1].y + smoothed[i + 1].y);
      shrink.push({
        x: smoothed[i].x + taubinLambda * (avgX - smoothed[i].x),
        y: smoothed[i].y + taubinLambda * (avgY - smoothed[i].y),
      });
    }
    shrink.push(smoothed[smoothed.length - 1]);

    const inflate: PxPoint[] = [shrink[0]];
    for (let i = 1; i < shrink.length - 1; i++) {
      const avgX = 0.5 * (shrink[i - 1].x + shrink[i + 1].x);
      const avgY = 0.5 * (shrink[i - 1].y + shrink[i + 1].y);
      inflate.push({
        x: shrink[i].x + taubinMu * (avgX - shrink[i].x),
        y: shrink[i].y + taubinMu * (avgY - shrink[i].y),
      });
    }
    inflate.push(shrink[shrink.length - 1]);
    smoothed = inflate;
  }

  const analyticPoints = fitAnalyticSmoothCurvePx(smoothed, pxPoints, scale);
  if (analyticPoints) {
    return {
      kind: 'curve',
      label: 'Smooth curve',
      points: analyticPoints.map(toNormalizedPoint),
    };
  }

  // Fallback for multi-wave curves (2+ oscillations): heavy Taubin + clean RDP + Catmull-Rom
  for (let pass = 0; pass < 8; pass++) {
    const shrink: PxPoint[] = [smoothed[0]];
    for (let i = 1; i < smoothed.length - 1; i++) {
      const avgX = 0.5 * (smoothed[i - 1].x + smoothed[i + 1].x);
      const avgY = 0.5 * (smoothed[i - 1].y + smoothed[i + 1].y);
      shrink.push({
        x: smoothed[i].x + taubinLambda * (avgX - smoothed[i].x),
        y: smoothed[i].y + taubinLambda * (avgY - smoothed[i].y),
      });
    }
    shrink.push(smoothed[smoothed.length - 1]);

    const inflate: PxPoint[] = [shrink[0]];
    for (let i = 1; i < shrink.length - 1; i++) {
      const avgX = 0.5 * (shrink[i - 1].x + shrink[i + 1].x);
      const avgY = 0.5 * (shrink[i - 1].y + shrink[i + 1].y);
      inflate.push({
        x: shrink[i].x + taubinMu * (avgX - shrink[i].x),
        y: shrink[i].y + taubinMu * (avgY - shrink[i].y),
      });
    }
    inflate.push(shrink[shrink.length - 1]);
    smoothed = inflate;
  }

  const epsilon = Math.max(9, Math.min(26, 0.058 * scale));
  let knots = rdpSimplifyPx(smoothed, epsilon);
  if (knots.length < 3 && smoothed.length >= 3) {
    knots = [smoothed[0], smoothed[Math.floor(smoothed.length / 2)], smoothed[smoothed.length - 1]];
  }

  const splinePx: PxPoint[] = [];
  for (let i = 0; i < knots.length - 1; i++) {
    const p1 = knots[i];
    const p2 = knots[i + 1];
    const p0 =
      i > 0
        ? knots[i - 1]
        : { x: 2 * p1.x - p2.x, y: 2 * p1.y - p2.y };
    const p3 =
      i + 2 < knots.length
        ? knots[i + 2]
        : { x: 2 * p2.x - p1.x, y: 2 * p2.y - p1.y };
    splinePx.push(...catmullRomCentripetal(p0, p1, p2, p3, 16));
  }
  splinePx.push(knots[knots.length - 1]);

  return {
    kind: 'curve',
    label: 'Smooth curve',
    points: splinePx.map(toNormalizedPoint),
  };
}

function polylineDistanceStats(
  samples: PxPoint[],
  targetPolyline: PxPoint[]
): { rms: number; max: number } {
  if (samples.length === 0 || targetPolyline.length < 2) {
    return { rms: Infinity, max: Infinity };
  }
  let sqSum = 0;
  let max = 0;
  for (const p of samples) {
    let best = Infinity;
    for (let i = 0; i < targetPolyline.length - 1; i++) {
      const d = pointToSegmentDistPx(p, targetPolyline[i], targetPolyline[i + 1]);
      if (d < best) best = d;
    }
    sqSum += best * best;
    if (best > max) max = best;
  }
  return {
    rms: Math.sqrt(sqSum / samples.length),
    max,
  };
}

function fitAnalyticSmoothCurvePx(
  smoothed: PxPoint[],
  rawPx: PxPoint[],
  scale: number
): PxPoint[] | null {
  if (smoothed.length < 4) return null;
  const p0 = smoothed[0];
  const pEnd = smoothed[smoothed.length - 1];

  // Arc-length parameterization along smoothed points
  const cumLen: number[] = [0];
  for (let i = 1; i < smoothed.length; i++) {
    cumLen.push(
      cumLen[i - 1] + Math.hypot(smoothed[i].x - smoothed[i - 1].x, smoothed[i].y - smoothed[i - 1].y)
    );
  }
  const totalLen = cumLen[cumLen.length - 1];
  if (totalLen < 12) return null;
  const ts = cumLen.map((l) => l / totalLen);

  // Detect whether the curve crosses the chord cleanly (S-curve vs single arch)
  const chordDx = pEnd.x - p0.x;
  const chordDy = pEnd.y - p0.y;
  const chordLen = Math.hypot(chordDx, chordDy);
  let maxPosOffset = 0;
  let maxNegOffset = 0;
  if (chordLen > 8) {
    const ux = chordDx / chordLen;
    const uy = chordDy / chordLen;
    for (const p of smoothed) {
      const signed = (p.x - p0.x) * -uy + (p.y - p0.y) * ux;
      if (signed > maxPosOffset) maxPosOffset = signed;
      if (signed < -maxNegOffset) maxNegOffset = -signed;
    }
  }
  const isTwoSidedS =
    maxPosOffset > Math.max(8, 0.045 * scale) &&
    maxNegOffset > Math.max(8, 0.045 * scale);

  // 1) Pure Single-Arch Quadratic Bezier (parabola, arc, bowl, C-curve)
  if (!isTwoSidedS) {
    let wSum = 0;
    let rxSum = 0;
    let rySum = 0;
    for (let i = 1; i < smoothed.length - 1; i++) {
      const t = ts[i];
      const oneMinusT = 1 - t;
      const w = 2 * oneMinusT * t;
      const rx = smoothed[i].x - oneMinusT * oneMinusT * p0.x - t * t * pEnd.x;
      const ry = smoothed[i].y - oneMinusT * oneMinusT * p0.y - t * t * pEnd.y;
      wSum += w * w;
      rxSum += w * rx;
      rySum += w * ry;
    }
    if (wSum > 1e-6) {
      const ctrl = { x: rxSum / wSum, y: rySum / wSum };
      const steps = 44;
      const quadSamples: PxPoint[] = [];
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const omt = 1 - t;
        quadSamples.push({
          x: omt * omt * p0.x + 2 * omt * t * ctrl.x + t * t * pEnd.x,
          y: omt * omt * p0.y + 2 * omt * t * ctrl.y + t * t * pEnd.y,
        });
      }
      const smoothedStats = polylineDistanceStats(smoothed, quadSamples);
      const rawStats = polylineDistanceStats(rawPx, quadSamples);
      if (
        smoothedStats.rms <= Math.max(8, 0.042 * scale) &&
        smoothedStats.max <= Math.max(18, 0.1 * scale) &&
        rawStats.rms <= Math.max(16, 0.085 * scale)
      ) {
        return quadSamples;
      }
    }
  }

  // 2) Pure Cubic Bezier (S-curve, cubic graph, asymmetric single/double bend)
  let a11 = 0;
  let a12 = 0;
  let a22 = 0;
  let bx1 = 0;
  let bx2 = 0;
  let by1 = 0;
  let by2 = 0;
  for (let i = 1; i < smoothed.length - 1; i++) {
    const t = ts[i];
    const omt = 1 - t;
    const b1 = 3 * omt * omt * t;
    const b2 = 3 * omt * t * t;
    const rx = smoothed[i].x - omt * omt * omt * p0.x - t * t * t * pEnd.x;
    const ry = smoothed[i].y - omt * omt * omt * p0.y - t * t * t * pEnd.y;
    a11 += b1 * b1;
    a12 += b1 * b2;
    a22 += b2 * b2;
    bx1 += b1 * rx;
    bx2 += b2 * rx;
    by1 += b1 * ry;
    by2 += b2 * ry;
  }
  const det = a11 * a22 - a12 * a12;
  if (Math.abs(det) > 1e-6) {
    const c1 = {
      x: (bx1 * a22 - bx2 * a12) / det,
      y: (by1 * a22 - by2 * a12) / det,
    };
    const c2 = {
      x: (a11 * bx2 - a12 * bx1) / det,
      y: (a11 * by2 - a12 * by1) / det,
    };
    const midChord = { x: (p0.x + pEnd.x) / 2, y: (p0.y + pEnd.y) / 2 };
    const maxCtrlDist = Math.max(180, 3.2 * scale);
    if (
      Math.hypot(c1.x - midChord.x, c1.y - midChord.y) <= maxCtrlDist &&
      Math.hypot(c2.x - midChord.x, c2.y - midChord.y) <= maxCtrlDist
    ) {
      const steps = 48;
      const cubicSamples: PxPoint[] = [];
      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const omt = 1 - t;
        cubicSamples.push({
          x:
            omt * omt * omt * p0.x +
            3 * omt * omt * t * c1.x +
            3 * omt * t * t * c2.x +
            t * t * t * pEnd.x,
          y:
            omt * omt * omt * p0.y +
            3 * omt * omt * t * c1.y +
            3 * omt * t * t * c2.y +
            t * t * t * pEnd.y,
        });
      }
      const smoothedStats = polylineDistanceStats(smoothed, cubicSamples);
      const rawStats = polylineDistanceStats(rawPx, cubicSamples);
      if (
        smoothedStats.rms <= Math.max(9, 0.048 * scale) &&
        smoothedStats.max <= Math.max(20, 0.115 * scale) &&
        rawStats.rms <= Math.max(17, 0.09 * scale)
      ) {
        return cubicSamples;
      }
    }
  }

  return null;
}

function parseHexToPdfRgb(hex: string) {
  const clean = hex.replace('#', '').trim();
  const expanded =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(expanded)) {
    return rgb(0.11, 0.31, 0.85);
  }
  const r = parseInt(expanded.slice(0, 2), 16) / 255;
  const g = parseInt(expanded.slice(2, 4), 16) / 255;
  const b = parseInt(expanded.slice(4, 6), 16) / 255;
  return rgb(r, g, b);
}

/**
 * Converts a stroke into an SVG path string (`M ... Q ... L ...`) matching Canvas quadraticCurveTo
 * in PDF-lib SVG Y-down space relative to `(0, 0)` where `svgX = pdfX` and `svgY = -pdfY`.
 */
export function buildStrokePdfSvgPath(
  stroke: AnnotationStroke,
  toPdfSpace: (pt: NormalizedPoint) => [number, number]
): string | null {
  if (stroke.points.length < 2) return null;
  const pts = stroke.points.map((p) => {
    const [pdfX, pdfY] = toPdfSpace(p);
    return { x: pdfX, y: -pdfY };
  });
  const fmt = (n: number) => n.toFixed(2);
  const parts: string[] = [`M ${fmt(pts[0].x)} ${fmt(pts[0].y)}`];
  for (let i = 1; i < pts.length - 1; i++) {
    const curr = pts[i];
    const next = pts[i + 1];
    const midX = (curr.x + next.x) / 2;
    const midY = (curr.y + next.y) / 2;
    parts.push(`Q ${fmt(curr.x)} ${fmt(curr.y)} ${fmt(midX)} ${fmt(midY)}`);
  }
  const last = pts[pts.length - 1];
  parts.push(`L ${fmt(last.x)} ${fmt(last.y)}`);
  return parts.join(' ');
}

export async function buildAnnotatedPdfBytes(params: {
  originalPdfBytes: Uint8Array;
  annotations: PaperAnnotationsMap;
  resolvePageMapper?: (
    pageNumber: number,
    fallbackSize: { width: number; height: number }
  ) => Promise<((pt: NormalizedPoint) => [number, number]) | null>;
}): Promise<Uint8Array> {
  const { originalPdfBytes, annotations, resolvePageMapper } = params;
  const pdfDoc = await PDFDocument.load(originalPdfBytes, { ignoreEncryption: true });
  const pages = pdfDoc.getPages();

  for (let idx = 0; idx < pages.length; idx++) {
    const pageNumber = idx + 1;
    const strokes = annotations[pageNumber];
    if (!strokes || strokes.length === 0) continue;

    const pdfPage = pages[idx];
    const box = pdfPage.getCropBox() || pdfPage.getMediaBox();
    const customMapper = resolvePageMapper
      ? await resolvePageMapper(pageNumber, { width: box.width, height: box.height })
      : null;

    const toPdfSpace =
      customMapper ??
      ((pt: NormalizedPoint): [number, number] => [
        box.x + pt.x * box.width,
        box.y + (1 - pt.y) * box.height,
      ]);

    for (const stroke of strokes) {
      if (stroke.points.length === 0) continue;
      const color = parseHexToPdfRgb(stroke.color);
      const opacity = stroke.tool === 'highlighter' ? 0.34 : 1;

      if (stroke.points.length === 1) {
        const [cx, cy] = toPdfSpace(stroke.points[0]);
        pdfPage.drawCircle({
          x: cx,
          y: cy,
          size: Math.max(0.75, stroke.size / 2),
          color,
          opacity,
        });
        continue;
      }

      const svgPath = buildStrokePdfSvgPath(stroke, toPdfSpace);
      if (!svgPath) continue;

      pdfPage.drawSvgPath(svgPath, {
        x: 0,
        y: 0,
        borderColor: color,
        borderWidth: Math.max(0.75, stroke.size),
        borderOpacity: opacity,
        borderLineCap: LineCapStyle.Round,
      });
    }
  }

  return pdfDoc.save();
}

export interface PageRectSnapshot {
  pageNumber: number;
  left: number;
  top: number;
  width: number;
  height: number;
}

export interface PdfZoomAnchor {
  pageNumber: number;
  relX: number;
  relY: number;
  anchorViewportX: number;
  anchorViewportY: number;
}

export function capturePdfZoomAnchor(params: {
  pages: PageRectSnapshot[];
  containerRect: { left: number; top: number; width: number; height: number };
  anchorClientX?: number;
  anchorClientY?: number;
}): PdfZoomAnchor | null {
  const { pages, containerRect } = params;
  if (pages.length === 0) return null;

  const anchorClientX =
    params.anchorClientX ?? containerRect.left + containerRect.width * 0.5;
  const anchorClientY =
    params.anchorClientY ?? containerRect.top + containerRect.height * 0.45;

  let chosen = pages[0];
  let bestDist = Infinity;

  for (const page of pages) {
    const bottom = page.top + page.height;
    const dist =
      anchorClientY < page.top
        ? page.top - anchorClientY
        : anchorClientY > bottom
          ? anchorClientY - bottom
          : 0;
    if (dist < bestDist) {
      bestDist = dist;
      chosen = page;
      if (dist === 0) break;
    }
  }

  const rawRelX = (anchorClientX - chosen.left) / Math.max(1, chosen.width);
  const rawRelY = (anchorClientY - chosen.top) / Math.max(1, chosen.height);

  return {
    pageNumber: chosen.pageNumber,
    relX: Math.min(1.5, Math.max(-0.5, rawRelX)),
    relY: Math.min(1.5, Math.max(-0.5, rawRelY)),
    anchorViewportX: anchorClientX - containerRect.left,
    anchorViewportY: anchorClientY - containerRect.top,
  };
}

export function computeAnchoredScrollPosition(params: {
  anchor: PdfZoomAnchor;
  newPageRect: { left: number; top: number; width: number; height: number };
  newContainerRect: { left: number; top: number; width: number; height: number };
  currentScrollLeft: number;
  currentScrollTop: number;
  scrollWidth: number;
  scrollHeight: number;
  clientWidth: number;
  clientHeight: number;
}): { scrollLeft: number; scrollTop: number } {
  const {
    anchor,
    newPageRect,
    newContainerRect,
    currentScrollLeft,
    currentScrollTop,
    scrollWidth,
    scrollHeight,
    clientWidth,
    clientHeight,
  } = params;

  const currentPointX = newPageRect.left + anchor.relX * newPageRect.width;
  const desiredPointX = newContainerRect.left + anchor.anchorViewportX;
  const currentPointY = newPageRect.top + anchor.relY * newPageRect.height;
  const desiredPointY = newContainerRect.top + anchor.anchorViewportY;

  const maxScrollLeft = Math.max(0, scrollWidth - clientWidth);
  const maxScrollTop = Math.max(0, scrollHeight - clientHeight);

  const rawLeft = currentScrollLeft + (currentPointX - desiredPointX);
  const rawTop = currentScrollTop + (currentPointY - desiredPointY);

  return {
    scrollLeft: Math.min(maxScrollLeft, Math.max(0, Math.round(rawLeft))),
    scrollTop: Math.min(maxScrollTop, Math.max(0, Math.round(rawTop))),
  };
}

export interface TwoFingerGestureResult {
  mode: 'pan' | 'pinch';
  scrollLeft: number;
  scrollTop: number;
  previewScale: number;
  previewTx: number;
  previewTy: number;
  targetZoom: number;
}

export function computeTwoFingerPanAndZoom(params: {
  startMidX: number;
  startMidY: number;
  curMidX: number;
  curMidY: number;
  startScrollLeft: number;
  startScrollTop: number;
  maxScrollLeft: number;
  maxScrollTop: number;
  pinchEngaged: boolean;
  pinchStartDist: number;
  curDist: number;
  pinchStartZoom: number;
  pinchStartMidX: number;
  pinchStartMidY: number;
  pinchAnchorInnerX: number;
  pinchAnchorInnerY: number;
  minZoom?: number;
  maxZoom?: number;
}): TwoFingerGestureResult {
  const {
    startMidX,
    startMidY,
    curMidX,
    curMidY,
    startScrollLeft,
    startScrollTop,
    maxScrollLeft,
    maxScrollTop,
    pinchEngaged,
    pinchStartDist,
    curDist,
    pinchStartZoom,
    pinchStartMidX,
    pinchStartMidY,
    pinchAnchorInnerX,
    pinchAnchorInnerY,
    minZoom = 0.65,
    maxZoom = 2.5,
  } = params;

  if (!pinchEngaged) {
    const rawLeft = startScrollLeft - (curMidX - startMidX);
    const rawTop = startScrollTop - (curMidY - startMidY);
    return {
      mode: 'pan',
      scrollLeft: Math.min(Math.max(0, maxScrollLeft), Math.max(0, rawLeft)),
      scrollTop: Math.min(Math.max(0, maxScrollTop), Math.max(0, rawTop)),
      previewScale: 1,
      previewTx: 0,
      previewTy: 0,
      targetZoom: pinchStartZoom,
    };
  }

  const targetZoom = computePinchZoomScale({
    initialZoom: pinchStartZoom,
    startDistance: pinchStartDist,
    currentDistance: curDist,
    minZoom,
    maxZoom,
  });
  const previewScale = targetZoom / Math.max(0.1, pinchStartZoom);
  const previewTx =
    curMidX - pinchStartMidX + (1 - previewScale) * pinchAnchorInnerX;
  const previewTy =
    curMidY - pinchStartMidY + (1 - previewScale) * pinchAnchorInnerY;

  return {
    mode: 'pinch',
    scrollLeft: startScrollLeft,
    scrollTop: startScrollTop,
    previewScale,
    previewTx,
    previewTy,
    targetZoom,
  };
}

export function evaluateTwoFingerPinchEngagement(params: {
  startDist: number;
  curDist: number;
  movedPointerCount: number;
  pendingDurationMs: number;
  staggerHoldMs?: number;
  minDistPx?: number;
  minRatioDiff?: number;
}): { exceededDeadband: boolean; engage: boolean; pinchStartDist: number } {
  const {
    startDist,
    curDist,
    movedPointerCount,
    pendingDurationMs,
    staggerHoldMs = 60,
    minDistPx = 22,
    minRatioDiff = 0.14,
  } = params;

  if (startDist < 16 || !Number.isFinite(curDist)) {
    return { exceededDeadband: false, engage: false, pinchStartDist: startDist };
  }

  const distDiff = Math.abs(curDist - startDist);
  const ratioDiff = Math.abs(curDist / startDist - 1);
  const exceededDeadband = distDiff > minDistPx && ratioDiff > minRatioDiff;

  if (!exceededDeadband) {
    return { exceededDeadband: false, engage: false, pinchStartDist: startDist };
  }

  const ready = movedPointerCount >= 2 || pendingDurationMs >= staggerHoldMs;
  if (!ready) {
    return { exceededDeadband: true, engage: false, pinchStartDist: startDist };
  }

  const deadband = Math.max(minDistPx, startDist * minRatioDiff);
  const pinchStartDist =
    curDist >= startDist
      ? startDist + deadband
      : Math.max(12, startDist - deadband);

  return { exceededDeadband: true, engage: true, pinchStartDist };
}

export function buildPdfByteCandidateUrls(sourceUrl: string, externalUrl?: string): string[] {
  const trimmedSource = sourceUrl.trim();
  const trimmedExternal = (externalUrl || '').trim();

  if (trimmedSource.startsWith('blob:') || trimmedSource.startsWith('data:')) {
    return [trimmedSource];
  }

  const candidates: string[] = [];
  if (trimmedExternal && isDirectCorsPdfUrl(trimmedExternal)) {
    candidates.push(trimmedExternal);
    if (trimmedSource && trimmedSource !== trimmedExternal) {
      candidates.push(trimmedSource);
    }
  } else {
    if (trimmedSource) {
      candidates.push(trimmedSource);
    }
    if (trimmedExternal && trimmedExternal !== trimmedSource) {
      candidates.push(trimmedExternal);
    }
  }

  return candidates;
}

const PDF_BYTES_CACHE_MAX_ENTRIES = 18;
const PDF_BYTES_CACHE_MAX_TOTAL_BYTES = 55 * 1024 * 1024;
const PDF_PERSISTENT_CACHE_NAME = 'rifkis-notes-pdf-v1';
const PDF_PERSISTENT_CACHE_MAX_ENTRIES = 200;

const pdfBytesCache = new Map<string, { bytes: Uint8Array; loadedFrom: string }>();
const inFlightPdfFetches = new Map<string, Promise<{ bytes: Uint8Array; loadedFrom: string }>>();
let pdfBytesCacheTotalBytes = 0;
let activeHighPriorityFetches = 0;
const highPriorityIdleResolvers: Array<() => void> = [];

function notifyHighPriorityIdle(): void {
  if (activeHighPriorityFetches > 0) return;
  while (highPriorityIdleResolvers.length > 0) {
    const resolve = highPriorityIdleResolvers.shift();
    resolve?.();
  }
}

export function hasActiveHighPriorityPdfFetch(): boolean {
  return activeHighPriorityFetches > 0;
}

export function waitForHighPriorityPdfFetches(): Promise<void> {
  if (activeHighPriorityFetches === 0) return Promise.resolve();
  return new Promise((resolve) => {
    highPriorityIdleResolvers.push(resolve);
  });
}

function toPersistentCacheKey(url: string): string | null {
  try {
    if (typeof window === 'undefined' || !window.location?.origin) return null;
    return new URL(url, window.location.origin).toString();
  } catch {
    return null;
  }
}

async function openPersistentPdfCache(): Promise<Cache | null> {
  if (typeof window === 'undefined') return null;
  const cacheStorage = window.caches;
  if (!cacheStorage || typeof cacheStorage.open !== 'function') return null;
  try {
    return await cacheStorage.open(PDF_PERSISTENT_CACHE_NAME);
  } catch {
    return null;
  }
}

async function readPersistentPdfCache(
  candidateUrls: string[]
): Promise<{ bytes: Uint8Array; loadedFrom: string } | null> {
  const cache = await openPersistentPdfCache();
  if (!cache) return null;
  for (const url of candidateUrls) {
    const cacheKey = toPersistentCacheKey(url);
    if (!cacheKey) continue;
    try {
      const match = await cache.match(cacheKey);
      if (!match || !match.ok) continue;
      const buf = await match.arrayBuffer();
      const bytes = new Uint8Array(buf);
      if (!hasPdfHeader(bytes)) {
        void cache.delete(cacheKey).catch(() => undefined);
        continue;
      }
      const loadedFrom = match.headers.get('X-Pdf-Loaded-From') || url;
      const entry = { bytes, loadedFrom };
      writePdfBytesCache(url, entry);
      if (loadedFrom !== url) {
        writePdfBytesCache(loadedFrom, entry);
      }
      return { bytes: bytes.slice(), loadedFrom };
    } catch {
      // ignore Cache API read failure
    }
  }
  return null;
}

async function writePersistentPdfCache(
  urlsToIndex: string[],
  bytes: Uint8Array,
  loadedFrom: string
): Promise<void> {
  if (bytes.byteLength > 20 * 1024 * 1024) return;
  const cache = await openPersistentPdfCache();
  if (!cache) return;
  try {
    const keys = await cache.keys();
    if (keys.length >= PDF_PERSISTENT_CACHE_MAX_ENTRIES) {
      const removeCount = keys.length - PDF_PERSISTENT_CACHE_MAX_ENTRIES + 1;
      for (let i = 0; i < removeCount; i++) {
        await cache.delete(keys[i]);
      }
    }
    const uniqueKeys = Array.from(
      new Set(
        urlsToIndex
          .map((u) => toPersistentCacheKey(u))
          .filter((k): k is string => Boolean(k))
      )
    );
    for (const key of uniqueKeys) {
      const copy = new Uint8Array(bytes.byteLength);
      copy.set(bytes);
      const response = new Response(copy.buffer, {
        status: 200,
        headers: {
          'Content-Type': 'application/pdf',
          'X-Pdf-Loaded-From': loadedFrom,
        },
      });
      await cache.put(key, response);
    }
  } catch {
    // ignore quota or private-mode Cache API errors cleanly
  }
}

export async function hasCachedPdfBytes(candidateUrls: string[]): Promise<boolean> {
  for (const url of candidateUrls) {
    if (pdfBytesCache.has(url)) return true;
  }
  const cache = await openPersistentPdfCache();
  if (!cache) return false;
  for (const url of candidateUrls) {
    const cacheKey = toPersistentCacheKey(url);
    if (!cacheKey) continue;
    try {
      const hit = await cache.match(cacheKey);
      if (hit && hit.ok) return true;
    } catch {
      // ignore
    }
  }
  return false;
}

function writePdfBytesCache(url: string, entry: { bytes: Uint8Array; loadedFrom: string }): void {
  if (entry.bytes.byteLength > 15 * 1024 * 1024) return;
  const existing = pdfBytesCache.get(url);
  if (existing) {
    pdfBytesCacheTotalBytes -= existing.bytes.byteLength;
    pdfBytesCache.delete(url);
  }
  while (
    pdfBytesCache.size >= PDF_BYTES_CACHE_MAX_ENTRIES ||
    (pdfBytesCacheTotalBytes + entry.bytes.byteLength > PDF_BYTES_CACHE_MAX_TOTAL_BYTES &&
      pdfBytesCache.size > 0)
  ) {
    const oldestKey = pdfBytesCache.keys().next().value;
    if (!oldestKey) break;
    const oldest = pdfBytesCache.get(oldestKey);
    if (oldest) pdfBytesCacheTotalBytes -= oldest.bytes.byteLength;
    pdfBytesCache.delete(oldestKey);
  }
  pdfBytesCache.set(url, entry);
  pdfBytesCacheTotalBytes += entry.bytes.byteLength;
}

export function clearPdfBytesCache(): void {
  pdfBytesCache.clear();
  inFlightPdfFetches.clear();
  pdfBytesCacheTotalBytes = 0;
}

export function prefetchPdfBytes(candidateUrls: string[]): void {
  if (candidateUrls.length === 0) return;
  void fetchPdfBytesWithFallback(candidateUrls, { priority: 'high' }).catch(() => undefined);
}

export async function fetchPdfBytesWithFallback(
  candidateUrls: string[],
  options: {
    signal?: AbortSignal;
    fetchImpl?: typeof fetch;
    bypassCache?: boolean;
    priority?: 'high' | 'background';
  } = {}
): Promise<{ bytes: Uint8Array; loadedFrom: string }> {
  const fetchFn = options.fetchImpl ?? fetch;
  const canUseSharedCache = !options.bypassCache;
  const isHighPriority = options.priority !== 'background';

  if (canUseSharedCache) {
    for (const url of candidateUrls) {
      const cached = pdfBytesCache.get(url);
      if (cached) {
        // Refresh LRU order and return a fresh copy so pdf.js worker transfer cannot detach cached bytes
        pdfBytesCache.delete(url);
        pdfBytesCache.set(url, cached);
        return { bytes: cached.bytes.slice(), loadedFrom: cached.loadedFrom };
      }
    }

    const persistentHit = await readPersistentPdfCache(candidateUrls);
    if (persistentHit) {
      return persistentHit;
    }

    const cacheKey = candidateUrls.join('|');
    const existingFlight = inFlightPdfFetches.get(cacheKey);
    if (existingFlight) {
      const result = await existingFlight;
      return { bytes: result.bytes.slice(), loadedFrom: result.loadedFrom };
    }

    if (isHighPriority) {
      activeHighPriorityFetches += 1;
    }

    const flightPromise = (async () => {
      const fetched = await executeFetchCandidates(candidateUrls, fetchFn, options.signal);
      if (isHighPriority) {
        writePdfBytesCache(fetched.loadedFrom, fetched);
        if (candidateUrls[0] && candidateUrls[0] !== fetched.loadedFrom) {
          writePdfBytesCache(candidateUrls[0], fetched);
        }
      }
      void writePersistentPdfCache(
        candidateUrls[0] ? [fetched.loadedFrom, candidateUrls[0]] : [fetched.loadedFrom],
        fetched.bytes,
        fetched.loadedFrom
      );
      return fetched;
    })();

    inFlightPdfFetches.set(cacheKey, flightPromise);
    try {
      const result = await flightPromise;
      return { bytes: result.bytes.slice(), loadedFrom: result.loadedFrom };
    } finally {
      inFlightPdfFetches.delete(cacheKey);
      if (isHighPriority) {
        activeHighPriorityFetches = Math.max(0, activeHighPriorityFetches - 1);
        notifyHighPriorityIdle();
      }
    }
  }

  return executeFetchCandidates(candidateUrls, fetchFn, options.signal);
}

async function executeFetchCandidates(
  candidateUrls: string[],
  fetchFn: typeof fetch,
  signal?: AbortSignal
): Promise<{ bytes: Uint8Array; loadedFrom: string }> {
  let lastError = 'Unable to fetch or parse PDF bytes.';

  for (const url of candidateUrls) {
    if (signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    const isExternalHttps = /^https?:\/\//i.test(url) && !url.startsWith('/api/');
    try {
      const resp = await fetchFn(url, {
        mode: isExternalHttps ? 'cors' : 'same-origin',
        credentials: isExternalHttps ? 'omit' : 'same-origin',
        signal,
      });

      const contentType = (resp.headers.get('content-type') || '').toLowerCase();
      if (!resp.ok) {
        let detail = `HTTP ${resp.status}`;
        if (contentType.includes('application/json')) {
          try {
            const payload = (await resp.json()) as { error?: string };
            if (payload.error) detail = payload.error;
          } catch {
            // ignore JSON parse failure
          }
        }
        lastError = detail;
        continue;
      }

      const buffer = await resp.arrayBuffer();
      const bytes = new Uint8Array(buffer);

      if (!hasPdfHeader(bytes)) {
        if (contentType.includes('text/html') && url.startsWith('/api/')) {
          lastError =
            'The PDF proxy endpoint returned an HTML page instead of PDF bytes (the backend proxy may not be running on this host, or the file does not exist in the archive).';
        } else {
          lastError = `Expected a PDF document (%PDF-), but received ${contentType || 'unknown content'}.`;
        }
        continue;
      }

      return { bytes, loadedFrom: url };
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
      lastError = err instanceof Error && err.message ? err.message : lastError;
    }
  }

  throw new Error(lastError);
}

export function computeFitWidthZoom(opts: {
  containerWidth: number;
  pageWidth: number;
  horizontalPadding?: number;
  minZoom?: number;
  maxZoom?: number;
}): number {
  const {
    containerWidth,
    pageWidth,
    horizontalPadding = 48,
    minZoom = 0.65,
    maxZoom = 2.5,
  } = opts;
  if (!Number.isFinite(containerWidth) || !Number.isFinite(pageWidth) || pageWidth <= 0) {
    return 1;
  }
  const usableWidth = Math.max(120, containerWidth - horizontalPadding);
  const raw = usableWidth / pageWidth;
  const clamped = Math.max(minZoom, Math.min(maxZoom, raw));
  return Number(clamped.toFixed(2));
}

export function resolveAnnotatorContainerClasses(opts: {
  isAnnotatorFullscreen: boolean;
  isParentFullscreen?: boolean;
  defaultHeightClass?: string;
}): {
  rootClass: string;
  scrollContainerClass: string;
  isImmersive: boolean;
} {
  const defaultHeight = opts.defaultHeightClass ?? 'h-[620px]';
  if (opts.isAnnotatorFullscreen) {
    return {
      rootClass:
        'fixed inset-0 z-[70] w-screen h-screen h-[100dvh] flex flex-col bg-[#FAF9FF] overflow-hidden',
      scrollContainerClass: 'flex-1 min-h-0',
      isImmersive: true,
    };
  }
  if (opts.isParentFullscreen) {
    return {
      rootClass: 'flex-1 min-h-0 flex flex-col bg-[#FAF9FF]',
      scrollContainerClass: 'flex-1 min-h-0',
      isImmersive: true,
    };
  }
  return {
    rootClass: 'flex flex-col bg-[#FAF9FF]',
    scrollContainerClass: defaultHeight,
    isImmersive: false,
  };
}

let activeFullscreenLocks = 0;
let savedBodyOverflow: string | null = null;

export function acquireFullscreenBodyLock(): () => void {
  if (typeof document === 'undefined' || !document.body) {
    return () => undefined;
  }
  if (activeFullscreenLocks === 0) {
    savedBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
  }
  activeFullscreenLocks += 1;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    activeFullscreenLocks = Math.max(0, activeFullscreenLocks - 1);
    if (activeFullscreenLocks === 0 && typeof document !== 'undefined' && document.body) {
      document.body.style.overflow = savedBodyOverflow ?? '';
      savedBodyOverflow = null;
    }
  };
}

export type ScrollRailSide = 'left' | 'right' | 'off';

export const SCROLL_RAIL_SIDE_STORAGE_KEY = 'cambridge_0580_annotator_rail_side_v1';
export const PALM_LOCK_STORAGE_KEY = 'cambridge_0580_annotator_spen_mode_v2';

export function nextScrollRailSide(current: ScrollRailSide): ScrollRailSide {
  if (current === 'left') return 'right';
  if (current === 'right') return 'off';
  return 'left';
}

export function shouldIgnoreSinglePointerForPalmLock(params: {
  palmLockActive: boolean;
  activeTool: AnnotationTool;
  pointerType: string;
}): boolean {
  const { palmLockActive, activeTool, pointerType } = params;
  if (!palmLockActive) return false;
  if (pointerType !== 'touch') return false;
  return activeTool !== 'pan';
}

export function computePageJumpScrollTop(params: {
  targetPage: number;
  numPages: number;
  pageTopOffsets?: number[];
  scrollHeight: number;
  clientHeight: number;
  topPaddingPx?: number;
}): number {
  const {
    targetPage,
    numPages,
    pageTopOffsets,
    scrollHeight,
    clientHeight,
    topPaddingPx = 12,
  } = params;
  const maxScroll = Math.max(0, scrollHeight - clientHeight);
  if (maxScroll <= 0 || numPages <= 1) return 0;

  const clampedPage = Math.max(1, Math.min(numPages, Math.round(targetPage)));
  if (clampedPage === 1) return 0;

  if (pageTopOffsets && Number.isFinite(pageTopOffsets[clampedPage - 1])) {
    const raw = pageTopOffsets[clampedPage - 1] - topPaddingPx;
    return Math.min(maxScroll, Math.max(0, Math.round(raw)));
  }

  const ratio = (clampedPage - 1) / numPages;
  return Math.min(maxScroll, Math.max(0, Math.round(ratio * scrollHeight)));
}

export function shouldStartSinglePointerBackgroundPan(params: {
  activeTool: AnnotationTool;
  hasDocument: boolean;
  isInteractiveControl: boolean;
  isInsidePaperPage: boolean;
  activeTouchCount: number;
  isMultiTouchActive: boolean;
  pointerType: string;
  button: number;
  palmLockActive?: boolean;
  isStylusActiveRecently?: boolean;
}): boolean {
  const {
    activeTool,
    hasDocument,
    isInteractiveControl,
    isInsidePaperPage,
    activeTouchCount,
    isMultiTouchActive,
    pointerType,
    button,
    palmLockActive = false,
    isStylusActiveRecently = false,
  } = params;

  if (!hasDocument || isInteractiveControl) return false;
  if (isMultiTouchActive || activeTouchCount >= 2) return false;
  if (pointerType === 'mouse' && button !== 0) return false;

  if (activeTool === 'pan') return true;

  // In S Pen Mode: S Pen draws/erases on paper, while finger touch scrolls anywhere (unless stylus is actively touching/hovering)
  if (palmLockActive) {
    if (pointerType === 'touch') {
      return !isStylusActiveRecently;
    }
    if (pointerType === 'pen') {
      return false;
    }
  }

  return !isInsidePaperPage;
}

