import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROJECT_METRICS,
  PROJECT_STACK_CONFIG,
  computeCountUpValue,
  computeImageParallaxOffset,
  computeStackCardStyle,
  computeViewCursorTarget,
} from './projectsScroll';

test('PROJECT_STACK_CONFIG matches requested scale, parallax, and cursor size specs', () => {
  assert.equal(PROJECT_STACK_CONFIG.coveredMinScale, 0.94);
  assert.equal(PROJECT_STACK_CONFIG.imageParallaxSlowdown, 0.08);
  assert.equal(PROJECT_STACK_CONFIG.viewCursorSizePx, 80);
});

test('computeStackCardStyle transitions smoothly from 1.0 to 0.94 and dims', () => {
  const start = computeStackCardStyle(0);
  assert.equal(start.scale, 1);
  assert.equal(start.dimOpacity, 0);
  assert.equal(start.contentOpacity, 1);

  const mid = computeStackCardStyle(0.5);
  assert.equal(mid.scale, 0.97);
  assert.ok(mid.dimOpacity > 0 && mid.dimOpacity < PROJECT_STACK_CONFIG.coveredMaxDimOpacity);

  const end = computeStackCardStyle(1);
  assert.equal(end.scale, 0.94);
  assert.equal(end.dimOpacity, PROJECT_STACK_CONFIG.coveredMaxDimOpacity);
  assert.ok(end.contentOpacity < 1);
});

test('computeImageParallaxOffset produces symmetric 8%-slower travel', () => {
  assert.equal(computeImageParallaxOffset(0.5, 500), 0);
  const top = computeImageParallaxOffset(0, 500);
  const bottom = computeImageParallaxOffset(1, 500);
  assert.equal(top, -40);
  assert.equal(bottom, 40);
  assert.equal(computeImageParallaxOffset(0.5, 0), 0);
});

test('computeCountUpValue eases monotonically from 0 to target', () => {
  assert.equal(computeCountUpValue(70, 0), 0);
  const mid = computeCountUpValue(70, 0.5);
  assert.ok(mid > 35 && mid < 70);
  assert.equal(computeCountUpValue(70, 1), 70);
  assert.equal(computeCountUpValue(70, 1.5), 70);
});

test('computeViewCursorTarget clamps inside the preview frame', () => {
  const rect = { left: 100, top: 200, width: 800, height: 450 };
  assert.deepEqual(computeViewCursorTarget(500, 425, rect), { x: 400, y: 225 });
  assert.deepEqual(computeViewCursorTarget(50, 150, rect), { x: 20, y: 20 });
  assert.deepEqual(computeViewCursorTarget(1200, 900, rect), { x: 780, y: 430 });
});

test('PROJECT_METRICS provides factual metrics for both flagship projects', () => {
  assert.ok(PROJECT_METRICS['simlab-competency-hub'].length >= 3);
  assert.ok(PROJECT_METRICS['ai-interview-system'].length >= 3);
});
