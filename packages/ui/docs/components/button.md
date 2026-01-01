# Button

## Description

A versatile button component with multiple variants, sizes, and states. Supports loading states, icons, active states, and can be used as a child component via the `asChild` prop.

## Visual Design

- **Variants**: `default`, `destructive`, `success`, `warning`, `info`, `outline`, `secondary`, `ghost`, `link`
- **Sizes**: `default`, `sm`, `lg`, `icon`
- **Features**: 
  - Multi-layered shadow system for depth and dimension
  - Gradient overlay with opacity for subtle highlights
  - Opacity-based state transitions (hover, focus, active)
  - Focus rings with color-mix for theme-aware accessibility
  - Active state variants: `primary`, `accent`, `underline`, `badge`, `soft`, `muted`, `custom`
  - Loading spinner support
  - Left and right icon support

## Use Cases

- Primary actions in forms and dialogs
- Navigation buttons
- Icon-only buttons for toolbars
- Destructive actions (delete, remove)
- Success/warning/info actions with semantic colors
- Link-style buttons for secondary actions
- Active state indicators in navigation

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"default" \| "destructive" \| "success" \| "warning" \| "info" \| "outline" \| "secondary" \| "ghost" \| "link"` | `"default"` | Visual style variant |
| size | `"default" \| "sm" \| "lg" \| "icon"` | `"default"` | Size of the button |
| asChild | `boolean` | `false` | Render as child component (uses Slot) |
| isLoading | `boolean` | `false` | Show loading spinner and disable button |
| leftIcon | `React.ReactNode` | - | Icon to display on the left |
| rightIcon | `React.ReactNode` | - | Icon to display on the right |
| active | `boolean` | - | Whether button is in active state |
| activeVariant | `"primary" \| "accent" \| "underline" \| "badge" \| "soft" \| "muted" \| "custom"` | `"primary"` | Style for active state |
| className | `string` | - | Additional CSS classes |
| ...props | `ButtonHTMLAttributes` | - | All standard button HTML attributes |

### Exported Components

- `Button` - Main button component
- `buttonVariants` - CVA function for creating custom button styles

## Examples

### Basic Usage

```typescript
import { Button } from '@ctesibius/meccs-ui';

<Button>Click me</Button>
<Button variant="destructive">Delete</Button>
<Button variant="outline">Cancel</Button>
```

### With Icons

```typescript
import { Button } from '@ctesibius/meccs-ui';
import { Save, Download } from 'lucide-react';

<Button leftIcon={<Save />}>Save</Button>
<Button rightIcon={<Download />}>Download</Button>
```

### Loading State

```typescript
<Button isLoading>Processing...</Button>
```

### Active States

```typescript
<Button active activeVariant="primary">Active Button</Button>
<Button active activeVariant="underline">Underlined</Button>
<Button active activeVariant="badge">With Badge</Button>
```

### Sizes

```typescript
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>
<Button size="icon"><Icon /></Button>
```

## Accessibility

- Uses semantic `<button>` element
- Focus-visible states with ring indicators
- Disabled state properly handled
- Loading state disables interaction
- ARIA attributes supported via standard HTML props
- Keyboard navigation: Enter/Space to activate

## Related Components

- **Badge** - For status indicators and labels
- **Toggle** - For toggleable button states
- **Switch** - For binary on/off controls

## Design Philosophy

The Button component implements a sophisticated layered visual system that creates depth, hierarchy, and clear interactive feedback. This section explains the design principles and techniques used, which can be applied to other components for consistency.

### Multi-Layered Shadow System

The button uses a **dual-shadow approach** to create realistic depth:

1. **Inset Highlight Shadow** (top edge):
   ```css
   0_1px_0_0_rgba(255,255,255,0.15)_inset
   ```
   - Creates a subtle light reflection on the top edge
   - Simulates light hitting a raised surface
   - Uses 15% opacity white for subtlety

2. **Outer Drop Shadow** (bottom):
   ```css
   0_1px_1px_0_rgba(0,0,0,0.075)
   ```
   - Creates separation from the background
   - Uses very low opacity (7.5%) for subtle depth
   - Positioned slightly down and right for natural lighting

**Why this works**: The combination of an inset highlight and outer shadow creates the illusion of a 3D raised button, making it feel clickable and interactive.

**Applying to other components**: Use this dual-shadow pattern for any elevated interactive element (cards, inputs, dropdowns) to create consistent depth perception.

### Gradient Overlay Technique

A subtle gradient overlay adds dimension to the button surface:

```css
bg-gradient-to-b from-white/15 to-transparent
```

- **Purpose**: Creates a subtle highlight that suggests a curved or rounded surface
- **Opacity**: 15% white at the top, fading to transparent
- **Effect**: Makes flat colors appear more dimensional

**Why this works**: Even on flat backgrounds, a subtle gradient suggests curvature and depth, making the button feel more tactile.

**Applying to other components**: Use gradient overlays on cards, panels, or any surface that should feel elevated. Adjust opacity based on the component's prominence (10-20% for subtle, 20-30% for more pronounced).

### Opacity-Based State Transitions

State changes use **opacity variations** rather than color changes:

- **Default**: 100% opacity
- **Hover**: 90% opacity (`/90`)
- **Focus**: 80% opacity (`/80`)
- **Active**: 75% opacity (`/75`)

**Why this works**: 
- Maintains color consistency while providing clear feedback
- Creates smooth, predictable transitions
- Works across all color variants without custom hover colors
- Reduces cognitive load (users learn one pattern)

**Applying to other components**: Use opacity-based states for any interactive element. The pattern `100% → 90% → 80% → 75%` creates a clear hierarchy of interaction states.

### Focus Ring with Color-Mix

Focus states use `color-mix()` for theme-aware accessibility:

```css
0_0_0_0.2rem_color-mix(in_oklch,var(--primary)_50%,transparent)
```

- **Color space**: OKLCH ensures consistent color mixing
- **Opacity**: 50% of the primary color mixed with transparent
- **Size**: 0.2rem ring for clear visibility
- **Theme-aware**: Automatically adapts to light/dark themes

**Why this works**: 
- Provides clear focus indication for keyboard navigation
- Maintains brand color while ensuring accessibility
- Works with any color in the design system
- Follows WCAG contrast guidelines

**Applying to other components**: Use `color-mix(in_oklch, var(--color)_50%, transparent)` for focus rings on all interactive elements. Adjust opacity (40-60%) based on contrast requirements.

### Active State Shadow Transformation

When pressed, the button transforms its shadow to create a "pressed" effect:

```css
active:shadow-[inset_0_3px_5px_rgba(0,0,0,0.125)]
```

- **Transformation**: Switches from dual shadows to a single inset shadow
- **Position**: Inset shadow creates a "pressed into" appearance
- **Intensity**: 12.5% opacity for subtle but clear feedback

**Why this works**: The shadow transformation provides tactile feedback, making users feel the button is being pressed down. This is crucial for perceived responsiveness.

**Applying to other components**: Use inset shadows for active/pressed states on any clickable element. The shadow should be darker and more pronounced than hover states.

### Layered Visual Hierarchy

The button combines multiple techniques in a specific order:

1. **Base layer**: Background color with border
2. **Gradient overlay**: Subtle highlight for dimension
3. **Shadow layer**: Dual shadows for depth
4. **State layer**: Opacity changes for interaction feedback
5. **Focus layer**: Ring shadow for accessibility

**Why this works**: Each layer serves a specific purpose, and together they create a cohesive, professional appearance. The order matters—overlays and shadows must be applied in the correct sequence.

**Applying to other components**: Follow this layering order for any elevated component:
1. Base styling (background, border, text)
2. Overlay effects (gradients, patterns)
3. Depth effects (shadows)
4. Interactive states (hover, focus, active)
5. Accessibility indicators (focus rings, ARIA states)

### Design Principles Summary

1. **Depth through layering**: Combine multiple subtle effects rather than one strong effect
2. **Consistency in opacity**: Use the same opacity scale (100% → 90% → 80% → 75%) across components
3. **Theme-aware colors**: Always use `color-mix()` with OKLCH for theme compatibility
4. **Progressive enhancement**: Each state should build on the previous one
5. **Subtlety over intensity**: Effects should enhance, not dominate

### Implementation Checklist for New Components

When creating new interactive components, apply these patterns:

- [ ] Use dual-shadow system (inset highlight + outer shadow) for depth
- [ ] Add gradient overlay (10-20% opacity) for dimension
- [ ] Implement opacity-based states (100% → 90% → 80% → 75%)
- [ ] Add focus ring using `color-mix(in_oklch, var(--color)_50%, transparent)`
- [ ] Transform shadow to inset on active/pressed state
- [ ] Ensure all effects work in both light and dark themes
- [ ] Test contrast ratios for accessibility compliance
- [ ] Use consistent transition timing (150ms ease-in-out)

### Code Examples: Applying Button Patterns to Other Components

#### Example 1: Card Component with Button-Style Depth

```typescript
const cardVariants = cva(
  "rounded-lg border bg-card text-card-foreground",
  {
    variants: {
      elevation: {
        default: [
          "bg-gradient-to-b from-white/10 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.1)_inset,0_1px_2px_0_rgba(0,0,0,0.05)]",
        ],
        raised: [
          "bg-gradient-to-b from-white/15 to-transparent",
          "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_2px_4px_0_rgba(0,0,0,0.1)]",
        ],
      },
    },
  }
);
```

#### Example 2: Input with Button-Style Focus Ring

```typescript
const inputVariants = cva(
  "border border-input bg-background rounded-md px-3 py-2",
  {
    variants: {
      state: {
        default: "focus:ring-2 focus:ring-offset-2",
        focused: [
          "ring-2",
          "ring-color-mix(in_oklch,var(--primary)_50%,transparent)",
        ],
      },
    },
  }
);
```

#### Example 3: Interactive Element with Opacity States

```typescript
const interactiveVariants = cva(
  "transition-opacity duration-150 ease-in-out",
  {
    variants: {
      state: {
        default: "opacity-100",
        hover: "opacity-90",
        focus: "opacity-80",
        active: "opacity-75",
      },
    },
  }
);
```

#### Example 4: Pressable Component with Shadow Transformation

```typescript
const pressableVariants = cva(
  "transition-shadow duration-150 ease-in-out",
  {
    variants: {
      pressed: {
        false: "shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
        true: "shadow-[inset_0_3px_5px_rgba(0,0,0,0.125)]",
      },
    },
  }
);
```

## Implementation Details

- **State Management**: Stateless component, controlled via props
- **Styling**: Uses CVA (class-variance-authority) for variant management
- **Design System**: Integrates with OKLCH color system via CSS variables
- **Shadow System**: Dual-shadow approach (inset highlight + outer drop shadow)
- **Gradients**: Uses gradient overlays with 15% opacity for depth effect
- **Opacity States**: Progressive opacity reduction (100% → 90% → 80% → 75%)
- **Focus Management**: Custom focus rings using color-mix for theme-aware colors
- **Active States**: Shadow transformation to inset shadow for pressed effect

