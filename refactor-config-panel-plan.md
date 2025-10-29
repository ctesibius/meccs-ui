# System Configurator Panel Refactoring Plan - OKLCH Migration

## Overview
The system configurator panel (`FloatingConfigPanel.tsx`) needs a comprehensive refactoring to fully support the OKLCH color system and resolve current issues.

## Current Issues

1. **OKLCH Display Issues**: Panel still references HSL tokens in some places
2. **Missing Token Properties**: Some OKLCH properties (lightBg*, darkBg*, lightCard*, etc.) not properly exposed
3. **Inconsistent Color Pickers**: RGB/HSL color pickers need conversion to OKLCH
4. **Validation Errors**: Color input validation needs OKLCH format support
5. **Shadow Color Format**: Shadow color picker needs proper hex color handling

## Phase 1: Token System Audit

### 1.1 DesignSystemContext Token Verification
- [ ] Verify all OKLCH tokens are properly exported from `DesignSystemContext`
- [ ] Check token naming consistency (H, C, L suffixes)
- [ ] Ensure all background, card, and border colors use OKLCH
- [ ] Validate token default values are correct OKLCH ranges

### 1.2 Token Mapping
- [ ] Create mapping document: Old HSL → New OKLCH properties
- [ ] Document token property changes:
  - `primaryHue` → `primaryH`
  - `primarySat` → `primaryC` (0-1 range instead of 0-100)
  - `primaryLight` → `primaryL` (0-1 range instead of 0-100)
- [ ] Update all token references in FloatingConfigPanel

## Phase 2: Color Picker Refactoring

### 2.1 OKLCH Color Sliders
- [ ] Replace HSL-based sliders with OKLCH-aware components
- [ ] Implement proper OKLCH range validation:
  - Hue: 0-360°
  - Chroma: 0-1 (0-100% in UI)
  - Lightness: 0-1 (0-100% in UI)
- [ ] Add OKLCH color preview thumb colors
- [ ] Update slider min/max/step values for OKLCH ranges

### 2.2 RGB Color Picker Conversion
- [ ] Keep RGB picker for visual color selection
- [ ] Add conversion utilities:
  - `rgbToOklch(r, g, b)`: Convert RGB to OKLCH
  - `oklchToRgb(L, C, H)`: Convert OKLCH to RGB (for display)
- [ ] Update `handleRgbColorClick` to convert to OKLCH
- [ ] Fix shadow color picker to use hex format

### 2.3 Hue-Based Suggestions
- [ ] Update `generateNearbyHues` to use OKLCH hue values
- [ ] Modify `generateColorShades` to generate OKLCH colors
- [ ] Convert clicked shade colors to OKLCH format

## Phase 3: Display Updates

### 3.1 Theme Preview Cards
- [ ] Update background color styles to use `oklch()` format
- [ ] Fix color code displays to show OKLCH values
- [ ] Add null safety checks to prevent toFixed errors
- [ ] Ensure accurate color representation in previews

### 3.2 Color Code Display
- [ ] Format OKLCH values consistently:
  - Lightness: 2 decimal places
  - Chroma: 2 decimal places
  - Hue: 0 decimal places
- [ ] Update all color code displays throughout the panel
- [ ] Add copy-to-clipboard for color codes

### 3.3 Tone Suggestions
- [ ] Update tone generation to use OKLCH
- [ ] Fix tone click handlers to use OKLCH tokens
- [ ] Update tone displays to show OKLCH values

## Phase 4: Smart Features

### 4.1 Accent Color Recommendations
- [ ] Verify recommendation algorithm uses OKLCH
- [ ] Update recommendation color displays
- [ ] Fix click handlers to set OKLCH values

### 4.2 Color Shade Generation
- [ ] Update `generateColorShades` to produce OKLCH colors
- [ ] Modify shade selection to work with OKLCH
- [ ] Update shade displays and previews

### 4.3 Border Suggestions
- [ ] Update smart suggestion algorithms to use OKLCH
- [ ] Fix suggestion button handlers
- [ ] Ensure suggestions respect OKLCH constraints

## Phase 5: CSS Export

### 5.1 CSS Variable Generation
- [ ] Update `generateCssVariables` to output OKLCH format
- [ ] Ensure all color variables use `oklch()` syntax
- [ ] Add proper formatting for CSS export
- [ ] Include dark mode variables

### 5.2 Export Functions
- [ ] Fix copy-to-clipboard for CSS variables
- [ ] Update download functionality
- [ ] Add validation for exported values

## Phase 6: Error Handling

### 6.1 Null Safety
- [ ] Add null checks for all token accesses
- [ ] Provide default values for undefined tokens
- [ ] Prevent toFixed errors with optional chaining

### 6.2 Validation
- [ ] Add OKLCH value range validation
- [ ] Show error messages for invalid values
- [ ] Prevent invalid token updates

## Phase 7: User Experience

### 7.1 Visual Feedback
- [ ] Add color swatches for all OKLCH values
- [ ] Show color changes in real-time
- [ ] Update previews instantly on value change

### 7.2 Performance
- [ ] Optimize re-renders during color changes
- [ ] Memoize expensive color calculations
- [ ] Debounce rapid slider changes

### 7.3 Accessibility
- [ ] Add proper ARIA labels for color inputs
- [ ] Support keyboard navigation
- [ ] Provide color contrast feedback

## Implementation Priority

1. **Critical**: Fix null safety and display errors (Phase 6)
2. **High**: Update all color displays to OKLCH (Phase 3)
3. **High**: Fix color picker handlers (Phase 2)
4. **Medium**: Update smart features (Phase 4)
5. **Medium**: Optimize CSS export (Phase 5)
6. **Low**: Enhance UX features (Phase 7)

## Testing Checklist

- [ ] All color displays show OKLCH values
- [ ] Color sliders update values correctly
- [ ] Theme previews show accurate colors
- [ ] No console errors on load
- [ ] No toFixed or undefined errors
- [ ] Color pickers work correctly
- [ ] Smart suggestions apply correctly
- [ ] CSS export produces valid OKLCH CSS
- [ ] Copy/download functions work
- [ ] Performance is acceptable

## Files to Modify

1. **packages/demo/src/components/FloatingConfigPanel.tsx**
   - Main configurator panel (extensive changes)
   
2. **packages/ui/src/contexts/DesignSystemContext.tsx**
   - Token definitions and exports (if needed)

3. **packages/demo/src/pages/Components.tsx**
   - Remove debug console.log statements

## Migration Strategy

1. **Incremental Approach**: Fix critical issues first, then improve features
2. **Backward Compatibility**: Ensure existing functionality isn't broken
3. **Documentation**: Update code comments with OKLCH format details
4. **Testing**: Test each feature after changes

## Key Conversion Formulas

### HSL to OKLCH
```typescript
function hslToOklch(h: number, s: number, l: number) {
  // Convert HSL to RGB
  const rgb = hslToRgb(h, s, l);
  
  // Convert RGB to OKLCH
  const oklch = rgbToOklch(rgb.r, rgb.g, rgb.b);
  
  return {
    L: oklch.l,
    C: oklch.c,
    H: oklch.h
  };
}
```

### OKLCH to HSL
```typescript
function oklchToHsl(L: number, C: number, H: number) {
  // Convert OKLCH to RGB
  const rgb = oklchToRgb(L, C, H);
  
  // Convert RGB to HSL
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  
  return {
    h: hsl.h,
    s: hsl.s,
    l: hsl.l
  };
}
```

## Success Criteria

✅ All color displays use OKLCH format
✅ No JavaScript errors in console
✅ Color pickers work correctly
✅ Smart suggestions function properly
✅ CSS export produces valid code
✅ Performance is smooth
✅ All features work as before
