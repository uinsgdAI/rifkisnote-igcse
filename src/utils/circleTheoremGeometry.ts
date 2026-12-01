export interface Point2D {
  x: number;
  y: number;
}

export interface CyclicQuadProofGeometry {
  cx: number;
  cy: number;
  r: number;
  points: {
    A: Point2D;
    B: Point2D;
    C: Point2D;
    D: Point2D;
  };
  /** Interior angle at D (orange, degrees) */
  angleA: number;
  /** Interior angle at B (blue, degrees) */
  angleB: number;
  /** Central angle facing right arc ABC = 2a (orange, degrees) */
  central2A: number;
  /** Central angle facing left arc CDA = 2b (blue, degrees) */
  central2B: number;
  /** SVG path strings for arcs */
  arcs: {
    vertexA: string;
    vertexB: string;
    centre2A: string;
    centre2B: string;
  };
  /** Coordinates for text labels */
  labels: {
    a: Point2D;
    b: Point2D;
    twoA: Point2D;
    twoB: Point2D;
    A: Point2D;
    B: Point2D;
    C: Point2D;
    D: Point2D;
  };
}

export function normalizeAngleDeg(deg: number): number {
  const mod = deg % 360;
  return mod < 0 ? mod + 360 : mod;
}

export function pointOnCircle(cx: number, cy: number, r: number, angleDeg: number): Point2D {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

/**
 * Clockwise angular distance in SVG coordinates (where +x is 0°, +y is 90°).
 */
export function clockwiseSweepDeg(fromDeg: number, toDeg: number): number {
  return normalizeAngleDeg(toDeg - fromDeg);
}

/**
 * Computes the interior SVG arc path at vertex V between rays V->P1 and V->P2,
 * plus a label point along the interior angle bisector.
 */
function buildVertexAngleArc(
  V: Point2D,
  P1: Point2D,
  P2: Point2D,
  arcRadius: number,
  labelRadius: number
): { path: string; labelPos: Point2D } {
  const a1 = Math.atan2(P1.y - V.y, P1.x - V.x);
  const a2 = Math.atan2(P2.y - V.y, P2.x - V.x);

  const u1 = { x: Math.cos(a1), y: Math.sin(a1) };
  const u2 = { x: Math.cos(a2), y: Math.sin(a2) };

  const start = { x: V.x + u1.x * arcRadius, y: V.y + u1.y * arcRadius };
  const end = { x: V.x + u2.x * arcRadius, y: V.y + u2.y * arcRadius };

  // Cross product u1 x u2: if >= 0, shorter rotation from u1 to u2 is clockwise (sweep=1 in SVG)
  const cross = u1.x * u2.y - u1.y * u2.x;
  const sweepFlag = cross >= 0 ? 1 : 0;

  let bisX = u1.x + u2.x;
  let bisY = u1.y + u2.y;
  const bisLen = Math.hypot(bisX, bisY);
  if (bisLen < 1e-6) {
    // 180-degree degenerate fallback perpendicular to u1
    bisX = -u1.y;
    bisY = u1.x;
  } else {
    bisX /= bisLen;
    bisY /= bisLen;
  }

  return {
    path: `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${arcRadius} ${arcRadius} 0 0 ${sweepFlag} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`,
    labelPos: {
      x: V.x + bisX * labelRadius,
      y: V.y + bisY * labelRadius,
    },
  };
}

/**
 * Builds a central angle arc around (cx, cy) sweeping clockwise from `startDeg` by `sweepDeg`.
 */
function buildCentralArc(
  cx: number,
  cy: number,
  arcRadius: number,
  labelRadius: number,
  startDeg: number,
  sweepDeg: number
): { path: string; labelPos: Point2D } {
  const start = pointOnCircle(cx, cy, arcRadius, startDeg);
  const end = pointOnCircle(cx, cy, arcRadius, startDeg + sweepDeg);
  const largeArcFlag = sweepDeg > 180 ? 1 : 0;
  const midDeg = startDeg + sweepDeg / 2;

  return {
    path: `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${arcRadius} ${arcRadius} 0 ${largeArcFlag} 1 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`,
    labelPos: pointOnCircle(cx, cy, labelRadius, midDeg),
  };
}

/**
 * Computes full geometric layout for the Cyclic Quadrilateral Opposite Angles Proof:
 * A (top), B (right, angle b), C (bottom), D (left, angle a), with radii OA and OC
 * dividing the centre into 2a (facing right arc ABC) and 2b (facing left arc CDA).
 */
export function computeCyclicQuadProof(
  angles: { A: number; B: number; C: number; D: number },
  cx = 160,
  cy = 148,
  r = 104
): CyclicQuadProofGeometry {
  const A = pointOnCircle(cx, cy, r, angles.A);
  const B = pointOnCircle(cx, cy, r, angles.B);
  const C = pointOnCircle(cx, cy, r, angles.C);
  const D = pointOnCircle(cx, cy, r, angles.D);

  // Right arc A -> B -> C is subtended by vertex D (angle a) and centre (angle 2a)
  const central2A = clockwiseSweepDeg(angles.A, angles.C);
  // Left arc C -> D -> A is subtended by vertex B (angle b) and centre (angle 2b)
  const central2B = 360 - central2A;

  const angleA = central2A / 2;
  const angleB = central2B / 2;

  const vertexAArc = buildVertexAngleArc(D, A, C, 24, 38);
  const vertexBArc = buildVertexAngleArc(B, C, A, 24, 38);
  const centre2AArc = buildCentralArc(cx, cy, 34, 20, angles.A, central2A);
  const centre2BArc = buildCentralArc(cx, cy, 34, 20, angles.C, central2B);

  const labelOffset = r + 15;

  return {
    cx,
    cy,
    r,
    points: { A, B, C, D },
    angleA,
    angleB,
    central2A,
    central2B,
    arcs: {
      vertexA: vertexAArc.path,
      vertexB: vertexBArc.path,
      centre2A: centre2AArc.path,
      centre2B: centre2BArc.path,
    },
    labels: {
      a: vertexAArc.labelPos,
      b: vertexBArc.labelPos,
      twoA: centre2AArc.labelPos,
      twoB: centre2BArc.labelPos,
      A: pointOnCircle(cx, cy, labelOffset, angles.A),
      B: pointOnCircle(cx, cy, labelOffset, angles.B),
      C: pointOnCircle(cx, cy, labelOffset, angles.C),
      D: pointOnCircle(cx, cy, labelOffset, angles.D),
    },
  };
}

/**
 * Given a target interior angle `aDeg` (35..145), places A and C on the circle
 * while keeping B on the right arc and D on the left arc with safe angular margin.
 */
export function anglesForTargetA(
  aDeg: number,
  prevAngles?: { A: number; B: number; C: number; D: number }
): { A: number; B: number; C: number; D: number } {
  const clampedA = Math.min(145, Math.max(35, aDeg));
  const twoA = clampedA * 2;
  // Keep vertical-ish axis slightly tilted (-95° center-top tilt like the proof diagram)
  const midRightDeg = -10;
  const A = normalizeAngleDeg(midRightDeg - twoA / 2);
  const C = normalizeAngleDeg(midRightDeg + twoA / 2);

  const margin = 18;
  const rightSpan = clockwiseSweepDeg(A, C);
  const leftSpan = 360 - rightSpan;

  let B = prevAngles ? normalizeAngleDeg(prevAngles.B) : normalizeAngleDeg(A + rightSpan * 0.45);
  const bOffset = clockwiseSweepDeg(A, B);
  if (bOffset < margin || bOffset > rightSpan - margin) {
    B = normalizeAngleDeg(A + Math.min(Math.max(bOffset, margin), rightSpan - margin));
    if (bOffset > rightSpan) {
      B = normalizeAngleDeg(A + rightSpan * 0.45);
    }
  }

  let D = prevAngles ? normalizeAngleDeg(prevAngles.D) : normalizeAngleDeg(C + leftSpan * 0.52);
  const dOffset = clockwiseSweepDeg(C, D);
  if (dOffset < margin || dOffset > leftSpan - margin) {
    D = normalizeAngleDeg(C + leftSpan * 0.52);
  }

  return { A, B, C, D };
}

/**
 * Clamps a dragged vertex angle so A, B, C, D always preserve strict clockwise cyclic order
 * and keep `angleA` within [35°, 145°].
 */
export function clampDraggedVertex(
  vertex: 'A' | 'B' | 'C' | 'D',
  pointerDeg: number,
  current: { A: number; B: number; C: number; D: number }
): { A: number; B: number; C: number; D: number } {
  const minGap = 18;
  const minTwoA = 70; // a >= 35°
  const maxTwoA = 290; // a <= 145°
  const target = normalizeAngleDeg(pointerDeg);

  if (vertex === 'B') {
    const span = clockwiseSweepDeg(current.A, current.C);
    const offset = clockwiseSweepDeg(current.A, target);
    // If dragged past C or A, clamp to nearest edge within [minGap, span - minGap]
    const clamped =
      offset <= span
        ? Math.min(Math.max(offset, minGap), span - minGap)
        : offset - span < 360 - offset
          ? span - minGap
          : minGap;
    return { ...current, B: normalizeAngleDeg(current.A + clamped) };
  }

  if (vertex === 'D') {
    const span = clockwiseSweepDeg(current.C, current.A);
    const offset = clockwiseSweepDeg(current.C, target);
    const clamped =
      offset <= span
        ? Math.min(Math.max(offset, minGap), span - minGap)
        : offset - span < 360 - offset
          ? span - minGap
          : minGap;
    return { ...current, D: normalizeAngleDeg(current.C + clamped) };
  }

  if (vertex === 'A') {
    // A must lie clockwise after D+minGap and before B-minGap, while keeping AC clockwise sweep in [70, 290]
    const sweepAC = clockwiseSweepDeg(target, current.C);
    const sweepDA = clockwiseSweepDeg(current.D, target);
    const sweepAB = clockwiseSweepDeg(target, current.B);
    if (
      sweepAC >= minTwoA &&
      sweepAC <= maxTwoA &&
      sweepDA >= minGap &&
      sweepAB >= minGap &&
      sweepDA + sweepAB < 360
    ) {
      return { ...current, A: target };
    }
    return current;
  }

  // vertex === 'C'
  const sweepAC = clockwiseSweepDeg(current.A, target);
  const sweepBC = clockwiseSweepDeg(current.B, target);
  const sweepCD = clockwiseSweepDeg(target, current.D);
  if (
    sweepAC >= minTwoA &&
    sweepAC <= maxTwoA &&
    sweepBC >= minGap &&
    sweepCD >= minGap &&
    sweepBC + sweepCD < 360
  ) {
    return { ...current, C: target };
  }
  return current;
}
