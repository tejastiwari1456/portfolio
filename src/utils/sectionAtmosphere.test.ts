import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DARK_ATMOSPHERE_COLORS,
  SECTION_COLOR_STOPS,
  computeScrambleFrame,
  formatHexColor,
  interpolateHexColor,
  parseHexColor,
  sampleScrollBackground,
} from './sectionAtmosphere';

test('parseHexColor and formatHexColor round-trip cleanly', () => {
  assert.deepEqual(parseHexColor('#0A0A0B'), { r: 10, g: 10, b: 11 });
  assert.deepEqual(parseHexColor('#0f1'), { r: 0, g: 255, b: 17 });
  assert.equal(formatHexColor({ r: 13, g: 17, b: 8 }), '#0D1108');
  assert.equal(formatHexColor({ r: -4, g: 300, b: 12 }), '#00FF0C');
});

test('interpolateHexColor clamps endpoints and computes midpoints', () => {
  assert.equal(interpolateHexColor('#000000', '#102030', 0), '#000000');
  assert.equal(interpolateHexColor('#000000', '#102030', 1), '#102030');
  assert.equal(interpolateHexColor('#000000', '#102030', 0.5), '#081018');
  assert.equal(interpolateHexColor('#000000', '#102030', -2), '#000000');
  assert.equal(interpolateHexColor('#000000', '#102030', 5), '#102030');
});

test('SECTION_COLOR_STOPS covers hero through footer with required dark tones', () => {
  const darkPalette = new Set(SECTION_COLOR_STOPS.map((s) => s.dark));
  assert.equal(darkPalette.has(DARK_ATMOSPHERE_COLORS.obsidian), true);
  assert.equal(darkPalette.has(DARK_ATMOSPHERE_COLORS.charcoal), true);
  assert.equal(darkPalette.has(DARK_ATMOSPHERE_COLORS.limeDark), true);
  assert.equal(SECTION_COLOR_STOPS.length >= 7, true);
});

test('sampleScrollBackground interpolates smoothly between ordered anchors', () => {
  const stops = [
    { y: 0, color: '#0A0A0B' },
    { y: 1000, color: '#0E120B' },
    { y: 2000, color: '#0F0F12' },
  ];

  assert.equal(sampleScrollBackground(-200, stops), '#0A0A0B');
  assert.equal(sampleScrollBackground(0, stops), '#0A0A0B');
  assert.equal(sampleScrollBackground(500, stops), '#0C0E0B');
  assert.equal(sampleScrollBackground(1000, stops), '#0E120B');
  assert.equal(sampleScrollBackground(2500, stops), '#0F0F12');
});

test('computeScrambleFrame preserves punctuation/spaces and resolves cleanly', () => {
  const label = '01. About me';
  const startFrame = computeScrambleFrame(label, 0, 2);
  assert.equal(startFrame.length, label.length);
  assert.equal(startFrame[2], '.');
  assert.equal(startFrame[3], ' ');
  assert.equal(startFrame[9], ' ');

  const midFrame = computeScrambleFrame(label, 0.5, 4);
  assert.equal(midFrame.slice(0, 6), label.slice(0, 6));

  const endFrame = computeScrambleFrame(label, 1, 9);
  assert.equal(endFrame, label);
});
