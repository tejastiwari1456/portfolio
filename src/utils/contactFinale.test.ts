import test from 'node:test';
import assert from 'node:assert/strict';
import {
  canUseFixedRevealFooter,
  computeFooterRevealProgress,
  computeOrbTargetOffset,
  formatIstClock,
  splitHeadingWords,
} from './contactFinale';

test('splitHeadingWords separates headline into clean non-empty words', () => {
  assert.deepEqual(splitHeadingWords("Let's build something together."), [
    "Let's",
    'build',
    'something',
    'together.',
  ]);
  assert.deepEqual(splitHeadingWords('   extra   spaces  '), ['extra', 'spaces']);
});

test('computeOrbTargetOffset tracks pointer and clamps within section bounds', () => {
  const bounds = { left: 100, top: 200, width: 1000, height: 600 };
  assert.deepEqual(computeOrbTargetOffset(600, 500, bounds), { x: 0, y: 0 });

  const right = computeOrbTargetOffset(2000, 500, bounds, 0.4);
  assert.equal(right.x, 400);
  assert.equal(right.y, 0);

  const subtle = computeOrbTargetOffset(700, 600, bounds, 0.4);
  assert.equal(subtle.x, 65);
  assert.equal(subtle.y, 65);
});

test('formatIstClock converts UTC timestamp accurately to Asia/Kolkata (+05:30)', () => {
  const utc = new Date('2026-12-18T10:15:30.000Z');
  assert.equal(formatIstClock(utc), '15:45:30 IST');

  const midnightRollover = new Date('2026-12-18T18:30:05.000Z');
  assert.equal(formatIstClock(midnightRollover), '00:00:05 IST');
});

test('computeFooterRevealProgress clamps across the final footer span', () => {
  assert.equal(computeFooterRevealProgress(4000, 5000, 500), 0);
  assert.equal(computeFooterRevealProgress(4500, 5000, 500), 0);
  assert.equal(computeFooterRevealProgress(4750, 5000, 500), 0.5);
  assert.equal(computeFooterRevealProgress(5000, 5000, 500), 1);
  assert.equal(computeFooterRevealProgress(5300, 5000, 500), 1);
});

test('canUseFixedRevealFooter guards short viewports and reduced motion', () => {
  assert.equal(canUseFixedRevealFooter(460, 900, false), true);
  assert.equal(canUseFixedRevealFooter(460, 900, true), false);
  assert.equal(canUseFixedRevealFooter(850, 700, false), false);
});
