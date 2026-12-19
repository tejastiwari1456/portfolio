import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HERO_SCENE_LIMITS,
  capDpr,
  computeHeroStackingValues,
  computeParallaxDepthOffset,
  computeTiltAngles,
  resolveMarqueeDirection,
  splitHeadlineLinesIntoWords,
  wrapMarqueeOffset,
} from './heroScene';

test('capDpr clamps devicePixelRatio strictly at 1.5', () => {
  assert.equal(capDpr(0), 1);
  assert.equal(capDpr(-2), 1);
  assert.equal(capDpr(1), 1);
  assert.equal(capDpr(1.25), 1.25);
  assert.equal(capDpr(2), 1.5);
  assert.equal(capDpr(3), HERO_SCENE_LIMITS.maxDpr);
});

test('computeParallaxDepthOffset never exceeds 20px max movement', () => {
  assert.deepEqual(computeParallaxDepthOffset(0, 0), { x: 0, y: 0 });
  assert.deepEqual(computeParallaxDepthOffset(1, -1, 1), { x: 20, y: -20 });
  assert.deepEqual(computeParallaxDepthOffset(5, -5, 1), { x: 20, y: -20 });
  assert.deepEqual(computeParallaxDepthOffset(1, 0.5, 0.5), { x: 10, y: 5 });
});

test('computeTiltAngles clamps portrait 3D tilt strictly within ±8 degrees', () => {
  assert.deepEqual(computeTiltAngles(0, 0), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(computeTiltAngles(1, 1), { rotateX: -8, rotateY: 8 });
  assert.deepEqual(computeTiltAngles(-3, -4), { rotateX: 8, rotateY: -8 });
});

test('resolveMarqueeDirection flips cleanly on scroll direction change and ignores tiny jitter', () => {
  assert.equal(resolveMarqueeDirection(12, 1), -1);
  assert.equal(resolveMarqueeDirection(-12, -1), 1);
  assert.equal(resolveMarqueeDirection(0.4, -1), -1);
  assert.equal(resolveMarqueeDirection(-0.2, 1), 1);
});

test('wrapMarqueeOffset keeps offset seamlessly inside [-trackWidth, 0)', () => {
  assert.equal(wrapMarqueeOffset(-100, 1000), -100);
  assert.equal(wrapMarqueeOffset(-1150, 1000), -150);
  assert.equal(wrapMarqueeOffset(50, 1000), -950);
  assert.equal(wrapMarqueeOffset(0, 1000), 0);
  assert.equal(wrapMarqueeOffset(-100, 0), 0);
});

test('computeHeroStackingValues scales down to 0.92, blurs slightly, and lifts on scroll', () => {
  const start = computeHeroStackingValues(0, 900);
  assert.equal(start.scale, 1);
  assert.equal(start.blurPx, 0);
  assert.equal(start.yPx, 0);
  assert.equal(start.opacity, 1);

  const mid = computeHeroStackingValues(450, 900);
  assert.equal(mid.scale, 0.96);
  assert.equal(mid.blurPx, 3);
  assert.equal(mid.yPx, -28);

  const end = computeHeroStackingValues(1400, 900);
  assert.equal(end.scale, 0.92);
  assert.equal(end.blurPx, 6);
  assert.equal(end.yPx, -56);
  assert.equal(end.opacity, 0.72);
});

test('splitHeadlineLinesIntoWords preserves line breaks and word order', () => {
  assert.deepEqual(
    splitHeadlineLinesIntoWords('I build intelligent\nsoftware, end to end'),
    [
      ['I', 'build', 'intelligent'],
      ['software,', 'end', 'to', 'end'],
    ]
  );
  assert.deepEqual(splitHeadlineLinesIntoWords(''), []);
});
