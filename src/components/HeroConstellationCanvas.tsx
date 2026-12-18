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

const POINTER_LINK_RADIUS = 165;

/**
 * Subtle, interactive HTML5 canvas constellation background for the Hero section.
 * Tracks pointer movement non-blockingly across the hero, supports click ripple
 * impulses, adapts to dark/light themes, pauses off-screen, and respects
 * prefers-reduced-motion.
 */
export const HeroConstellationCanvas: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<ConstellationParticle[]>([]);
  const pulsesRef = useRef<ConstellationPulse[]>([]);
  const boundsRef = useRef<ConstellationBounds>({ width: 0, height: 0 });
  const pointerRef = useRef<ConstellationPointer>({
    x: -9999,
    y: -9999,
    active: false,
  });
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
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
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
        // Proportionally remap existing particles on smooth viewport resize
        const sx = width / prevBounds.width;
        const sy = height / prevBounds.height;
        for (const p of particlesRef.current) {
          p.x *= sx;
          p.y *= sy;
        }
      }

      setParticleCount(particlesRef.current.length);
    };

    const drawFrame = () => {
      const { width, height } = boundsRef.current;
      if (width <= 0 || height <= 0) return;

      ctx.clearRect(0, 0, width, height);

      const particles = particlesRef.current;
      const pointer = pointerRef.current;
      const dark = isDarkRef.current;
      const maxLinkDist = computeLinkDistance(width);
      const edges = computeConstellationEdges(particles, maxLinkDist, pointer);

      // Base and accent palettes calibrated for contrast without visual clutter
      const baseRgb = dark ? '244, 244, 245' : '10, 10, 11';
      const accentRgb = dark ? '198, 244, 50' : '61, 90, 0';

      // 1. Draw constellation edges between neighboring nodes
      ctx.lineWidth = 0.85;
      for (let i = 0; i < edges.length; i++) {
        const edge = edges[i];
        const a = particles[edge.aIndex];
        const b = particles[edge.bIndex];

        if (edge.accentStrength > 0.04) {
          const strokeAlpha =
            edge.alpha * (dark ? 0.12 : 0.11) +
            edge.accentStrength * (dark ? 0.28 : 0.24);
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

      // 2. Draw subtle interactive filaments from active pointer to nearest particles
      if (pointer.active && !prefersReduced) {
        const pointerRadiusSq = POINTER_LINK_RADIUS * POINTER_LINK_RADIUS;
        ctx.lineWidth = 0.9;
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < pointerRadiusSq) {
            const dist = Math.sqrt(distSq);
            const strength = 1 - dist / POINTER_LINK_RADIUS;
            const alpha = strength * (dark ? 0.28 : 0.22);
            ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      // 3. Draw expanding ripple rings from subtle click pulses
      const pulses = pulsesRef.current;
      for (let i = 0; i < pulses.length; i++) {
        const pulse = pulses[i];
        ctx.strokeStyle = `rgba(${accentRgb}, ${(pulse.alpha * (dark ? 0.22 : 0.18)).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 4. Draw constellation star nodes
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        let pointerBoost = 0;
        if (pointer.active) {
          const dist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (dist < POINTER_LINK_RADIUS) {
            pointerBoost = 1 - dist / POINTER_LINK_RADIUS;
          }
        }

        const useAccent = p.isAccentSeed || pointerBoost > 0.22;
        const nodeAlpha = useAccent
          ? Math.min(dark ? 0.65 : 0.55, p.alpha * 0.6 + pointerBoost * 0.4)
          : p.alpha * (dark ? 0.42 : 0.34);

        ctx.fillStyle = `rgba(${useAccent ? accentRgb : baseRgb}, ${nodeAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius + pointerBoost * 0.75, 0, Math.PI * 2);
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
      drawFrame();

      rafId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReduced) {
        drawFrame();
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
    drawFrame();
    startLoop();

    // Pointer tracking mapped cleanly into hero canvas coordinates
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
      canvas.dataset.pointerActive = 'false';
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    // Pause animation loop automatically when hero scrolls offscreen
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

    // Sync canvas colors immediately when user toggles dark/light mode
    const themeObserver = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains('dark');
      if (nextDark !== isDarkRef.current) {
        isDarkRef.current = nextDark;
        setIsDark(nextDark);
        drawFrame();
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
            drawFrame();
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
      className="pointer-events-none absolute inset-0 w-full h-full opacity-95"
      style={{
        maskImage:
          'radial-gradient(ellipse 92% 88% at 50% 48%, black 45%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 92% 88% at 50% 48%, black 45%, transparent 100%)',
      }}
    />
  );
};
