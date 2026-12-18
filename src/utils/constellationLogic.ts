export interface ConstellationParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  isAccentSeed: boolean;
}

export interface ConstellationPointer {
  x: number;
  y: number;
  active: boolean;
}

export interface ConstellationPulse {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export interface ConstellationEdge {
  aIndex: number;
  bIndex: number;
  alpha: number;
  accentStrength: number;
}

export interface ConstellationBounds {
  width: number;
  height: number;
}

const DEFAULT_MAX_LINK_DIST = 148;
const POINTER_INFLUENCE_RADIUS = 195;

/**
 * Scales particle count proportionally to hero surface area while keeping
 * mobile light and desktop crisp without visual clutter.
 */
export function computeParticleCount(width: number, height: number): number {
  if (width <= 0 || height <= 0) return 0;
  const area = width * height;
  const raw = Math.round(area / 23500);
  return Math.max(24, Math.min(58, raw));
}

/**
 * Computes responsive max connection distance based on viewport width.
 */
export function computeLinkDistance(width: number): number {
  if (width < 640) return 112;
  if (width < 1024) return 132;
  return DEFAULT_MAX_LINK_DIST;
}

/**
 * Creates initial drifting particles distributed across the hero canvas.
 */
export function createConstellationParticles(
  width: number,
  height: number,
  count: number,
  randomFn: () => number = Math.random
): ConstellationParticle[] {
  const particles: ConstellationParticle[] = [];
  if (width <= 0 || height <= 0 || count <= 0) return particles;

  for (let i = 0; i < count; i++) {
    const angle = randomFn() * Math.PI * 2;
    const speed = 0.14 + randomFn() * 0.24;
    particles.push({
      x: randomFn() * width,
      y: randomFn() * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: 1.15 + randomFn() * 1.45,
      alpha: 0.28 + randomFn() * 0.42,
      isAccentSeed: i % 5 === 0,
    });
  }

  return particles;
}

/**
 * Advances particle positions, applies gentle pointer attraction/orbit,
 * expands click pulses, and keeps particles inside bounds smoothly.
 */
export function stepConstellationParticles(
  particles: ConstellationParticle[],
  bounds: ConstellationBounds,
  pointer: ConstellationPointer,
  dtScale = 1,
  pulses: ConstellationPulse[] = []
): void {
  const { width, height } = bounds;
  if (width <= 0 || height <= 0) return;

  const clampedDt = Math.max(0.2, Math.min(2.5, dtScale));

  for (let i = 0; i < particles.length; i++) {
    const p = particles[i];

    // Gentle magnetic drift toward active pointer within influence radius
    if (pointer.active) {
      const dx = pointer.x - p.x;
      const dy = pointer.y - p.y;
      const distSq = dx * dx + dy * dy;
      const maxSq = POINTER_INFLUENCE_RADIUS * POINTER_INFLUENCE_RADIUS;
      if (distSq > 36 && distSq < maxSq) {
        const dist = Math.sqrt(distSq);
        const falloff = 1 - dist / POINTER_INFLUENCE_RADIUS;
        // Soft orbital pull: nudge slightly inward and tangentially
        const pull = falloff * 0.014 * clampedDt;
        p.vx += (dx / dist) * pull;
        p.vy += (dy / dist) * pull;
      }
    }

    // Subtle radial ripple from user click pulses
    for (let j = 0; j < pulses.length; j++) {
      const pulse = pulses[j];
      const dx = p.x - pulse.x;
      const dy = p.y - pulse.y;
      const dist = Math.hypot(dx, dy);
      if (dist > 1 && Math.abs(dist - pulse.radius) < 36) {
        const push = pulse.alpha * 0.06 * clampedDt;
        p.vx += (dx / dist) * push;
        p.vy += (dy / dist) * push;
      }
    }

    // Soft speed cap + gentle velocity damping so motion stays calm
    const speed = Math.hypot(p.vx, p.vy);
    if (speed > 0.72) {
      p.vx *= 0.94;
      p.vy *= 0.94;
    } else if (speed < 0.12 && speed > 0) {
      const boost = 0.14 / speed;
      p.vx *= 1 + (boost - 1) * 0.04;
      p.vy *= 1 + (boost - 1) * 0.04;
    }

    p.x += p.vx * clampedDt;
    p.y += p.vy * clampedDt;

    // Smooth boundary wrap with slight margin so edges never pop visibly
    const margin = 12;
    if (p.x < -margin) p.x = width + margin;
    else if (p.x > width + margin) p.x = -margin;

    if (p.y < -margin) p.y = height + margin;
    else if (p.y > height + margin) p.y = -margin;
  }

  // Advance and prune pulses
  for (let j = pulses.length - 1; j >= 0; j--) {
    const pulse = pulses[j];
    pulse.radius += 3.6 * clampedDt;
    pulse.alpha = Math.max(0, 1 - pulse.radius / pulse.maxRadius);
    if (pulse.radius >= pulse.maxRadius) {
      pulses.splice(j, 1);
    }
  }
}

/**
 * Computes constellation edges within `maxLinkDist` and measures how strongly
 * each edge is energized by proximity to the active pointer.
 */
export function computeConstellationEdges(
  particles: readonly ConstellationParticle[],
  maxLinkDist: number,
  pointer: ConstellationPointer
): ConstellationEdge[] {
  const edges: ConstellationEdge[] = [];
  if (maxLinkDist <= 0 || particles.length < 2) return edges;

  const maxDistSq = maxLinkDist * maxLinkDist;
  const pointerRadiusSq = POINTER_INFLUENCE_RADIUS * POINTER_INFLUENCE_RADIUS;

  for (let i = 0; i < particles.length; i++) {
    const a = particles[i];
    for (let j = i + 1; j < particles.length; j++) {
      const b = particles[j];
      const dx = a.x - b.x;
      const dy = a.y - b.y;
      const distSq = dx * dx + dy * dy;

      if (distSq <= maxDistSq) {
        const dist = Math.sqrt(distSq);
        const proximity = 1 - dist / maxLinkDist;

        let accentStrength = 0;
        if (pointer.active) {
          const midX = (a.x + b.x) * 0.5;
          const midY = (a.y + b.y) * 0.5;
          const pdx = midX - pointer.x;
          const pdy = midY - pointer.y;
          const pDistSq = pdx * pdx + pdy * pdy;
          if (pDistSq < pointerRadiusSq) {
            accentStrength = 1 - Math.sqrt(pDistSq) / POINTER_INFLUENCE_RADIUS;
          }
        }

        edges.push({
          aIndex: i,
          bIndex: j,
          alpha: proximity,
          accentStrength,
        });
      }
    }
  }

  return edges;
}
