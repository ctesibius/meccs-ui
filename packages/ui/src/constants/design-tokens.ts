/**
 * Design Tokens - Primary & Accent Colors Only
 *
 * **Architecture: CSS is the Single Source of Truth**
 *
 * 1. **CSS Files** (`spacing.css`, `colors-blue.css`, `colors-green.css`, `typography.css`, etc.)
 *    - Holds ALL design tokens as CSS variables (--spacing-*, --primary-*, --background-*, etc.)
 *    - These are the actual values used in the UI
 *    - Imported into `index.css` which is the main stylesheet
 *    - **CSS controls all design aspects**: spacing, elevation, motion, shape, borders, typography, etc.
 *
 * 2. **This file (design-tokens.ts)**
 *    - **ONLY contains primary and accent colors** for theme switching (blue, green, etc.)
 *    - Used by DesignSystemContext for dynamic primary/accent color theming
 *    - Provides defaults for theme variants (colors-blue.css, colors-green.css)
 *    - Must be kept in sync with CSS color theme files
 *
 * 3. **DesignSystemContext**
 *    - Can override only primary/accent colors at runtime
 *    - Uses defaults from this file
 *    - Updates CSS variables dynamically for branding
 *
 * **Why CSS is the Source of Truth:**
 * - Performance: No JavaScript runtime dependency for CSS
 * - Browser-native: CSS variables work everywhere
 * - Color blending: CSS handles color-mix() operations natively
 * - Build-time: CSS is processed at build time, not runtime
 * - Consistency: All design aspects (spacing, elevation, motion, etc.) are controlled in CSS
 *
 * **What's NOT in Design Tokens:**
 * - Spacing: Defined in `spacing.css` (8pt grid system)
 * - Elevation: Defined in `elevation.css` (shadows)
 * - Motion: Defined in `motion.css` (transitions)
 * - Shape: Defined in `shape.css` (border radius)
 * - Borders: Defined in `borders.css` (border properties)
 * - Typography: Defined in `typography.css` (font sizes, weights, etc.)
 * - Background/Card/Border colors: Defined in `colors-blue.css` or `colors-green.css`
 *
 * **What IS in Design Tokens:**
 * - Primary colors (L, C, H) for light/dark modes
 * - Accent colors (L, C, H) for light/dark modes
 * - Used for theme switching (blue theme, green theme, etc.)
 */

// ============================================================================
// PRIMARY & ACCENT COLORS - Theme Variants
// ============================================================================
// These values define the primary and accent colors for different theme variants.
// Each theme variant (colors-blue.css, colors-green.css) uses these as defaults.
// DesignSystemContext can override these at runtime for dynamic branding.

// ============================================================================
// BLUE THEME - Primary Colors (Default)
// ============================================================================
// Used by: colors-blue.css (default theme) + DesignSystemContext (can override)

// Light mode primary (darker blue for better contrast on light backgrounds)
export const DEFAULT_PRIMARY_L = 0.60;
export const DEFAULT_PRIMARY_C = 0.25;
export const DEFAULT_PRIMARY_H = 240; // Blue

// Dark mode primary (lighter blue for better contrast on dark backgrounds)
export const DEFAULT_DARK_PRIMARY_L = 0.65;
export const DEFAULT_DARK_PRIMARY_C = 0.20;
export const DEFAULT_DARK_PRIMARY_H = 240; // Blue

// Accent Colors - Teal/Green (complementary to blue)
// Light mode accent (darker for better contrast on light backgrounds)
export const DEFAULT_ACCENT_L = 0.49;
export const DEFAULT_ACCENT_C = 0.20;
export const DEFAULT_ACCENT_H = 145.4; // Teal/green accent

// Dark mode accent (lighter for better contrast on dark backgrounds)
export const DEFAULT_DARK_ACCENT_L = 0.94;
export const DEFAULT_DARK_ACCENT_C = 0.127;
export const DEFAULT_DARK_ACCENT_H = 158.1;

// ============================================================================
// GREEN THEME - Primary Colors
// ============================================================================
// Used by: colors-green.css (alternative theme)

// Light mode primary (green)
export const GREEN_THEME_PRIMARY_L = 0.60;
export const GREEN_THEME_PRIMARY_C = 0.25;
export const GREEN_THEME_PRIMARY_H = 142; // Green

// Dark mode primary (green)
export const GREEN_THEME_DARK_PRIMARY_L = 0.55;
export const GREEN_THEME_DARK_PRIMARY_C = 0.15;
export const GREEN_THEME_DARK_PRIMARY_H = 142; // Green

// Accent Colors - Blue (complementary to green)
export const GREEN_THEME_ACCENT_L = 0.49;
export const GREEN_THEME_ACCENT_C = 0.20;
export const GREEN_THEME_ACCENT_H = 240; // Blue accent

export const GREEN_THEME_DARK_ACCENT_L = 0.94;
export const GREEN_THEME_DARK_ACCENT_C = 0.127;
export const GREEN_THEME_DARK_ACCENT_H = 240;

// ============================================================================
// NOTE: All other design tokens are defined in CSS files
// ============================================================================
//
// The following design aspects are controlled entirely in CSS:
// - Spacing: spacing.css (8pt grid system)
// - Elevation: elevation.css (shadows)
// - Motion: motion.css (transitions)
// - Shape: shape.css (border radius)
// - Borders: borders.css (border properties)
// - Typography: typography.css (font sizes, weights, line heights)
// - Semantic colors: colors-blue.css / colors-green.css (success, warning, destructive, info)
// - UI colors: colors-blue.css / colors-green.css (background, card, border, sidebar, etc.)
//
// Only primary and accent colors are in this file for theme switching.

