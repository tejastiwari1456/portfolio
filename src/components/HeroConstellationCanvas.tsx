import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  computeConstellationEdges,
  computeLinkDistance,
  computeParticleCount,
  ConstellationBounds,
  ConstellationParticle,
  ConstellationPointer,
  ConstellationPulse,
  createConstellationParticles,
  stepConstellationParticles,
} from '../utils/constellationLogic';
import {
  capDpr,
  computeParallaxDepthOffset,
  HERO_SCENE_LIMITS,
} from '../utils/heroScene';

const POINTER_LINK_RADIUS = 175;

interface MeshOrb {
  baseX: number;
  baseY: number;
  radiusRatio: number;
  driftX: number;
  driftY: number;
  speed: number;
  phase: number;
  depth: number;
  isPrimaryLime: boolean;
}

const MESH_ORBS: readonly MeshOrb[] = [
  { baseX: 0.74, baseY: 0.34, radiusRatio: 0.44, driftX: 0.055, driftY: 0.045, speed: 0.00028, phase: 0.4, depth: 1.0, isPrimaryLime: true },
  { baseX: 0.22, baseY: 0.68, radiusRatio: 0.40, driftX: 0.048, driftY: 0.05, speed: 0.00022, phase: 2.1, depth: 0.7, isPrimaryLime: true },
  { baseX: 0.48, baseY: 0.16, radiusRatio: 0.36, driftX: 0.04, driftY: 0.035, speed: 0.00034, phase: 4.3, depth: 0.5, isPrimaryLime: false },
];

/**
 * Lightweight HTML5 canvas combining an animated lime & near-black mesh gradient
 * with an interactive particle constellation that reacts to cursor depth
 * (max 20px parallax movement) with DPR strictly capped at 1.5.
 */
export const HeroConstellationCanvas: React.FC = () => {
  const prefersReduced = Boolean(useReducedMotion());
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<ConstellationParticle[]>([]);
  const pulsesRef = useRef<ConstellationPulse[]>([]);
  const boundsRef = useRef<ConstellationBounds>({ width: 0, height: 0 });
  const pointerRef = useRef<ConstellationPointer>({
    x: -9999,
    y: -9999,
    active: false,
  });
  // Normalized pointer (-1..1) and damped parallax offset (max 20px)
  const targetNormRef = useRef({ nx: 0, ny: 0 });
  const smoothNormRef = useRef({ nx: 0, ny: 0 });
  const isVisibleRef = useRef(true);
  const isDarkRef = useRef(
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true
  );

  const [particleCount, setParticleCount] = useState(0);
  const [isDark, setIsDark] = useState(() => isDarkRef.current);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId: number | null = null;
    let lastTimestamp = performance.now();

    const syncCanvasSize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const dpr = capDpr(window.devicePixelRatio || 1, HERO_SCENE_LIMITS.maxDpr);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.dataset.dpr = String(dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const prevBounds = boundsRef.current;
      boundsRef.current = { width, height };

      const targetCount = computeParticleCount(width, height);
      if (
        particlesRef.current.length === 0 ||
        Math.abs(targetCount - particlesRef.current.length) > 6
      ) {
        particlesRef.current = createConstellationParticles(
          width,
          height,
          targetCount
        );
      } else if (prevBounds.width > 0 && prevBounds.height > 0) {
        const sx = width / prevBounds.width;
        const sy = height / prevBounds.height;
        for (const p of particlesRef.current) {
          p.x *= sx;
          p.y *= sy;
        }
      }

      setParticleCount(particlesRef.current.length);
    };

    const drawFrame = (now: number) => {
      const { width, height } = boundsRef.current;
      if (width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);

      const dark = isDarkRef.current;
      const maxDim = Math.max(width, height);

      // Smoothly damp normalized cursor parallax so movement stays buttery
      if (prefersReduced) {
        smoothNormRef.current.nx = 0;
        smoothNormRef.current.ny = 0;
      } else {
        smoothNormRef.current.nx +=
          (targetNormRef.current.nx - smoothNormRef.current.nx) * 0.06;
        smoothNormRef.current.ny +=
          (targetNormRef.current.ny - smoothNormRef.current.ny) * 0.06;
      }

      const globalParallax = computeParallaxDepthOffset(
        smoothNormRef.current.nx,
        smoothNormRef.current.ny,
        1,
        HERO_SCENE_LIMITS.maxParallaxPx
      );
      canvas.dataset.parallaxX = String(globalParallax.x);
      canvas.dataset.parallaxY = String(globalParallax.y);

      // 0. Animated lime & near-black radial mesh gradient layer with parallax depth
      for (let i = 0; i < MESH_ORBS.length; i++) {
        const orb = MESH_ORBS[i];
        const driftX = prefersReduced
          ? 0
          : Math.sin(now * orb.speed + orb.phase) * orb.driftX * width;
        const driftY = prefersReduced
          ? 0
          : Math.cos(now * orb.speed * 0.85 + orb.phase) * orb.driftY * height;
        const orbOffset = computeParallaxDepthOffset(
          smoothNormRef.current.nx,
          smoothNormRef.current.ny,
          orb.depth,
          HERO_SCENE_LIMITS.maxParallaxPx
        );
        const cx = orb.baseX * width + driftX + orbOffset.x;
        const cy = orb.baseY * height + driftY + orbOffset.y;
        const r = orb.radiusRatio * maxDim;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
        if (orb.isPrimaryLime) {
          if (dark) {
            grad.addColorStop(0, 'rgba(198, 244, 50, 0.14)');
            grad.addColorStop(0.45, 'rgba(198, 244, 50, 0.045)');
            grad.addColorStop(1, 'rgba(10, 10, 11, 0)');
          } else {
            grad.addColorStop(0, 'rgba(198, 244, 50, 0.22)');
            grad.addColorStop(0.48, 'rgba(110, 148, 0, 0.06)');
            grad.addColorStop(1, 'rgba(247, 247, 245, 0)');
          }
        } else if (dark) {
          grad.addColorStop(0, 'rgba(34, 42, 16, 0.34)');
          grad.addColorStop(0.55, 'rgba(18, 20, 16, 0.14)');
          grad.addColorStop(1, 'rgba(10, 10, 11, 0)');
        } else {
          grad.addColorStop(0, 'rgba(90, 120, 0, 0.08)');
          grad.addColorStop(1, 'rgba(247, 247, 245, 0)');
        }

        ctx.fillStyle = grad;
        const x0 = Math.max(0, cx - r);
        const y0 = Math.max(0, cy - r);
        const x1 = Math.min(width, cx + r);
        const y1 = Math.min(height, cy + r);
        if (x1 > x0 && y1 > y0) {
          ctx.fillRect(x0, y0, x1 - x0, y1 - y0);
        }
      }

      const particles = particlesRef.current;
      const pointer = pointerRef.current;
      const maxLinkDist = computeLinkDistance(width);
      const edges = computeConstellationEdges(particles, maxLinkDist, pointer);

      const baseRgb = dark ? '244, 244, 245' : '10, 10, 11';
      const accentRgb = dark ? '198, 244, 50' : '61, 90, 0';

      // Helper for each particle's depth-layered parallax offset (<= 20px)
      const getParticlePos = (p: ConstellationParticle) => {
        if (prefersReduced) return { x: p.x, y: p.y };
        const depth = Math.min(1, Math.max(0.25, p.radius / 2.2));
        const off = computeParallaxDepthOffset(
          smoothNormRef.current.nx,
          smoothNormRef.current.ny,
          depth,
          HERO_SCENE_LIMITS.maxParallaxPx
        );
        return { x: p.x + off.x, y: p.y + off.y };
      };

      // 1. Draw constellation edges between neighboring nodes
      ctx.lineWidth = 0.85;
      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const a = getParticlePos(particles[edge.aIndex]);
        const b = getParticlePos(particles[edge.bIndex]);

        if (edge.accentStrength > 0.04) {
          const strokeAlpha =
            edge.alpha * (dark ? 0.14 : 0.12) +
            edge.accentStrength * (dark ? 0.30 : 0.25);
          ctx.strokeStyle = `rgba(${accentRgb}, ${strokeAlpha.toFixed(3)})`;
        } else {
          const strokeAlpha = edge.alpha * (dark ? 0.11 : 0.085);
          ctx.strokeStyle = `rgba(${baseRgb}, ${strokeAlpha.toFixed(3)})`;
        }

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // 2. Draw interactive filaments from active pointer to nearest particles
      if (pointer.active && !prefersReduced) {
        const pointerRadiusSq = POINTER_LINK_RADIUS * POINTER_LINK_RADIUS;
        ctx.lineWidth = 0.9;
        for (let i = 0; i < particles.length; i++) {
          const pos = getParticlePos(particles[i]);
          const dx = pos.x - pointer.x;
          const dy = pos.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < pointerRadiusSq) {
            const dist = Math.sqrt(distSq);
            const strength = 1 - dist / POINTER_LINK_RADIUS;
            const alpha = strength * (dark ? 0.32 : 0.24);
            ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(pos.x, pos.y);
            ctx.stroke();
          }
        }
      }

      // 3. Draw expanding ripple rings from click pulses
      const pulses = pulsesRef.current;
      for (let i = 0; i < pulses.length; i++) {
        const pulse = pulses[i];
        ctx.strokeStyle = `rgba(${accentRgb}, ${(pulse.alpha * (dark ? 0.24 : 0.18)).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 4. Draw constellation star nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const pos = getParticlePos(p);
        let pointerBoost = 0;
        if (pointer.active) {
          const dist = Math.hypot(pos.x - pointer.x, pos.y - pointer.y);
          if (dist < POINTER_LINK_RADIUS) {
            pointerBoost = 1 - dist / POINTER_LINK_RADIUS;
          }
        }

        const useAccent = p.isAccentSeed || pointerBoost > 0.2;
        const nodeAlpha = useAccent
          ? Math.min(dark ? 0.78 : 0.62, p.alpha * 0.65 + pointerBoost * 0.42)
          : p.alpha * (dark ? 0.44 : 0.36);

        ctx.fillStyle = `rgba(${useAccent ? accentRgb : baseRgb}, ${nodeAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, p.radius + pointerBoost * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      if (!isVisibleRef.current || document.hidden || prefersReduced) {
        rafId = null;
        return;
      }

      const elapsedMs = Math.min(48, Math.max(8, now - lastTimestamp));
      lastTimestamp = now;
      const dtScale = elapsedMs / 16.667;

      stepConstellationParticles(
        particlesRef.current,
        boundsRef.current,
        pointerRef.current,
        dtScale,
        pulsesRef.current
      );
      drawFrame(now);

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReduced) {
        drawFrame(performance.now());
        return;
      }
      if (rafId === null && isVisibleRef.current && !document.hidden) {
        lastTimestamp = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    syncCanvasSize();
    drawFrame(performance.now());
    startLoop();

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReduced || e.pointerType === 'touch') return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside =
        x >= -20 && x <= rect.width + 20 && y >= -20 && y <= rect.height + 20;

      pointerRef.current.x = x;
      pointerRef.current.y = y;
      pointerRef.current.active = inside;
      canvas.dataset.pointerActive = inside ? 'true' : 'false';

      if (inside && rect.width > 0 && rect.height > 0) {
        targetNormRef.current.nx = (x / rect.width) * 2 - 1;
        targetNormRef.current.ny = (y / rect.height) * 2 - 1;
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (prefersReduced) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
        pulsesRef.current.push({
          x,
          y,
          radius: 6,
          maxRadius: 175,
          alpha: 0.85,
        });
        if (pulsesRef.current.length > 4) {
          pulsesRef.current.shift();
        }
      }
    };

    const handleMouseLeave = () => {
      pointerRef.current.active = false;
      targetNormRef.current.nx = 0;
      targetNormRef.current.ny = 0;
      canvas.dataset.pointerActive = 'false';
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const io =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) return;
              isVisibleRef.current = entry.isIntersecting;
              if (entry.isIntersecting) {
                startLoop();
              } else {
                stopLoop();
              }
            },
            { threshold: 0.02 }
          )
        : null;
    if (io) io.observe(canvas);

    const themeObserver = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains('dark');
      if (nextDark !== isDarkRef.current) {
        isDarkRef.current = nextDark;
        setIsDark(nextDark);
        drawFrame(performance.now());
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            syncCanvasSize();
            drawFrame(performance.now());
          })
        : null;
    if (ro && canvas.parentElement) ro.observe(canvas.parentElement);

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      stopLoop();
      io?.disconnect();
      themeObserver.disconnect();
      ro?.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.documentElement.removeEventListener(
        'mouseleave',
        handleMouseLeave
      );
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="hero-constellation-canvas"
      data-particle-count={particleCount}
      data-theme-mode={isDark ? 'dark' : 'light'}
      data-pointer-active="false"
      data-dpr="1"
      className="pointer-events-none absolute inset-0 w-full h-full opacity-100"
      style={{
        maskImage:
          'radial-gradient(ellipse 96% 92% at 50% 48%, black 52%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 96% 92% at 50% 48%, black 52%, transparent 100%)',
      }}
    />
  );
};
