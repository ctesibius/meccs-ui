# Design Tokens - Single Source of Truth

## Overview

The design tokens are defined in `/packages/ui/src/constants/design-tokens.ts` which serves as the **single source of truth** for:

1. **CSS Variables** - `/packages/ui/src/styles/index.css` uses these values
2. **DesignSystemContext** - `/packages/ui/src/contexts/DesignSystemContext.tsx` uses these defaults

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

## Note

CSS `index.css` maintains hardcoded values for **performance reasons** (no JS runtime dependency for simple CSS). 
When you change design tokens, manually update the corresponding CSS variables in `index.css` to match.

**Future Enhancement**: Could automate this via build script that generates CSS from tokens.

