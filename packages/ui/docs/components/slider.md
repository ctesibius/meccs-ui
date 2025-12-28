# Slider

## Description

A slider component for selecting numeric values within a range. Supports multiple variants including a rating variant with stars.

## Visual Design

- **Variants**: `default`, `neon`, `rating`
- Horizontal or vertical orientation
- Tooltip support
- Glow effects (optional)
- Rating variant with star display

## Use Cases

- Range selection
- Volume controls
- Rating inputs
- Numeric input
- Filters

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `number[]` | - | Controlled value(s) |
| defaultValue | `number[]` | `[0]` | Uncontrolled default value |
| onValueChange | `(value: number[]) => void` | - | Callback when value changes |
| min | `number` | `0` | Minimum value |
| max | `number` | `100` | Maximum value |
| step | `number` | `1` | Step increment |
| disabled | `boolean` | - | Disabled state |
| orientation | `"horizontal" \| "vertical"` | `"horizontal"` | Slider orientation |
| showTooltip | `boolean` | - | Show tooltip on thumb |
| tooltipContent | `(value: number) => React.ReactNode` | - | Custom tooltip content |
| variant | `"default" \| "neon" \| "rating"` | `"default"` | Visual variant |
| maxRating | `number` | `5` | Max rating (rating variant) |
| allowHalf | `boolean` | - | Allow half ratings |

### Exported Components

- `Slider` - Slider component

## Examples

### Basic Slider

```typescript
import { Slider } from '@ctesibius/meccs-ui';

<Slider defaultValue={[50]} max={100} />
```

### With Tooltip

```typescript
<Slider 
  defaultValue={[50]} 
  showTooltip 
  tooltipContent={(value) => `${value}%`}
/>
```

### Rating Variant

```typescript
<Slider 
  variant="rating" 
  maxRating={5} 
  defaultValue={[3]} 
  allowHalf
/>
```

## Accessibility

- Keyboard navigation
- ARIA attributes
- Screen reader support
- Focus management

## Related Components

- **Rating** - For star ratings (Slider has rating variant)
- **NumberField** - For numeric input (see [NumberField vs Slider](#numberfield-vs-slider))

## NumberField vs Slider

**Slider** and **NumberField** both handle numeric input but serve different purposes:

- **Slider**: Visual range selection with drag interaction (good for approximate values, ranges, visual feedback)
- **NumberField**: Precise numeric input with increment/decrement buttons (good for exact values, quantities)

Use Slider for range selection and approximate values. Use NumberField for precise numeric input (quantities, counts).

## Implementation Details

- Mouse and touch support
- Smooth animations
- Custom variant styles

