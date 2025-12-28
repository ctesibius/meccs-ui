/**
 * Design Tokens - Reference Source for Color Values
 *
 * This file documents the default color values used in CSS (index.css).
 * Only the PRIMARY and ACCENT colors are used by DesignSystemContext for dynamic branding.
 *
 * Architecture:
 * 1. CSS (index.css) - Holds ALL design tokens as CSS variables
 * 2. This file (design-tokens.ts) - Documents key color values for reference
 * 3. DesignSystemContext - Can override only primary/accent colors at runtime
 *
 * Why not everything?
 * - Most design tokens (card, border, muted, etc.) stay in CSS for proper color blending
 * - Primary/accent are the only user-configurable branding colors
 * - This ensures consistent, well-blended UI without users needing complex color theory
 *
 * Note: Missing tokens in this file (like font-size-6xl, shadows, etc.) are fine.
 * CSS defines everything; this file just documents the key color values.
 */

// ============================================================================
// PRIMARY & ACCENT COLORS - Used by BOTH CSS and DesignSystemContext
// ============================================================================

// Modern Theme - Primary Colors (Light Mode: light blue, Dark Mode: vibrant blue)
// Used by: CSS (defaults) + DesignSystemContext (can override)
// Light mode primary (light blue)
export const DEFAULT_PRIMARY_L = 0.75;
export const DEFAULT_PRIMARY_C = 0.15;
export const DEFAULT_PRIMARY_H = 240;

// Dark mode primary (vibrant blue)
export const DEFAULT_DARK_PRIMARY_L = 0.60;
export const DEFAULT_DARK_PRIMARY_C = 0.25;
export const DEFAULT_DARK_PRIMARY_H = 240;

// Accent Colors - Teal/Green Theme (matches CSS)
// Used by: CSS (defaults) + DesignSystemContext (can override)
export const DEFAULT_ACCENT_L = 0.94;
export const DEFAULT_ACCENT_C = 0.127;
export const DEFAULT_ACCENT_H = 158.1; // Teal/green accent

// Dark mode accent (teal/green)
export const DEFAULT_DARK_ACCENT_L = 0.49;
export const DEFAULT_DARK_ACCENT_C = 0.20;
export const DEFAULT_DARK_ACCENT_H = 145.4;

// ============================================================================
// SEMANTIC & UI COLORS - Used by CSS ONLY (not configurable via DesignSystemContext)
// ============================================================================

// Secondary colors (Light Mode)
// Used by: CSS only
export const DEFAULT_SECONDARY_L = 0.96;
export const DEFAULT_SECONDARY_C = 0;
export const DEFAULT_SECONDARY_H = 0;

// Secondary colors (Dark Mode - darker gray)
export const DEFAULT_DARK_SECONDARY_L = 0.25;
export const DEFAULT_DARK_SECONDARY_C = 0;
export const DEFAULT_DARK_SECONDARY_H = 0;

// Success colors (Light Mode)
export const DEFAULT_SUCCESS_L = 0.5;
export const DEFAULT_SUCCESS_C = 0.15;
export const DEFAULT_SUCCESS_H = 142;

// Success colors (Dark Mode - lighter green)
export const DEFAULT_DARK_SUCCESS_L = 0.55;
export const DEFAULT_DARK_SUCCESS_C = 0.15;
export const DEFAULT_DARK_SUCCESS_H = 142;

// Warning colors (Light Mode)
export const DEFAULT_WARNING_L = 0.7;
export const DEFAULT_WARNING_C = 0.15;
export const DEFAULT_WARNING_H = 65;

// Warning colors (Dark Mode - brighter yellow/orange)
export const DEFAULT_DARK_WARNING_L = 0.75;
export const DEFAULT_DARK_WARNING_C = 0.15;
export const DEFAULT_DARK_WARNING_H = 65;

// Destructive colors (Light Mode)
export const DEFAULT_DESTRUCTIVE_L = 0.6;
export const DEFAULT_DESTRUCTIVE_C = 0.15;
export const DEFAULT_DESTRUCTIVE_H = 25;

// Destructive colors (Dark Mode - lighter red)
export const DEFAULT_DARK_DESTRUCTIVE_L = 0.65;
export const DEFAULT_DARK_DESTRUCTIVE_C = 0.15;
export const DEFAULT_DARK_DESTRUCTIVE_H = 25;

// Info colors (Light Mode)
export const DEFAULT_INFO_L = 0.6;
export const DEFAULT_INFO_C = 0.15;
export const DEFAULT_INFO_H = 200;

// Info colors (Dark Mode - brighter blue)
export const DEFAULT_DARK_INFO_L = 0.65;
export const DEFAULT_DARK_INFO_C = 0.15;
export const DEFAULT_DARK_INFO_H = 200;

// Light theme backgrounds - OpenAI Theme (Light gray background)
export const DEFAULT_LIGHT_BG_L = 0.94;
export const DEFAULT_LIGHT_BG_C = 0;
export const DEFAULT_LIGHT_BG_H = 0;

export const DEFAULT_LIGHT_CARD_L = 0.98;
export const DEFAULT_LIGHT_CARD_C = 0;
export const DEFAULT_LIGHT_CARD_H = 0;

export const DEFAULT_LIGHT_BORDER_L = 0.90;
export const DEFAULT_LIGHT_BORDER_C = 0;
export const DEFAULT_LIGHT_BORDER_H = 0;

// Dark theme backgrounds - OpenAI Theme (improved contrast for navbar)
export const DEFAULT_DARK_BG_L = 0.20;
export const DEFAULT_DARK_BG_C = 0;
export const DEFAULT_DARK_BG_H = 0;

export const DEFAULT_DARK_CARD_L = 0.25;
export const DEFAULT_DARK_CARD_C = 0;
export const DEFAULT_DARK_CARD_H = 0;

export const DEFAULT_DARK_BORDER_L = 0.30;
export const DEFAULT_DARK_BORDER_C = 0;
export const DEFAULT_DARK_BORDER_H = 0;

// Sidebar colors - OpenAI Theme
// Light mode: Darker than main background (0.90 < 0.94) for visual hierarchy
export const DEFAULT_LIGHT_SIDEBAR_L = 0.90;
export const DEFAULT_LIGHT_SIDEBAR_C = 0;
export const DEFAULT_LIGHT_SIDEBAR_H = 0;

// Dark mode: Darker than background
export const DEFAULT_DARK_SIDEBAR_L = 0.08;
export const DEFAULT_DARK_SIDEBAR_C = 0;
export const DEFAULT_DARK_SIDEBAR_H = 0;

// Typography defaults
export const DEFAULT_FONT_SIZE_BASE = '1rem';      // 16px
export const DEFAULT_FONT_SIZE_SM = '0.875rem';    // 14px
export const DEFAULT_FONT_SIZE_LG = '1.125rem';    // 18px
export const DEFAULT_FONT_WEIGHT_NORMAL = 400;
export const DEFAULT_FONT_WEIGHT_SEMIBOLD = 600;
export const DEFAULT_LINE_HEIGHT_TIGHT = 1.25;
export const DEFAULT_LINE_HEIGHT_NORMAL = 1.5;

// Other defaults
export const DEFAULT_RADIUS = 0.5;
export const DEFAULT_FONT_SCALE = 1;
export const DEFAULT_SHADOW_INTENSITY = 1;
export const DEFAULT_SPACING = 1;
export const DEFAULT_BACKGROUND_STYLE = 'solid' as const;
export const DEFAULT_BORDER_STYLE = 'solid' as const;
export const DEFAULT_BORDER_THICKNESS = 1;
export const DEFAULT_BORDER_GLOW_INTENSITY = 0;

