/**
 * Local font readiness helpers.
 * Essential fonts are bundled locally via @fontsource packages in src/styles/global.css.
 */

const ESSENTIAL_FONT_SPECS = [
  '700 48px "Space Grotesk Variable"',
  '400 14px "Space Mono"',
] as const;

export async function waitForEssentialFonts(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document)) {
    return;
  }

  try {
    await Promise.all([
      document.fonts.ready,
      ...ESSENTIAL_FONT_SPECS.map((spec) => document.fonts.load(spec)),
    ]);
  } catch {
    // Graceful fallback: never block preloader if FontFaceSet throws.
  }
}
