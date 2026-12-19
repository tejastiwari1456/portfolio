export type CursorMode = 'default' | 'link' | 'view' | 'drag';

export interface CursorPoint {
  x: number;
  y: number;
}

export interface CursorTargetFlags {
  overView: boolean;
  overDrag: boolean;
  overLink: boolean;
}

export interface CursorRingVisuals {
  sizePx: number;
  label: 'View' | 'Drag' | null;
  blendDifference: boolean;
  showDot: boolean;
  scale: number;
}

export const CURSOR_CONFIG = {
  dotSizePx: 10,
  ringSizePx: 36,
  ringLerp: 0.15,
  linkRingSizePx: 64,
  labelRingSizePx: 80,
  clickScale: 0.72,
  magneticRadiusPx: 80,
  magneticStrength: 0.35,
} as const;

/**
 * Smoothly interpolates a 2D coordinate toward target by factor (default 0.15).
 */
export function lerpPoint(
  current: CursorPoint,
  target: CursorPoint,
  factor: number = CURSOR_CONFIG.ringLerp
): CursorPoint {
  const clamped = Math.max(0, Math.min(1, factor));
  return {
    x: current.x + (target.x - current.x) * clamped,
    y: current.y + (target.y - current.y) * clamped,
  };
}

/**
 * Resolves the active cursor presentation mode from hovered DOM flags.
 * Interactive controls inside the 3D galaxy resolve to 'link' so Pause/Reset/Index
 * buttons behave as standard links instead of showing "Drag".
 */
export function resolveCursorMode(flags: CursorTargetFlags): CursorMode {
  if (flags.overView) return 'view';
  if (flags.overLink) return 'link';
  if (flags.overDrag) return 'drag';
  return 'default';
}

/**
 * Computes visual ring properties (diameter, label, blend mode, dot visibility, click scale).
 */
export function getCursorRingVisuals(
  mode: CursorMode,
  pressed: boolean
): CursorRingVisuals {
  const scale = pressed ? CURSOR_CONFIG.clickScale : 1;

  if (mode === 'view') {
    return {
      sizePx: CURSOR_CONFIG.labelRingSizePx,
      label: 'View',
      blendDifference: false,
      showDot: false,
      scale,
    };
  }

  if (mode === 'drag') {
    return {
      sizePx: CURSOR_CONFIG.labelRingSizePx,
      label: 'Drag',
      blendDifference: false,
      showDot: false,
      scale,
    };
  }

  if (mode === 'link') {
    return {
      sizePx: CURSOR_CONFIG.linkRingSizePx,
      label: null,
      blendDifference: true,
      showDot: true,
      scale,
    };
  }

  return {
    sizePx: CURSOR_CONFIG.ringSizePx,
    label: null,
    blendDifference: false,
    showDot: true,
    scale,
  };
}
