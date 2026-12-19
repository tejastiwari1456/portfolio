export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export interface SectionColorStop {
  id: string;
  selector: string;
  dark: string;
  light: string;
}

export const DARK_ATMOSPHERE_COLORS = {
  obsidian: '#0A0A0B',
  charcoal: '#0F0F12',
  limeDark: '#0D1108',
} as const;

export const LIGHT_ATMOSPHERE_COLORS = {
  canvas: '#F7F7F5',
  warm: '#EFEFED',
  limeLight: '#F3F6EC',
} as const;

/**
 * Scroll color stops mapped from top of page to footer.
 * Dark mode smoothly interpolates between #0A0A0B, #0F0F12, and a faint lime-tinted dark tone (#0D1108).
 */
export const SECTION_COLOR_STOPS: readonly SectionColorStop[] = [
  {
    id: 'hero',
    selector: '#hero',
    dark: DARK_ATMOSPHERE_COLORS.obsidian,
    light: LIGHT_ATMOSPHERE_COLORS.canvas,
  },
  {
    id: 'about',
    selector: '#about',
    dark: DARK_ATMOSPHERE_COLORS.charcoal,
    light: LIGHT_ATMOSPHERE_COLORS.warm,
  },
  {
    id: 'skills',
    selector: '#skills',
    dark: DARK_ATMOSPHERE_COLORS.obsidian,
    light: LIGHT_ATMOSPHERE_COLORS.canvas,
  },
  {
    id: 'projects',
    selector: '#projects',
    dark: DARK_ATMOSPHERE_COLORS.limeDark,
    light: LIGHT_ATMOSPHERE_COLORS.limeLight,
  },
  {
    id: 'achievements',
    selector: '#achievements',
    dark: DARK_ATMOSPHERE_COLORS.charcoal,
    light: LIGHT_ATMOSPHERE_COLORS.warm,
  },
  {
    id: 'education',
    selector: '#education',
    dark: DARK_ATMOSPHERE_COLORS.obsidian,
    light: LIGHT_ATMOSPHERE_COLORS.canvas,
  },
  {
    id: 'contact',
    selector: '#contact',
    dark: DARK_ATMOSPHERE_COLORS.limeDark,
    light: LIGHT_ATMOSPHERE_COLORS.limeLight,
  },
  {
    id: 'footer',
    selector: 'footer',
    dark: DARK_ATMOSPHERE_COLORS.obsidian,
    light: LIGHT_ATMOSPHERE_COLORS.canvas,
  },
] as const;

export const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_+#*';

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function parseHexColor(hex: string): RgbColor {
  const cleaned = hex.trim().replace(/^#/, '');
  const normalized =
    cleaned.length === 3
      ? cleaned
          .split('')
          .map((ch) => ch + ch)
          .join('')
      : cleaned;

  if (!/^[0-9a-fA-F]{6}$/.test(normalized)) {
    return { r: 10, g: 10, b: 11 };
  }

  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16),
  };
}

export function formatHexColor({ r, g, b }: RgbColor): string {
  const toByteHex = (n: number) =>
    Math.max(0, Math.min(255, Math.round(n)))
      .toString(16)
      .padStart(2, '0')
      .toUpperCase();

  return `#${toByteHex(r)}${toByteHex(g)}${toByteHex(b)}`;
}

export function interpolateHexColor(
  fromHex: string,
  toHex: string,
  progress: number
): string {
  const t = clamp01(progress);
  const a = parseHexColor(fromHex);
  const b = parseHexColor(toHex);

  return formatHexColor({
    r: a.r + (b.r - a.r) * t,
    g: a.g + (b.g - a.g) * t,
    b: a.b + (b.b - a.b) * t,
  });
}

export interface PositionedColorStop {
  y: number;
  color: string;
}

/**
 * Samples a smoothly interpolated hex color along ordered vertical anchor positions.
 */
export function sampleScrollBackground(
  scrollY: number,
  stops: readonly PositionedColorStop[]
): string {
  if (stops.length === 0) return DARK_ATMOSPHERE_COLORS.obsidian;
  if (stops.length === 1) return stops[0].color;

  if (scrollY <= stops[0].y) {
    return stops[0].color;
  }

  const last = stops[stops.length - 1];
  if (scrollY >= last.y) {
    return last.color;
  }

  for (let i = 0; i < stops.length - 1; i++) {
    const start = stops[i];
    const end = stops[i + 1];
    if (scrollY >= start.y && scrollY <= end.y) {
      const span = end.y - start.y;
      if (span <= 0) return end.color;
      return interpolateHexColor(start.color, end.color, (scrollY - start.y) / span);
    }
  }

  return last.color;
}

/**
 * Deterministic text-scramble frame generator.
 * - Preserves whitespace and punctuation so label width & rhythm stay stable.
 * - Reveals characters monotonically from left to right as progress moves 0 -> 1.
 * - Guarantees the exact target string once progress >= 1.
 */
export function computeScrambleFrame(
  targetText: string,
  progress: number,
  frameSeed: number
): string {
  const clamped = clamp01(progress);
  if (clamped >= 1) return targetText;

  const length = targetText.length;
  if (length === 0) return '';

  const revealedCount = Math.floor(clamped * length);
  const glyphCount = SCRAMBLE_GLYPHS.length;
  let result = '';

  for (let i = 0; i < length; i++) {
    const ch = targetText[i];
    if (i < revealedCount || /[\s.&·\-:,]/.test(ch)) {
      result += ch;
      continue;
    }

    const idx = Math.abs(Math.floor(frameSeed * 13 + i * 7 + i * i * 3)) % glyphCount;
    result += SCRAMBLE_GLYPHS[idx];
  }

  return result;
}
