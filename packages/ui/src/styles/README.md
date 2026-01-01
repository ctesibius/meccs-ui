# Design System Foundations

This directory contains the core design system foundations organized by category. These are the fundamental building blocks that define the visual language of the design system.

## Standard Design System Foundations

### 1. **Typography** (`typography.css`)
Defines font families, sizes, weights, line heights, and letter spacing.
- Font families (sans, mono)
- Font size scale (xs to 9xl)
- Font weights (normal, medium, semibold, bold)
- Line heights (none, tight, normal, relaxed)
- Letter spacing (tighter to wider)
- Base typography styles (html, body, headings, paragraphs, code, links)

### 2. **Color** (`colors-blue.css`)
Defines color palettes, themes, and semantic colors.
- Primary & accent colors
- Semantic colors (success, warning, destructive, info)
- Background & surface colors
- Text colors (base, contrast)
- Color scales (100-600 for each color)
- Light & dark mode variants

**Note**: Theme variants can be created (e.g., `colors-green.css`, `colors-purple.css`)

### 3. **Spacing** (`spacing.css`)
Defines the scale for margins, padding, gaps, and all spatial relationships.
- Spacing scale (0, 4px, 8px, 12px, 16px, 20px, 24px, 32px, 40px, 48px, 64px, 80px, 96px)
- Layout dimensions (sidebar widths, etc.)
- Based on 8px base unit system

### 4. **Elevation** (`elevation.css`)
Defines shadows and depth to create visual hierarchy.
- Shadow scale (sm, base, md, lg, xl)
- Creates z-axis relationships
- Uses OKLCH for consistent appearance

### 5. **Shape** (`shape.css`)
Defines border radius and corner rounding.
- Radius scale (sm, base/md, lg, xl)
- Creates visual softness and modern aesthetics

### 6. **Motion** (`motion.css`)
Defines transitions, durations, and easing curves.
- Transition durations (fast, base, slow, slower)
- Easing functions (ease, bounce, smooth)
- Creates smooth, polished interactions

### 7. **Borders** (`borders.css`)
Defines border properties and effects.
- Border width
- Border style
- Border glow intensity

## Additional Design Tokens

### Layout
- Grid systems
- Container widths
- Breakpoints (defined in Tailwind config)

### Opacity
- Transparency levels for overlays, disabled states, etc.

### Effects
- Blur effects
- Gradients
- Filters

## File Structure

```
styles/
├── index.css          # Main stylesheet (imports all foundations + component styles)
├── typography.css     # Typography system
├── colors-blue.css    # Blue theme (default)
├── spacing.css        # Spacing scale
├── elevation.css     # Shadows & depth
├── shape.css          # Border radius
├── motion.css         # Transitions & animation
└── borders.css        # Border properties
```

## Usage

All foundations are automatically imported in `index.css`. To customize:

1. **Override CSS variables** in your app:
```css
@layer base {
  :root {
    --spacing-4: 1.5rem; /* Override default spacing */
    --radius: 0.75rem;    /* Override default radius */
  }
}
```

2. **Use a different theme**:
```css
/* In index.css, change: */
@import './colors-green.css'; /* Instead of colors-blue.css */
```

3. **Use DesignSystemContext** for dynamic theming (primary/accent colors only)

## Design System Terminology

- **Design Tokens**: The smallest pieces of design information (colors, spacing values, etc.)
- **Foundations**: The core building blocks (typography, color, spacing, etc.)
- **Components**: Reusable UI elements built on top of foundations
- **Patterns**: Common combinations of components and foundations
- **Themes**: Complete sets of design tokens (e.g., blue theme, green theme)

