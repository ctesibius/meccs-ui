# ColorPicker

## Description

A color picker component with OKLCH color space support. Includes popover and inline variants with color sliders.

## Visual Design

- Color preview
- OKLCH sliders
- Hex display
- Copy to clipboard
- Popover or inline

## Use Cases

- Theme customization
- Color selection
- Design tools
- Brand color pickers

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | - | OKLCH color string |
| onChange | `(color: string) => void` | - | Color change callback |
| variant | `"popover" \| "inline"` | `"popover"` | Display variant |
| disabled | `boolean` | - | Disabled state |
| className | `string` | - | Additional CSS classes |

### Exported Components

- `ColorPicker` - Color picker component

## Examples

### Basic ColorPicker

```typescript
import { ColorPicker } from '@ctesibius/meccs-ui';

<ColorPicker value={color} onChange={setColor} />
```

### Inline Variant

```typescript
<ColorPicker variant="inline" value={color} onChange={setColor} />
```

## Accessibility

- Keyboard navigation
- Color contrast indicators
- Screen reader support

## Related Components

- **ColorSlider** - For color sliders
- **Slider** - For numeric sliders

## Implementation Details

- OKLCH color space
- RGB conversion for display
- Copy to clipboard

