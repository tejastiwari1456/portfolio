import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRELOADER_NAME,
  PRELOADER_STORAGE_KEY,
  PRELOADER_TIMING,
  computeCounterValue,
  computeRingCircumference,
  formatCounter,
  getPreloaderCharDelay,
  getPreloaderTotalMs,
  hasSeenPreloader,
  markPreloaderSeen,
  type StorageLike,
} from './preloader';

function createMemoryStorage(): StorageLike {
  const map = new Map<string, string>();
  return {
    getItem: (key) => map.get(key) ?? null,
    setItem: (key, value) => {
      map.set(key, value);
    },
  };
}

test('preloader total duration stays strictly under 2.2s with 0.04s stagger and 1s split', () => {
  assert.equal(PRELOADER_TIMING.charStaggerSec, 0.04);
  assert.equal(PRELOADER_TIMING.splitDurationSec, 1.0);
  const totalMs = getPreloaderTotalMs();
  assert.ok(totalMs < PRELOADER_TIMING.totalMaxMs, `Expected ${totalMs} < 2200`);
  // Verify all characters finish sliding up before the split begins
  const lastCharEndMs =
    (getPreloaderCharDelay(PRELOADER_NAME.length - 1) +
      PRELOADER_TIMING.charDurationSec) *
    1000;
  assert.ok(
    lastCharEndMs <= PRELOADER_TIMING.splitStartMs,
    `Expected last char end ${lastCharEndMs}ms <= split start ${PRELOADER_TIMING.splitStartMs}ms`
  );
});

test('computeCounterValue progresses smoothly from 0 to 100 and clamps bounds', () => {
  assert.equal(computeCounterValue(-50), 0);
  assert.equal(computeCounterValue(0), 0);
  const mid = computeCounterValue(PRELOADER_TIMING.counterDurationMs / 2);
  assert.ok(mid > 50 && mid < 100, `Expected eased mid progress > 50, got ${mid}`);
  assert.equal(computeCounterValue(PRELOADER_TIMING.counterDurationMs), 100);
  assert.equal(computeCounterValue(5000), 100);
});

test('formatCounter pads cleanly to 3 digits', () => {
  assert.equal(formatCounter(0), '000');
  assert.equal(formatCounter(7), '007');
  assert.equal(formatCounter(42), '042');
  assert.equal(formatCounter(100), '100');
  assert.equal(formatCounter(140), '100');
  assert.equal(formatCounter(-5), '000');
});

test('computeRingCircumference returns exact positive circumference', () => {
  assert.equal(computeRingCircumference(0), 0);
  assert.equal(computeRingCircumference(-10), 0);
  assert.ok(Math.abs(computeRingCircumference(49) - 2 * Math.PI * 49) < 0.001);
});

test('sessionStorage guard marks preloader once per session and handles throwing storage', () => {
  const storage = createMemoryStorage();
  assert.equal(hasSeenPreloader(storage), false);
  markPreloaderSeen(storage);
  assert.equal(storage.getItem(PRELOADER_STORAGE_KEY), '1');
  assert.equal(hasSeenPreloader(storage), true);

  const brokenStorage: StorageLike = {
    getItem: () => {
      throw new Error('Blocked');
    },
    setItem: () => {
      throw new Error('Blocked');
    },
  };
  assert.equal(hasSeenPreloader(brokenStorage), false);
  assert.doesNotThrow(() => markPreloaderSeen(brokenStorage));
});
