import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_HEADING_TEXT,
  ABOUT_SEQUENCE_CONFIG,
  computeCardFanProgress,
  computeCardRotationDeg,
  computeCardStackOrigins,
  computeProgressLineScale,
  computeWordOpacity,
  splitHeadingIntoWords,
} from './aboutScrollSequence';

test('splitHeadingIntoWords returns exact 7 words of the About heading', () => {
  const words = splitHeadingIntoWords(ABOUT_HEADING_TEXT);
  assert.deepEqual(words, [
    'Engineered',
    'for',
    'clarity,',
    'scale,',
    'and',
    'real-world',
    'impact.',
  ]);
});

test('computeWordOpacity illuminates words sequentially from 0.15 to 1.0', () => {
  const total = 7;
  // Before phase starts, every word sits at 15%
  for (let i = 0; i < total; i++) {
    assert.equal(computeWordOpacity(0, i, total), 0.15);
  }
  // Mid-phase: early words brighter than late words
  const midFirst = computeWordOpacity(0.24, 0, total);
  const midLast = computeWordOpacity(0.24, total - 1, total);
  assert.equal(midFirst, 1);
  assert.equal(midLast, 0.15);
  assert.ok(computeWordOpacity(0.24, 3, total) > midLast);
  // After words phase ends, all words reach 100%
  for (let i = 0; i < total; i++) {
    assert.equal(computeWordOpacity(ABOUT_SEQUENCE_CONFIG.wordsPhaseEnd, i, total), 1);
    assert.equal(computeWordOpacity(1, i, total), 1);
  }
});

test('computeCardStackOrigins pulls 2x2 grid cards to the shared center with slight deck step', () => {
  const rects = [
    { left: 0, top: 0, width: 200, height: 150 },
    { left: 220, top: 0, width: 200, height: 150 },
    { left: 0, top: 170, width: 200, height: 150 },
    { left: 220, top: 170, width: 200, height: 150 },
  ];
  const origins = computeCardStackOrigins(rects, 4);
  assert.equal(origins.length, 4);
  // Top-left card moves right & down toward center; bottom-right moves left & up
  assert.ok(origins[0].x > 0 && origins[0].y > 0);
  assert.ok(origins[1].x < 0 && origins[1].y > 0);
  assert.ok(origins[2].x > 0 && origins[2].y < 0);
  assert.ok(origins[3].x < 0 && origins[3].y < 0);
});

test('computeCardFanProgress staggers cards monotonically inside cards phase', () => {
  assert.equal(computeCardFanProgress(0.1, 0, 4), 0);
  assert.ok(
    computeCardFanProgress(0.65, 0, 4) > computeCardFanProgress(0.65, 3, 4)
  );
  for (let i = 0; i < 4; i++) {
    assert.equal(computeCardFanProgress(1, i, 4), 1);
  }
});

test('computeCardRotationDeg interpolates strictly from -3deg to 0deg', () => {
  assert.equal(computeCardRotationDeg(0), -3);
  assert.equal(computeCardRotationDeg(0.5), -1.5);
  assert.equal(computeCardRotationDeg(1), 0);
  assert.equal(computeCardRotationDeg(-2), -3);
  assert.equal(computeCardRotationDeg(2), 0);
});

test('computeProgressLineScale clamps horizontal lime fill cleanly to [0, 1]', () => {
  assert.equal(computeProgressLineScale(-0.5), 0);
  assert.equal(computeProgressLineScale(0), 0);
  assert.equal(computeProgressLineScale(0.42), 0.42);
  assert.equal(computeProgressLineScale(1.8), 1);
});
