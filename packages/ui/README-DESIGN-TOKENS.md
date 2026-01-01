# Design Tokens - Architecture & Single Source of Truth

## Overview

**CSS is the Single Source of Truth** for all design tokens.

1. **CSS Files** (`/packages/ui/src/styles/*.css`) - Define all tokens as CSS variables
   - `spacing.css` - Spacing scale (8pt grid system)
   - `colors-blue.css` - Color system (OKLCH)
   - `typography.css` - Typography scale
   - `elevation.css` - Shadow system
   - `shape.css` - Border radius
   - `motion.css` - Transitions
   - `borders.css` - Border properties
   - `index.css` - Imports all foundations

2. **TypeScript Constants** (`/packages/ui/src/constants/design-tokens.ts`)
   - Documents key token values for TypeScript reference
   - Used by DesignSystemContext for dynamic theming (primary/accent only)
   - Must be kept in sync with CSS manually

3. **DesignSystemContext** (`/packages/ui/src/contexts/DesignSystemContext.tsx`)
   - Uses defaults from `design-tokens.ts`
   - Can override primary/accent colors at runtime
   - Updates CSS variables dynamically

## Current Theme: OpenAI-Inspired

### Light Mode
- **Primary**: `#d9f4e4` (Light Green) - `oklch(0.94 0.127 158.1)`
- **Background**: `#ffffff` (White) - `oklch(1.0 0 0)`
- **Sidebar**: `#f9f9f9` (Light Gray) - `oklch(0.98 0 158.2)`

### Dark Mode
- **Primary**: `#008636` (Green) - `oklch(0.49 0.598 145.4)`
- **Background**: `#212121` (Dark Gray) - `oklch(0.13 0 158.2)`
- **Sidebar**: `#181818` (Darker Gray) - `oklch(0.08 0 158.2)`

## Structure

### Typography
```typescript
export const DEFAULT_FONT_SIZE_BASE = '1rem';      // 16px
export const DEFAULT_FONT_SIZE_SM = '0.875rem';    // 14px
export const DEFAULT_FONT_SIZE_LG = '1.125rem';    // 18px
export const DEFAULT_FONT_WEIGHT_NORMAL = 400;
export const DEFAULT_FONT_WEIGHT_SEMIBOLD = 600;
export const DEFAULT_LINE_HEIGHT_TIGHT = 1.25;
export const DEFAULT_LINE_HEIGHT_NORMAL = 1.5;
```

### Colors (OKLCH format)
```typescript
// Primary (OpenAI Green)
export const DEFAULT_PRIMARY_L = 0.94;    // Lightness
export const DEFAULT_PRIMARY_C = 0.127;   // Chroma  
export const DEFAULT_PRIMARY_H = 158.1;   // Hue

// Dark mode primary
export const DEFAULT_DARK_PRIMARY_L = 0.49;
export const DEFAULT_DARK_PRIMARY_C = 0.598;
export const DEFAULT_DARK_PRIMARY_H = 145.4;
```

### Other Defaults
```typescript
export const DEFAULT_RADIUS = 0.5;
export const DEFAULT_FONT_SCALE = 1;
export const DEFAULT_SHADOW_INTENSITY = 1;
export const DEFAULT_SPACING = 1;
```

## Usage

### In CSS
The CSS file uses these values via JavaScript (build step) or directly in comments as reference.

### In DesignSystemContext
```typescript
import * as DefaultTokens from '../constants/design-tokens';

const defaultTokens: DesignTokens = {
  primaryL: DefaultTokens.DEFAULT_PRIMARY_L,
  primaryC: DefaultTokens.DEFAULT_PRIMARY_C,
  // ...
};
```

## To Modify Theme Colors

1. Update values in `design-tokens.ts`
2. Rebuild the library: `npm run build`
3. Both CSS and DesignSystemContext will use the new values

## Architecture Principles

### CSS is the Single Source of Truth

1. **All design tokens are defined in CSS** as CSS variables (`--spacing-*`, `--primary-*`, etc.)
2. **TypeScript constants document** these values for reference and type safety
3. **Manual sync required**: When updating CSS, update `design-tokens.ts` to match

### Why CSS First?

- **Performance**: No JavaScript runtime dependency
- **Browser-native**: CSS variables work everywhere
- **Color operations**: CSS handles `color-mix()` natively
- **Build-time**: Processed at build, not runtime

### Spacing Scale (8pt Grid)

The spacing scale follows strict 8pt grid system (2025 industry standard):
- Base unit: 8px (0.5rem)
- Exception: 4px (0.5x) for tight spaces
- All values are multiples of 8px: 0, 4, 8, 16, 24, 32, 40, 48, 64, 80, 96, 112, 128px

See `SPACING_SCALE` constant in `design-tokens.ts` for TypeScript reference.

### Future Enhancement

Could automate CSS generation from TypeScript tokens via build script, but current approach prioritizes performance and simplicity.

