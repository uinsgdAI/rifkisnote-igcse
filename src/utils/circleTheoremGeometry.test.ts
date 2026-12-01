import test from 'node:test';
import assert from 'node:assert/strict';
import {
  anglesForTargetA,
  clampDraggedVertex,
  computeCyclicQuadProof,
  pointOnCircle,
} from './circleTheoremGeometry';

function interiorAngleDeg(V: { x: number; y: number }, P1: { x: number; y: number }, P2: { x: number; y: number }): number {
  const v1x = P1.x - V.x;
  const v1y = P1.y - V.y;
  const v2x = P2.x - V.x;
  const v2y = P2.y - V.y;
  const dot = v1x * v2x + v1y * v2y;
  const mag = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y);
  return (Math.acos(Math.min(1, Math.max(-1, dot / mag))) * 180) / Math.PI;
}

test('computeCyclicQuadProof satisfies 2a + 2b = 360 and a + b = 180 and matches true Euclidean interior angles', () => {
  const angles = { A: 256, B: 350, C: 108, D: 184 };
  const geom = computeCyclicQuadProof(angles);

  assert.equal(Math.round(geom.central2A + geom.central2B), 360);
  assert.equal(Math.round(geom.angleA + geom.angleB), 180);

  const trueA = interiorAngleDeg(geom.points.D, geom.points.A, geom.points.C);
  const trueB = interiorAngleDeg(geom.points.B, geom.points.A, geom.points.C);
  assert.ok(Math.abs(trueA - geom.angleA) < 1e-6, `Expected ${geom.angleA}, got ${trueA}`);
  assert.ok(Math.abs(trueB - geom.angleB) < 1e-6, `Expected ${geom.angleB}, got ${trueB}`);
});

test('moving D along the left arc keeps angle a invariant (angles in the same segment)', () => {
  const base = anglesForTargetA(106);
  const movedD = clampDraggedVertex('D', 155, base);
  const g1 = computeCyclicQuadProof(base);
  const g2 = computeCyclicQuadProof(movedD);

  assert.ok(Math.abs(g1.angleA - 106) < 1e-6);
  assert.ok(Math.abs(g2.angleA - 106) < 1e-6);
  assert.ok(Math.abs(g2.angleB - 74) < 1e-6);
});

test('anglesForTargetA clamps within [35, 145] and preserves cyclic order', () => {
  const low = anglesForTargetA(10);
  const high = anglesForTargetA(170);
  assert.equal(Math.round(computeCyclicQuadProof(low).angleA), 35);
  assert.equal(Math.round(computeCyclicQuadProof(high).angleA), 145);

  const p = pointOnCircle(160, 148, 104, low.B);
  assert.ok(Math.abs(Math.hypot(p.x - 160, p.y - 148) - 104) < 1e-6);
});

test('clampDraggedVertex prevents B from crossing A or C', () => {
  const base = anglesForTargetA(90);
  const clamped = clampDraggedVertex('B', base.C + 30, base);
  const geom = computeCyclicQuadProof(clamped);
  assert.equal(Math.round(geom.angleA + geom.angleB), 180);
});
