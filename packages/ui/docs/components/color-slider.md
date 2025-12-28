# ColorSlider

## Description

A color slider component for adjusting lightness, chroma, and hue in OKLCH color space.

## Visual Design

- Gradient sliders
- OKLCH color space
- Visual color feedback
- Smooth interactions

## Use Cases

- Color adjustment
- Theme customization
- Design tools
- Color picker integration

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | - | OKLCH color string |
| onChange | `(color: string) => void` | - | Color change callback |
| type | `"lightness" \| "chroma" \| "hue"` | - | **Required** - Slider type |
| className | `string` | - | Additional CSS classes |

### Exported Components

- `ColorSlider` - Color slider component

## Examples

### Basic ColorSlider

```typescript
import { ColorSlider } from '@ctesibius/meccs-ui';

<ColorSlider 
  type="hue" 
  value={color} 
  onChange={setColor} 
/>
```

## Accessibility

- Keyboard navigation
- ARIA attributes
- Screen reader support

## Related Components

- **ColorPicker** - Uses ColorSlider
- **Slider** - For numeric sliders

## Implementation Details

- OKLCH color space
- Gradient generation
- Real-time updates

