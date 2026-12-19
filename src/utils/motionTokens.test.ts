import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MOTION_EASE,
  MOTION_DURATION,
  MOTION_STAGGER,
  MOTION_DISTANCE,
  PRIMARY_EASE_FN,
  SECONDARY_EASE_FN,
  clampRevealDistance,
  computeMagneticOffset,
  splitTextTokens,
  computeParallaxRange,
} from './motionTokens';

test('motion tokens adhere strictly to unified motion language specs', () => {
  assert.deepEqual(MOTION_EASE.primary, [0.22, 1, 0.36, 1]);
  assert.deepEqual(MOTION_EASE.secondary, [0.65, 0, 0.35, 1]);
  assert.equal(MOTION_DURATION.micro, 0.2);
  assert.equal(MOTION_DURATION.standard, 0.6);
  assert.ok(MOTION_DURATION.hero >= 1.0 && MOTION_DURATION.hero <= 1.2);
  assert.ok(MOTION_STAGGER.tight >= 0.06 && MOTION_STAGGER.relaxed <= 0.1);
  assert.equal(MOTION_DISTANCE.reveal, 40);
});

test('cubic-bezier evaluators hit exact endpoints and smooth expo-out acceleration', () => {
  assert.equal(PRIMARY_EASE_FN(0), 0);
  assert.equal(PRIMARY_EASE_FN(1), 1);
  assert.ok(PRIMARY_EASE_FN(0.25) > 0.55); // expo-out rises quickly
  assert.equal(SECONDARY_EASE_FN(0), 0);
  assert.equal(SECONDARY_EASE_FN(1), 1);
  assert.ok(Math.abs(SECONDARY_EASE_FN(0.5) - 0.5) < 0.02); // symmetric S-curve
});

test('clampRevealDistance enforces 40px hard maximum', () => {
  assert.equal(clampRevealDistance(40), 40);
  assert.equal(clampRevealDistance(80), 40);
  assert.equal(clampRevealDistance(-120), -40);
  assert.equal(clampRevealDistance(22), 22);
  assert.equal(clampRevealDistance(Number.NaN), 40);
});

test('computeMagneticOffset pulls inside radius and resets outside radius', () => {
  const inside = computeMagneticOffset(20, 0, 100, 0.3);
  assert.ok(inside.x > 0 && inside.x < 20);
  assert.equal(inside.y, 0);

  const outside = computeMagneticOffset(120, 0, 100, 0.3);
  assert.deepEqual(outside, { x: 0, y: 0 });
});

test('splitTextTokens handles lines and characters accurately', () => {
  assert.deepEqual(splitTextTokens('Line one\nLine two', 'lines'), [
    'Line one',
    'Line two',
  ]);
  assert.deepEqual(splitTextTokens('Hi!', 'chars'), ['H', 'i', '!']);
  assert.deepEqual(splitTextTokens('', 'chars'), []);
});

test('computeParallaxRange scales travel proportionally with speed', () => {
  assert.equal(computeParallaxRange(0.5, 40), 20);
  assert.equal(computeParallaxRange(-0.25, 40), -10);
  assert.equal(computeParallaxRange(0, 40), 0);
});
