import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  CURSOR_CONFIG,
  getCursorRingVisuals,
  lerpPoint,
  resolveCursorMode,
  type CursorMode,
  type CursorPoint,
} from '../../utils/customCursor';

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, summary, [data-cursor="pointer"]';
const VIEW_CURSOR_SELECTOR = '[data-cursor="view"]';
const DRAG_CURSOR_SELECTOR = '[data-cursor="drag"]';

function readModeFromElement(el: Element | null): CursorMode {
  if (!el) return 'default';
  const overView = Boolean(el.closest(VIEW_CURSOR_SELECTOR));
  const overDrag = Boolean(el.closest(DRAG_CURSOR_SELECTOR));
  const overLink = Boolean(el.closest(INTERACTIVE_SELECTOR));
  return resolveCursorMode({ overView, overDrag, overLink });
}

/**
 * Fine-pointer desktop custom cursor:
 * - 10px lime center dot tracking the pointer immediately.
 * - 36px trailing ring lerped smoothly at 0.15 per animation frame.
 * - Expands to 64px with mix-blend-difference over links and controls.
 * - Morphs into an 80px lime "View" label over project mockups and "Drag" over the 3D skill galaxy.
 * - Shrinks smoothly while clicking (pointerdown).
 */
export const CustomCursor: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>('default');
  const [pressed, setPressed] = useState(false);

  const dotRef = useRef<HTMLDivElement>(null);
  const ringPosRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<CursorPoint>({ x: -120, y: -120 });
  const ringCurrentRef = useRef<CursorPoint>({ x: -120, y: -120 });
  const initializedRef = useRef(false);
  const modeRef = useRef<CursorMode>('default');

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia?.('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);

    let rafId = 0;

    const tick = () => {
      const target = targetRef.current;
      const next = lerpPoint(
        ringCurrentRef.current,
        target,
        CURSOR_CONFIG.ringLerp
      );
      ringCurrentRef.current = next;

      if (ringPosRef.current) {
        ringPosRef.current.style.transform = `translate3d(${next.x.toFixed(2)}px, ${next.y.toFixed(2)}px, 0)`;
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x.toFixed(2)}px, ${target.y.toFixed(2)}px, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const syncMode = (target: Element | null) => {
      const nextMode = readModeFromElement(target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }
    };

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const x = e.clientX;
      const y = e.clientY;
      targetRef.current = { x, y };

      if (!initializedRef.current) {
        ringCurrentRef.current = { x, y };
        initializedRef.current = true;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      }

      setVisible(true);
      syncMode(e.target instanceof Element ? e.target : document.elementFromPoint(x, y));
    };

    const handleOver = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      syncMode(e.target instanceof Element ? e.target : null);
    };

    const handleOut = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      syncMode(e.relatedTarget instanceof Element ? e.relatedTarget : null);
    };

    const handleDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      setPressed(true);
    };

    const handleUp = () => {
      setPressed(false);
    };

    const handleLeave = () => {
      setVisible(false);
      setPressed(false);
      modeRef.current = 'default';
      setMode('default');
    };

    rafId = window.requestAnimationFrame(tick);
    window.addEventListener('pointermove', handleMove, { passive: true });
    document.addEventListener('pointerover', handleOver, { passive: true });
    document.addEventListener('pointerout', handleOut, { passive: true });
    window.addEventListener('pointerdown', handleDown, { passive: true });
    window.addEventListener('pointerup', handleUp, { passive: true });
    window.addEventListener('blur', handleLeave);
    document.documentElement.addEventListener('mouseleave', handleLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('pointerover', handleOver);
      document.removeEventListener('pointerout', handleOut);
      window.removeEventListener('pointerdown', handleDown);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('blur', handleLeave);
      document.documentElement.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReduced]);

  if (!enabled || prefersReduced) return null;

  const visuals = getCursorRingVisuals(mode, pressed);
  const half = visuals.sizePx / 2;
  const dotHalf = CURSOR_CONFIG.dotSizePx / 2;
  const isLabelMode = visuals.label !== null;

  const ringClassName =
    mode === 'view' || mode === 'drag'
      ? 'bg-[#C6F432] border border-[#C6F432] text-[#0A0A0B] shadow-[0_12px_32px_rgba(198,244,50,0.45)]'
      : mode === 'link'
        ? 'bg-transparent border-[1.5px] border-white'
        : 'bg-transparent border-[1.5px] border-[#3D5A00]/75 dark:border-[#C6F432]/85';

  return (
    <div
      aria-hidden="true"
      data-testid="custom-cursor"
      data-mode={mode}
      data-ring-size={String(visuals.sizePx)}
      data-lerp={String(CURSOR_CONFIG.ringLerp)}
      data-pressed={pressed ? 'true' : 'false'}
      data-hovering={mode === 'link' ? 'true' : 'false'}
      data-blend-difference={visuals.blendDifference ? 'true' : 'false'}
      className="pointer-events-none fixed inset-0 z-[200] overflow-hidden"
    >
      {/* Trailing Ring (36px default -> 64px mix-blend-difference over links -> 80px lime View/Drag circle) */}
      <div
        ref={ringPosRef}
        data-testid="custom-cursor-ring-pos"
        style={{
          transform: 'translate3d(-120px, -120px, 0)',
          mixBlendMode: visuals.blendDifference ? 'difference' : 'normal',
        }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          data-testid="custom-cursor-ring"
          style={{
            width: `${visuals.sizePx}px`,
            height: `${visuals.sizePx}px`,
            marginLeft: `-${half}px`,
            marginTop: `-${half}px`,
            opacity: visible ? 1 : 0,
            transform: `scale(${visuals.scale})`,
            transition:
              'width 240ms cubic-bezier(0.22, 1, 0.36, 1), height 240ms cubic-bezier(0.22, 1, 0.36, 1), margin 240ms cubic-bezier(0.22, 1, 0.36, 1), transform 180ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease, background-color 200ms ease, border-color 200ms ease, box-shadow 200ms ease',
          }}
          className={`rounded-full flex items-center justify-center select-none ${ringClassName}`}
        >
          {isLabelMode && (
            <span
              data-testid="custom-cursor-label"
              className="font-display text-[13px] font-bold tracking-[-0.01em] text-[#0A0A0B] leading-none"
            >
              {visuals.label}
            </span>
          )}
        </div>
      </div>

      {/* 10px Precision Lime Center Dot */}
      <div
        ref={dotRef}
        style={{ transform: 'translate3d(-120px, -120px, 0)' }}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          data-testid="custom-cursor-dot"
          style={{
            width: `${CURSOR_CONFIG.dotSizePx}px`,
            height: `${CURSOR_CONFIG.dotSizePx}px`,
            marginLeft: `-${dotHalf}px`,
            marginTop: `-${dotHalf}px`,
            opacity: visible && visuals.showDot ? 1 : 0,
            transform: `scale(${pressed ? 0.72 : 1})`,
            transition:
              'opacity 150ms ease, transform 140ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="rounded-full bg-[#C6F432]"
        />
      </div>
    </div>
  );
};
