# Floating Labels Refactoring Plan

## Overview
Refactor Input, Form, and Label components to implement floating labels pattern based on UX Movement article: https://uxmovement.medium.com/why-users-complete-forms-faster-with-floating-labels-697e52fd72c9

## Benefits of Floating Labels
1. **High Label-to-Input Proximity**: Labels are inside the input field, reducing visual distance
2. **Faster Input Recognition**: Users can quickly associate labels with inputs
3. **Better Error Message Readability**: Error messages are clearly separated from labels
4. **Reduced Visual Fixations**: Less eye movement between label and input
5. **Space Efficient**: More compact form layout

## Current State Analysis

### Current Components
- **Input** (`packages/ui/src/components/ui/input.tsx`): Basic input with placeholder support
- **Label** (`packages/ui/src/components/ui/label.tsx`): Simple label component
- **Form** (`packages/ui/src/components/ui/form.tsx`): React Hook Form integration with FormLabel, FormControl, FormMessage

### Current Pattern
```
<FormItem>
  <FormLabel>Full Name</FormLabel>  ← Top-aligned label
  <FormControl>
    <Input placeholder="Input" />
  </FormControl>
  <FormMessage>Error message</FormMessage>  ← Error below input
</FormItem>
```

**Issues:**
- Labels interfere with error messages (error too close to next label)
- Low visual proximity between label and input
- Slower input recognition

## Target State

### Floating Label Pattern
```
<FormItem>
  <FormControl>
    <FloatingInput 
      label="Full Name"
      placeholder="Full Name"
    />
  </FormControl>
  <FormMessage>Error message</FormMessage>  ← Clear separation
</FormItem>
```

**Benefits:**
- Label floats above input when focused or has value
- Error messages have clear spacing
- High visual proximity
- Faster recognition

## Implementation Plan

### Phase 1: Enhance Input Component with Label Variants

**File**: `packages/ui/src/components/ui/input.tsx`

**Approach**: Add `labelPosition` prop to existing Input component to support both traditional and floating label patterns.

**Features:**
- Add `labelPosition` prop: `"top" | "floating"` (default: `"top"` for backward compatibility)
- When `labelPosition="floating"`:
  - Label positioned inside input initially
  - Label floats above when:
    - Input is focused
    - Input has value (not empty)
    - Input is not in `:placeholder-shown` state
- Smooth CSS transitions for label movement
- Support for required indicator (*)
- Accessibility: proper label association
- Support for error states (red border/glow)
- Support for disabled states
- Support for all input types (text, email, password, number, tel, url, etc.)

**Enhanced Props:**
```typescript
interface InputProps extends React.ComponentProps<"input"> {
  size?: "sm" | "default" | "lg";
  labelPosition?: "top" | "floating"; // New prop
  label?: string; // New prop - label text for floating variant
  required?: boolean; // New prop - shows required indicator
}
```

**Implementation Details:**
- Use `:placeholder-shown` CSS pseudo-class for state detection
- Use `:focus` and `:not(:placeholder-shown)` for label floating
- Position label absolutely inside input container when `labelPosition="floating"`
- Animate label position and size with CSS transitions
- Use OKLCH colors from design system
- Support light/dark mode
- Maintain backward compatibility (default behavior unchanged)

### Phase 2: Enhance Form Components

**File**: `packages/ui/src/components/ui/form.tsx`

**Changes:**
- Update `FormLabel` to support floating mode (passes label to Input via context)
- Update `FormControl` to support floating label mode
- Ensure `FormMessage` has proper spacing (below input, not interfering with labels)
- Maintain backward compatibility with existing `FormLabel` (default top-aligned)

**Enhanced FormLabel:**
```typescript
const FormLabel = React.forwardRef<...>(({ className, labelPosition, ...props }, ref) => {
  // When labelPosition="floating", label is passed to Input component
  // When labelPosition="top" (default), renders as traditional label above input
});
```

### Phase 3: CSS Styling for Floating Label Variant

**File**: `packages/ui/src/styles/index.css`

**Note**: Input component enhancement is in Phase 1, CSS styling is now Phase 3.

### Phase 4: Accessibility

**Add CSS classes:**
```css
/* Floating Input Container */
.floating-input-container {
  position: relative;
}

/* Floating Label */
.floating-label {
  position: absolute;
  left: 0.75rem;
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
  transition: all 0.2s ease;
  color: var(--muted-foreground);
  font-size: 0.875rem;
  background-color: var(--background);
  padding: 0 0.25rem;
  z-index: 1;
}

/* Label Floating State */
.floating-input:focus ~ .floating-label,
.floating-input:not(:placeholder-shown) ~ .floating-label,
.floating-input.has-value ~ .floating-label {
  top: 0;
  left: 0.75rem;
  font-size: 0.75rem;
  color: var(--foreground);
  transform: translateY(-50%);
}

/* Error State */
.floating-input[aria-invalid="true"] ~ .floating-label {
  color: var(--destructive);
}

/* Required Indicator */
.floating-label-required::after {
  content: " *";
  color: var(--destructive);
}
```

### Phase 5: Accessibility

**Requirements:**
- Proper `id` and `htmlFor` association
- ARIA labels for screen readers
- Keyboard navigation support
- Focus indicators
- Error announcements
- Required field indicators

**Implementation:**
- Use `useFormField` hook for form integration
- Ensure label is always associated with input
- Use `aria-describedby` for error messages
- Use `aria-required` for required fields
- Use `aria-invalid` for error states

### Phase 6: Storybook Stories

**File**: `packages/ui/src/stories/components/ui/FloatingInput.stories.tsx`

**Stories:**
1. Default floating input
2. With error state
3. With helper text
4. Required field
5. Different sizes (sm, default, lg)
6. Different input types (text, email, password, etc.)
7. In form context with FormMessage
8. Dark mode
9. Disabled state

### Phase 7: Migration Guide

**Documentation:**
- How to migrate from top-aligned labels to floating labels
- When to use floating vs traditional labels
- Examples and code snippets
- Accessibility considerations

## Technical Specifications

### Label Animation
- **Duration**: 200ms (matching existing transitions)
- **Easing**: `ease-in-out` (smooth, natural motion)
- **Properties**: `top`, `font-size`, `color`, `transform`

### Spacing
- **Input padding**: `px-3 py-1.5` (default), adjust for floating label space
- **Label offset**: `0.75rem` from left edge
- **Label top position (floating)**: `0` (top of input)
- **Error message spacing**: `mt-1` (4px) below input

### Colors (Following Color System Rules)
- **Label (default)**: `var(--muted-foreground)`
- **Label (floating)**: `var(--foreground)`
- **Label (error)**: `var(--destructive)`
- **Required indicator**: `var(--destructive)`
- **Input border (error)**: `var(--destructive)` with opacity
- **Input focus glow**: `var(--primary)` with opacity

### Sizes
- **Default**: `text-sm` (14px) for label when floating
- **Small**: `text-xs` (12px) for label when floating
- **Large**: `text-base` (16px) for label when floating

## Implementation Checklist

### Phase 1: Input Component Enhancement
- [ ] Add `labelPosition` prop to Input component
- [ ] Add `label` prop for floating label text
- [ ] Add `required` prop for required indicator
- [ ] Implement floating label logic (CSS + state)
- [ ] Add required indicator support
- [ ] Add error state styling (works with existing aria-invalid)
- [ ] Ensure size variants work with floating labels
- [ ] Add accessibility attributes
- [ ] Test with all input types
- [ ] Test light/dark mode
- [ ] Ensure backward compatibility (default behavior unchanged)

### Phase 2: Form Integration
- [ ] Update `FormLabel` to support `labelPosition` prop
- [ ] Pass label text to Input via FormContext when floating
- [ ] Update `FormControl` to support floating mode
- [ ] Ensure `FormMessage` spacing is correct
- [ ] Test form validation flow
- [ ] Test error message display
- [ ] Ensure backward compatibility

### Phase 3: CSS Styling
- [ ] Add floating input CSS classes
- [ ] Add label animation styles
- [ ] Add error state styles
- [ ] Add focus state styles
- [ ] Use OKLCH colors from design system
- [ ] Test transitions and animations

### Phase 4: Accessibility
- [ ] Test with screen readers
- [ ] Test keyboard navigation
- [ ] Test focus indicators
- [ ] Test ARIA attributes
- [ ] Test required field indicators

### Phase 5: Documentation
- [ ] Create Storybook stories for Input with floating label variant
- [ ] Write migration guide (how to switch from top to floating)
- [ ] Add usage examples (both variants)
- [ ] Document new props (`labelPosition`, `label`, `required`)
- [ ] Update Input component API documentation

### Phase 6: Testing
- [ ] Unit tests for component logic
- [ ] Visual regression tests
- [ ] Cross-browser testing
- [ ] Mobile device testing
- [ ] Form validation testing

## Backward Compatibility

**Strategy**: Enhance existing components with optional variants
- `Input` component enhanced with `labelPosition` prop (default: `"top"`)
- `Label` component remains as-is
- `FormLabel` component enhanced to support floating mode
- Default behavior unchanged (top-aligned labels)
- Opt-in floating labels via `labelPosition="floating"` prop

**Migration Path:**
1. Existing forms continue to work (no changes required)
2. New forms can opt-in to floating labels via `labelPosition="floating"`
3. Gradual migration: update forms one at a time
4. Both patterns can coexist in same form

## Success Criteria

1. ✅ Labels float above input when focused or has value
2. ✅ Error messages are clearly separated from labels
3. ✅ Smooth animations (200ms transitions)
4. ✅ Accessible (WCAG AA compliant)
5. ✅ Works in light and dark mode
6. ✅ Supports all input types
7. ✅ Backward compatible with existing code
8. ✅ Follows color system rules (OKLCH, system colors)
9. ✅ Proper spacing for error messages
10. ✅ Required indicators visible

## Timeline Estimate

- **Phase 1** (FloatingInput Component): 4-6 hours
- **Phase 2** (Form Integration): 2-3 hours
- **Phase 3** (CSS Styling): 2-3 hours
- **Phase 4** (Accessibility): 2-3 hours
- **Phase 5** (Documentation): 2-3 hours
- **Phase 6** (Testing): 3-4 hours

**Total**: ~15-22 hours

## Next Steps

1. Review and approve plan
2. Start with Phase 1 (FloatingInput component)
3. Iterate based on feedback
4. Continue through phases sequentially
5. Test thoroughly before release

