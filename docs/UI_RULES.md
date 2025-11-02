# UI Rules - Primary and Accent Colors

This document outlines the design rules and best practices for using primary and accent colors in the MECCS UI design system.

## Color System Architecture

MECCS UI uses the **OKLCH color space** for all color values. OKLCH (Lightness, Chroma, Hue) provides:
- **Perceptual uniformity**: Equal lightness changes look equally bright across all colors
- **Wide gamut**: Access to colors beyond sRGB
- **Better gradient blending**: Colors blend more smoothly
- **Predictable lightness**: The L value directly corresponds to perceived brightness

## Primary Color

### Definition
The **Primary Color** is the main brand color used for primary actions, links, and key UI elements. It represents your brand identity.

### Theme-Aware Design
Primary colors have separate values for light and dark modes:
- **Light Mode**: Lighter, more saturated for visibility on white backgrounds
- **Dark Mode**: Darker, more saturated for visibility on dark backgrounds

### Implementation
```css
--primary: oklch(0.75 0.15 240);     /* Light mode default */
/* Automatically adjusted for dark mode via CSS */
```

### When to Use
- Primary buttons
- Links and clickable elements
- Active states
- Focus rings
- Brand elements (logos, headings)
- Navigation highlights

## Accent Color

### Definition
The **Accent Color** is a complementary color used for secondary actions, highlights, and visual interest. It should provide contrast while maintaining harmony with the primary color.

### Color Harmony Rules

The accent color is automatically generated using **Modern Color Theory** to ensure visual harmony:

#### 1. **Triadic Harmony** (Preferred for Cool Colors)
- Accent is placed 120° away from primary on the color wheel
- Creates balanced, vibrant color schemes
- **Used when**: Triadic hue falls in cool range (150-210°)
- **Effect**: Bold, energetic, modern

#### 2. **Analogous Harmony** (Preferred for Warm Colors)
- Accent is placed 30° away from primary
- Creates subtle, cohesive color schemes
- **Used when**: Triadic falls outside cool range
- **Effect**: Smooth, harmonious, professional

### Example Harmony Types

```typescript
// Primary Hue: 240° (Blue)

// 1. Triadic (120° away)
const triadicAccent = (primaryH + 120) % 360;  // = 0° (Red)

// 2. Analogous (30° away)
const analogousAccent = (primaryH + 30) % 360;  // = 270° (Purple)

// Selection Logic:
const accentH = triadicH > 150 && triadicH < 210 ? triadicH : analogousH;
```

### Other Available Harmony Types

#### 3. **Complementary** (180° away)
- Maximum contrast
- Creates high-energy, vibrant designs
- **Use for**: Bold, attention-grabbing elements

#### 4. **Split Complementary** (150° away)
- Modern alternative to complementary
- Softer than pure complementary
- **Use for**: Contemporary, dynamic designs

#### 5. **Tetradic** (90° away)
- Dynamic four-color harmony
- Creates vibrant, complex palettes
- **Use for**: Creative, energetic designs

#### 6. **Temperature Contrast**
- Warm vs. Cool contrast
- Creates depth and interest
- **Automatic**: System detects primary temperature and suggests opposite

## Random Color Generation Rules

When using the "Random" button in the configurator:

### 1. Hue Selection
Only modern, commonly-used hue ranges are selected:
```typescript
const modernHueRanges = [
  [200, 270],  // Blues to purples (tech, trust, professional)
  [150, 190],  // Teals to cyans (fresh, modern, digital)
  [280, 320],  // Purples to magentas (creative, bold)
  [340, 20],   // Reds to oranges (energy, warmth)
];
```

### 2. Accent Generation
The accent follows the same harmony rule (triadic for cool, analogous for warm) as the preset colors.

### 3. Lightness & Chroma
Randomized within professional ranges:
- **Lightness (L)**: 0.6 ± 0.1 (moderate brightness)
- **Chroma (C)**: 0.1-0.15 (moderate saturation)

## Preset Color Behavior

When clicking a preset color swatch:
1. **Primary color** is set to the preset values
2. **Accent color** is automatically generated using harmony rules:
   - If preset hue is cool → triadic (120°)
   - If preset hue is warm → analogous (30°)
3. **Both light and dark variants** are updated with appropriate lightness adjustments

## Theme Adaptation Rules

### Light Mode → Dark Mode Conversion
```typescript
if (editing in dark mode) {
  darkL = newValue;
  lightL = min(darkL + 0.2, 1);  // Darker for dark mode
}
```

### Dark Mode → Light Mode Conversion
```typescript
if (editing in light mode) {
  lightL = newValue;
  darkL = max(lightL - 0.2, 0.1);  // Brighter for dark mode
}
```

**Important**: Chroma and Hue remain consistent between themes. Only Lightness is adjusted.

## User-Configurable Colors

### What Can Be Customized
✅ **Primary Color** (light & dark variants)
✅ **Accent Color** (light & dark variants)

### What Cannot Be Customized (For Good Reason)
❌ **Background Colors** (system-managed for contrast)
❌ **Card Colors** (automatically optimized)
❌ **Border Colors** (derived from cards for cohesion)
❌ **Semantic Colors** (destructive, warning, success - standardized)

**Why?** The system ensures proper contrast ratios, accessibility, and color blending. Users only need to pick brand colors; the design system handles the rest.

## Color Picker Behavior

### When Open in Light Mode
- Shows **light mode color** in the picker
- Opens with current light mode OKLCH values
- Editing updates light mode tokens
- Automatically adjusts dark mode with -0.2 lightness

### When Open in Dark Mode
- Shows **dark mode color** in the picker
- Opens with current dark mode OKLCH values
- Editing updates dark mode tokens
- Automatically adjusts light mode with +0.2 lightness

## Best Practices

### 1. Color Selection
- Choose a primary color that reflects your brand identity
- Ensure good contrast on both light and dark backgrounds
- Use the color picker's live preview to see both themes

### 2. Accent Selection
- Trust the automatic harmony rules
- Use accent for secondary actions and highlights
- Ensure accent provides enough contrast from primary

### 3. Accessibility
- The system automatically ensures WCAG AA compliance
- Primary and accent colors work across all UI elements
- No manual accessibility testing needed

### 4. Export & Code
- Copy OKLCH values for CSS use
- Copy HEX for other design tools
- Copy HSL if needed for legacy systems
- All formats stay synchronized

## Implementation Details

### Color Picker Component
Located in: `packages/ui/src/components/ui/color-picker.tsx`

Features:
- OKLCH color space (native format)
- Theme-aware picker opens with current theme's color
- Multiple format displays (OKLCH, HEX, HSL)
- Copy-to-clipboard for each format
- Inline or popover variants
- Real-time color updates

### Design System Context
Located in: `src/contexts/DesignSystemContext.tsx`

Functions:
- `randomizeColors()`: Generates random harmonious color pair
- `generateColorScheme(baseHue)`: Creates full color scheme from hue
- `getAccentRecommendations()`: Returns array of suggested accent colors
- `updateToken(key, value)`: Updates specific design tokens

### Theme Detection
```typescript
const isDark = theme === 'dark' || 
  (theme === 'system' && document.documentElement.classList.contains('dark'));
```

This ensures color picker shows the correct theme's color based on actual document state.

## Common Color Schemes

### Example 1: Tech/Professional (Blue)
- **Primary**: Blue (240°)
- **Accent**: Orange/Red (triadic at 0° or 60°)
- **Effect**: Trustworthy, modern, energetic

### Example 2: Creative (Purple)
- **Primary**: Purple (280°)
- **Accent**: Cyan (analogous at 310°)
- **Effect**: Creative, innovative, artistic

### Example 3: Natural (Green)
- **Primary**: Green (150°)
- **Accent**: Purple (triadic at 270°)
- **Effect**: Natural, balanced, harmonious

### Example 4: Warm (Orange)
- **Primary**: Orange (45°)
- **Accent**: Blue (analogous at 75°)
- **Effect**: Warm, friendly, approachable

## Troubleshooting

### Issue: Color looks different than expected
**Solution**: OKLCH may produce colors beyond sRGB. Ensure your display supports wide gamut colors.

### Issue: Accent color seems random
**Solution**: Check harmony rules - triadic vs analogous selection is automatic based on hue ranges.

### Issue: Dark mode color too dark/light
**Solution**: System adjusts by ±0.2 lightness. Adjust manually via color picker if needed.

### Issue: Colors don't update in UI
**Solution**: Ensure DesignSystemProvider wraps your app and CSS imports `@meccs-ui/core` styles.

## Derived Color Calculation System

The library provides automatic calculation of derived colors (card, border) from background colors using established design formulas.

### Available Function: `recalculateDerivedColors()`

Call this function to automatically recalculate all derived colors based on current background colors:

```typescript
const { recalculateDerivedColors } = useDesignSystem();

// Automatically recalculate card and border colors from background
recalculateDerivedColors();
```

### Calculation Formulas

#### Card from Background
```typescript
// Light mode: Slightly lighter than background (same direction as dark mode)
cardL = min(backgroundL + 0.04, 1);
cardC = max(backgroundC - 0.01, 0);

// Dark mode: Slightly lighter than background
cardL = min(backgroundL + 0.05, 1);
cardC = min(backgroundC + 0.01, 0.1);
```

#### Border from Card
```typescript
// Light mode: Much darker than card
borderL = max(cardL - 0.1, 0);

// Dark mode: Much lighter than card
borderL = min(cardL + 0.1, 1);
```

#### Muted from Card (calculated in CSS/context)
```typescript
// Light mode: Fixed at 0.96
mutedL = 0.96;

// Dark mode: Slightly lighter than card, capped at 0.35
mutedL = min(cardL + 0.05, 0.35);
```

#### Hover from Primary/Accent
```typescript
// Light mode: Darker
hoverL = primaryL - 0.04;

// Dark mode: Lighter
hoverL = primaryL + 0.06;
```

### When to Use Auto-Calculation

✅ **Use auto-calculation when:**
- Setting a custom background color and want consistent cards/borders
- Using preset colors for a cohesive look
- Needing quick design system updates

❌ **Manual override when:**
- Advanced users with specific card color requirements
- Custom color schemes that don't follow standard formulas
- Fine-grained control over individual color tokens

### Example Usage

```typescript
import { useDesignSystem } from '@meccs-ui/core';

function MyApp() {
  const { tokens, updateToken, recalculateDerivedColors } = useDesignSystem();

  // Update background
  updateToken('lightBgL', 0.95);

  // Automatically calculate card and border
  recalculateDerivedColors();

  // Result: cardL now = 0.93, borderL = 0.83
}
```

### Design Philosophy

The library supports **flexibility through layers**:
1. **Automatic**: Use formulas for consistent, harmonious colors
2. **Semi-automatic**: Calculate derived colors on-demand
3. **Manual**: Override individual tokens for full control

This approach ensures design consistency while maintaining the flexibility needed for advanced use cases.

## References

- [OKLCH Color Space Specification](https://www.w3.org/TR/css-color-4/#ok-lab)
- [WCAG Color Contrast Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
- [Modern Color Harmony Theory](https://en.wikipedia.org/wiki/Color_harmony)

