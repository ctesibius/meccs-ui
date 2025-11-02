/**
 * Resolves CSS variable values to computed color values
 * This is needed for SVG elements which don't always resolve CSS variables properly
 */

export function resolveCssVar(varName: string): string {
  if (typeof window === 'undefined') {
    return varName;
  }

  try {
    const root = document.documentElement;
    const value = getComputedStyle(root).getPropertyValue(varName.replace('var(--', '').replace(')', ''));
    return value.trim() || varName;
  } catch (e) {
    return varName;
  }
}

export function getComputedColor(colorValue: string): string {
  if (!colorValue || !colorValue.startsWith('var(--')) {
    return colorValue;
  }

  // Extract the variable name
  const match = colorValue.match(/var\(--([^)]+)\)/);
  if (!match) {
    return colorValue;
  }

  const varName = match[1];

  if (typeof window === 'undefined') {
    return colorValue;
  }

  try {
    const root = document.documentElement;
    const value = getComputedStyle(root).getPropertyValue(`--${varName}`).trim();

    // If resolved value is a valid color format, use it
    if (value && (value.startsWith('oklch') || value.startsWith('#') || value.startsWith('rgb') || value.startsWith('hsl'))) {
      return value;
    }

    // If resolved but empty or invalid, fallback to a default or return CSS variable
    // SVG should handle CSS variables in modern browsers, but let's try to resolve it
    if (!value || value === '') {
      return colorValue;
    }

    return value;
  } catch (e) {
    return colorValue;
  }
}

