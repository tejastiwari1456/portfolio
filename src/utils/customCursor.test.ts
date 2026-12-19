import assert from 'node:assert/strict';
import test from 'node:test';
import {
  CURSOR_CONFIG,
  getCursorRingVisuals,
  lerpPoint,
  resolveCursorMode,
} from './customCursor.ts';

test('CURSOR_CONFIG matches specified dot, ring, lerp, and magnetic specs', () => {
  assert.equal(CURSOR_CONFIG.dotSizePx, 10);
  assert.equal(CURSOR_CONFIG.ringSizePx, 36);
  assert.equal(CURSOR_CONFIG.ringLerp, 0.15);
  assert.equal(CURSOR_CONFIG.linkRingSizePx, 64);
  assert.equal(CURSOR_CONFIG.labelRingSizePx, 80);
  assert.equal(CURSOR_CONFIG.magneticRadiusPx, 80);
  assert.equal(CURSOR_CONFIG.magneticStrength, 0.35);
  assert.ok(CURSOR_CONFIG.clickScale > 0 && CURSOR_CONFIG.clickScale < 1);
});

test('lerpPoint interpolates toward target at 0.15 per frame and converges monotonically', () => {
  const step1 = lerpPoint({ x: 0, y: 0 }, { x: 100, y: 200 });
  assert.ok(Math.abs(step1.x - 15) < 1e-6);
  assert.ok(Math.abs(step1.y - 30) < 1e-6);

  const step2 = lerpPoint(step1, { x: 100, y: 200 });
  assert.ok(Math.abs(step2.x - 27.75) < 1e-6);
  assert.ok(Math.abs(step2.y - 55.5) < 1e-6);

  const clampedHigh = lerpPoint({ x: 10, y: 10 }, { x: 50, y: 50 }, 1.5);
  assert.deepEqual(clampedHigh, { x: 50, y: 50 });

  const clampedLow = lerpPoint({ x: 10, y: 10 }, { x: 50, y: 50 }, -0.5);
  assert.deepEqual(clampedLow, { x: 10, y: 10 });
});

test('resolveCursorMode prioritizes view, then link (even over drag zone), then drag, then default', () => {
  assert.equal(
    resolveCursorMode({ overView: true, overDrag: true, overLink: true }),
    'view'
  );
  assert.equal(
    resolveCursorMode({ overView: false, overDrag: true, overLink: true }),
    'link'
  );
  assert.equal(
    resolveCursorMode({ overView: false, overDrag: true, overLink: false }),
    'drag'
  );
  assert.equal(
    resolveCursorMode({ overView: false, overDrag: false, overLink: true }),
    'link'
  );
  assert.equal(
    resolveCursorMode({ overView: false, overDrag: false, overLink: false }),
    'default'
  );
});

test('getCursorRingVisuals returns exact sizes, labels, blend mode, and press shrink', () => {
  const def = getCursorRingVisuals('default', false);
  assert.equal(def.sizePx, 36);
  assert.equal(def.label, null);
  assert.equal(def.blendDifference, false);
  assert.equal(def.showDot, true);
  assert.equal(def.scale, 1);

  const link = getCursorRingVisuals('link', false);
  assert.equal(link.sizePx, 64);
  assert.equal(link.label, null);
  assert.equal(link.blendDifference, true);
  assert.equal(link.showDot, true);
  assert.equal(link.scale, 1);

  const view = getCursorRingVisuals('view', false);
  assert.equal(view.sizePx, 80);
  assert.equal(view.label, 'View');
  assert.equal(view.blendDifference, false);
  assert.equal(view.showDot, false);
  assert.equal(view.scale, 1);

  const drag = getCursorRingVisuals('drag', false);
  assert.equal(drag.sizePx, 80);
  assert.equal(drag.label, 'Drag');
  assert.equal(drag.blendDifference, false);
  assert.equal(drag.showDot, false);
  assert.equal(drag.scale, 1);

  const pressedLink = getCursorRingVisuals('link', true);
  assert.equal(pressedLink.scale, CURSOR_CONFIG.clickScale);
  assert.ok(pressedLink.scale < 1);
});
