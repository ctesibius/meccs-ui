/**
 * Centralized color conversion utility for light/dark theme adaptation
 * Provides utilities to convert colors between light and dark themes while maintaining
 * color harmony and accessibility.
 */

/**
 * Adjusts color lightness for the opposite theme
 * Uses the standard ±0.2 OKLCH lightness adjustment from the design system
 *
 * @param lightness - Current OKLCH lightness value (0-1)
 * @param toDarkMode - If true, converts from light to dark. If false, converts from dark to light
 * @returns Adjusted lightness value
 */
export function adjustLightnessForTheme(
  lightness: number,
  toDarkMode: boolean
): number {
  const adjustment = 0.2; // Standard adjustment from design system

  if (toDarkMode) {
    // Light → Dark: darker (subtract)
    return Math.max(lightness - adjustment, 0);
  } else {
    // Dark → Light: brighter (add)
    return Math.min(lightness + adjustment, 1);
  }
}

/**
 * Converts HSL color to OKLCH and adjusts for theme
 * This is a simplified conversion - for production use, consider a color library like culori
 * for accurate HSL→OKLCH conversion.
 *
 * @param hue - HSL hue (0-360)
 * @param saturation - HSL saturation percentage (0-100)
 * @param lightness - HSL lightness percentage (0-100)
 * @param isDark - Whether the target theme is dark mode
 * @returns OKLCH color string
 */
export function generateThemeAwareColor(
  hue: number,
  saturation: number,
  lightness: number,
  isDark: boolean
): string {
  // Convert HSL lightness (0-100) to OKLCH lightness (0-1)
  // Rough approximation - for accurate conversion, use a library like culori
  let oklchLightness = lightness / 100;

  // Adjust for theme based on design system rules
  if (isDark) {
    // For dark mode: colors should be brighter for visibility
    // Adjust to higher lightness but not too high (keep between 0.5-0.85)
    oklchLightness = Math.min(Math.max(oklchLightness + 0.15, 0.5), 0.85);
  } else {
    // For light mode: colors should be darker for contrast
    // Adjust to lower lightness but maintain visibility (keep between 0.3-0.7)
    oklchLightness = Math.max(Math.min(oklchLightness - 0.1, 0.7), 0.3);
  }

  // Convert saturation percentage to OKLCH chroma (rough approximation)
  // OKLCH chroma typically ranges 0-0.4 for web-safe colors
  const chroma = (saturation / 100) * 0.22; // Scale to typical OKLCH range (0-0.22)

  return `oklch(${oklchLightness.toFixed(3)} ${chroma.toFixed(3)} ${hue})`;
}

/**
 * Checks if current theme is dark mode by checking the document root class
 *
 * @returns True if dark mode is active
 */
export function isDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  return document.documentElement.classList.contains('dark');
}

/**
 * Generates theme-aware dynamic colors for charts
 * Uses golden ratio for color harmony and adjusts based on current theme
 *
 * @param category - Category name to generate a consistent color for
 * @param index - Index in the color sequence
 * @param isDark - Optional dark mode flag. If not provided, will auto-detect
 * @returns Theme-aware color string (OKLCH format)
 */
export function generateThemeAwareChartColor(
  category: string,
  index: number,
  isDark?: boolean
): string {
  const detectedDark = isDark ?? isDarkMode();

  const GOLDEN_RATIO_CONJUGATE = 0.618033988749895;

  /**
   * Converts a string to a deterministic number between 0 and 1
   */
  const hashStringToUnit = (value: string): number => {
    let hash = 0;
    for (let i = 0; i < value.length; i++) {
      hash = (hash << 5) - hash + value.charCodeAt(i);
      hash |= 0; // Convert to 32bit integer
    }
    return Math.abs(hash) / 0xffffffff;
  };

  // Generate deterministic hue based on category and index
  const base = hashStringToUnit(category) + index * GOLDEN_RATIO_CONJUGATE;
  const hue = Math.round((base % 1) * 360);

  // Base saturation and lightness for light mode
  // These will be adjusted by generateThemeAwareColor for dark mode
  const baseSaturation = 70; // Good saturation for vibrant colors
  const baseLightness = 50; // Middle lightness, will be adjusted per theme

  return generateThemeAwareColor(hue, baseSaturation, baseLightness, detectedDark);
}

/**
 * Converts an existing color (in various formats) to theme-aware OKLCH
 * This function attempts to extract color components and convert them
 *
 * @param color - Color string (hex, rgb, hsl, oklch, or CSS variable)
 * @param isDark - Whether target theme is dark mode
 * @returns Theme-aware OKLCH color string, or original if conversion fails
 */
export function convertColorToThemeAware(
  color: string,
  isDark: boolean
): string {
  // If already OKLCH, try to extract and adjust lightness
  const oklchMatch = color.match(/oklch\(([\d.]+)\s+([\d.]+)\s+([\d.]+)\)/);
  if (oklchMatch) {
    const lightness = parseFloat(oklchMatch[1]);
    const chroma = parseFloat(oklchMatch[2]);
    const hue = parseFloat(oklchMatch[3]);
    const adjustedLightness = adjustLightnessForTheme(lightness, isDark);
    return `oklch(${adjustedLightness.toFixed(3)} ${chroma} ${hue})`;
  }

  // If HSL, convert using our utility
  const hslMatch = color.match(/hsl\((\d+)\s+(\d+)%\s+(\d+)%\)/);
  if (hslMatch) {
    const hue = parseFloat(hslMatch[1]);
    const saturation = parseFloat(hslMatch[2]);
    const lightness = parseFloat(hslMatch[3]);
    return generateThemeAwareColor(hue, saturation, lightness, isDark);
  }

  // For other formats (hex, rgb, CSS variables), return as-is
  // Full conversion would require a color library
  return color;
}

