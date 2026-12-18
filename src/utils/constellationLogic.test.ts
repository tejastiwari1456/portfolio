import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeParticleCount,
  computeLinkDistance,
  createConstellationParticles,
  stepConstellationParticles,
  computeConstellationEdges,
  ConstellationParticle,
  ConstellationPulse,
} from './constellationLogic';

test('computeParticleCount scales safely with viewport dimensions', () => {
  assert.equal(computeParticleCount(0, 900), 0);
  const mobileCount = computeParticleCount(375, 812);
  const desktopCount = computeParticleCount(1440, 900);

  assert.ok(mobileCount >= 24 && mobileCount <= 32);
  assert.ok(desktopCount >= 45 && desktopCount <= 58);
  assert.ok(desktopCount > mobileCount);
});

test('computeLinkDistance scales cleanly across breakpoints', () => {
  assert.ok(computeLinkDistance(375) < computeLinkDistance(768));
  assert.ok(computeLinkDistance(768) < computeLinkDistance(1440));
});

test('createConstellationParticles generates bounded particles deterministically', () => {
  let seed = 0.25;
  const rng = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };

  const particles = createConstellationParticles(1200, 800, 20, rng);
  assert.equal(particles.length, 20);
  for (const p of particles) {
    assert.ok(p.x >= 0 && p.x <= 1200);
    assert.ok(p.y >= 0 && p.y <= 800);
    assert.ok(p.radius >= 1.15 && p.radius <= 2.65);
  }
});

test('stepConstellationParticles moves particles, wraps bounds, and advances pulses', () => {
  const particles: ConstellationParticle[] = [
    { x: 100, y: 100, vx: 0.5, vy: 0.2, radius: 1.5, alpha: 0.5, isAccentSeed: true },
    { x: 805, y: 400, vx: 8, vy: 0, radius: 1.5, alpha: 0.5, isAccentSeed: false },
  ];
  const pulses: ConstellationPulse[] = [
    { x: 100, y: 100, radius: 10, maxRadius: 50, alpha: 0.8 },
  ];

  stepConstellationParticles(
    particles,
    { width: 800, height: 600 },
    { x: 120, y: 120, active: true },
    1,
    pulses
  );

  assert.ok(particles[0].x > 100);
  assert.ok(particles[0].y > 100);
  // Second particle moved past width + margin (812) and wrapped around to left margin
  assert.ok(particles[1].x < 0);
  // Pulse expanded and decayed
  assert.ok(pulses[0].radius > 10);
  assert.ok(pulses[0].alpha < 0.8);
});

test('computeConstellationEdges connects close particles and energizes pointer-nearby links', () => {
  const particles: ConstellationParticle[] = [
    { x: 100, y: 100, vx: 0, vy: 0, radius: 1.5, alpha: 0.5, isAccentSeed: false },
    { x: 160, y: 100, vx: 0, vy: 0, radius: 1.5, alpha: 0.5, isAccentSeed: false },
    { x: 500, y: 500, vx: 0, vy: 0, radius: 1.5, alpha: 0.5, isAccentSeed: false },
  ];

  const edges = computeConstellationEdges(particles, 140, {
    x: 130,
    y: 100,
    active: true,
  });

  assert.equal(edges.length, 1);
  assert.equal(edges[0].aIndex, 0);
  assert.equal(edges[0].bIndex, 1);
  assert.ok(edges[0].alpha > 0.5);
  assert.ok(edges[0].accentStrength > 0.9);
});
