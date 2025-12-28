# Separator

## Description

A flexible separator component with multiple visual variants. Can be decorative or semantic, horizontal or vertical, with various styling options.

## Visual Design

- **Orientation**: `horizontal`, `vertical`
- **Variants**: 
  - `default` - Gradient fade
  - `solid` - Solid line
  - `shadow-outset` - Outset shadow
  - `shadow-inset` - Inset shadow
  - `dotted` - Dotted border
  - `dashed` - Dashed border
  - `glow` - Glowing effect
  - `thick` - 2px thick line
  - `gradient` - Color gradient
  - `double` - Double line
  - `fade-strong` - Strong fade
  - `arrow-down` - Arrow pointing down
  - `tab-down` - Tab shape
  - `stopper` - Stopper shape
  - `dot` - Dot separator
  - `text-decoration` - Text decoration style
  - `shiny-corner` - Shiny corner effect
  - `shiny-edge` - Shiny edge effect

## Use Cases

- Section dividers
- List item separators
- Card separators
- Menu dividers
- Visual hierarchy
- Decorative elements

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| orientation | `"horizontal" \| "vertical"` | `"horizontal"` | Separator direction |
| decorative | `boolean` | `true` | Whether separator is decorative (affects ARIA) |
| variant | `SeparatorVariant` | `"default"` | Visual style variant |
| textContent | `string` | - | Text content for text-decoration variant |
| className | `string` | - | Additional CSS classes |
| ...props | `HTMLAttributes<HTMLDivElement>` | - | Standard div attributes |

### Exported Components

- `Separator` - Main separator component
- `SeparatorVariant` - Type for variant prop

## Examples

### Basic Separator

```typescript
import { Separator } from '@ctesibius/meccs-ui';

<Separator />
```

### Variants

```typescript
<Separator variant="default" />
<Separator variant="solid" />
<Separator variant="dotted" />
<Separator variant="dashed" />
<Separator variant="glow" />
<Separator variant="thick" />
<Separator variant="gradient" />
```

### Orientation

```typescript
<Separator orientation="horizontal" />
<Separator orientation="vertical" />
```

### Decorative Variants

```typescript
<Separator variant="arrow-down" />
<Separator variant="tab-down" />
<Separator variant="stopper" />
<Separator variant="dot" />
<Separator variant="text-decoration" textContent="OR" />
<Separator variant="shiny-corner" />
<Separator variant="shiny-edge" />
```

### In Lists

```typescript
<div>
  <div>Item 1</div>
  <Separator />
  <div>Item 2</div>
  <Separator variant="dotted" />
  <div>Item 3</div>
</div>
```

## Accessibility

- Uses `role="separator"` when `decorative={false}`
- Uses `role="none"` when `decorative={true}` (default)
- `aria-orientation` attribute set based on orientation
- Semantic separation for screen readers when needed

## Related Components

- **Divider** - Alternative separator component
- **Card** - Often contains separators

## Implementation Details

- **CSS Variants**: Many variants use CSS classes defined in design system
- **Gradients**: Uses Tailwind gradient utilities
- **Shadows**: Custom shadow effects using color-mix
- **Decorative Variants**: Use CSS pseudo-elements and custom classes
- **Text Content**: Text-decoration variant uses CSS custom properties

