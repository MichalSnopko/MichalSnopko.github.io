/** Brand colour checks for tech icons drawn on theme surfaces. */

function channels(hex: string): [number, number, number] {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** WCAG relative luminance (0 = black, 1 = white). */
function luminance(hex: string): number {
  const [r, g, b] = channels(hex).map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Very dark brand colours disappear on the dark theme. */
export function isTooDark(hex: string): boolean {
  const [r, g, b] = channels(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 40;
}

/** Very light brand colours disappear on white surfaces (contrast with white below 2:1). */
export function isTooLight(hex: string): boolean {
  return 1.05 / (luminance(hex) + 0.05) < 2;
}
