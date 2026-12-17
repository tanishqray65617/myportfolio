/**
 * Typed global configuration for typography, colours, spacing,
 * motion preferences, and responsive breakpoints.
 */

export const COLORS = {
  paperInk: '#1E1E1E',
  linen: '#E9E4D8',
  paperRule: '#D2CBBB',
  void: '#141414',
  surface: '#1C1C1C',
  ink: '#F4EFE4',
  inkSecondary: '#D1CFC0',
  inkMuted: '#5E5A52',
  hairline: 'rgba(244, 239, 228, 0.14)',
  hairlineStrong: 'rgba(244, 239, 228, 0.32)',
} as const;

export const TYPOGRAPHY = {
  grotesk: "'Space Grotesk Variable', 'Space Grotesk', system-ui, sans-serif",
  mono: "'Space Mono', ui-monospace, SFMono-Regular, monospace",
  tracking: {
    tightest: '-0.055em',
    tight: '-0.03em',
    normal: '0em',
    editorial: '0.12em',
  },
} as const;

export const SPACING = {
  xs: 8,
  sm: 16,
  md: 32,
  lg: 64,
  xl: 128,
} as const;

export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

export const MOTION = {
  preloaderTimeoutMs: 2600,
  reducedMotionFadeSec: 0.35,
  curtainExitSec: 0.95,
} as const;

export const THEME = {
  colors: COLORS,
  typography: TYPOGRAPHY,
  spacing: SPACING,
  breakpoints: BREAKPOINTS,
  motion: MOTION,
} as const;
