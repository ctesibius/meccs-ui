# Rating

## Description

A star rating component with half-star support, interactive and read-only modes, and customizable sizes.

## Visual Design

- **Sizes**: `sm`, `md`, `lg`
- Star icons (filled/unfilled)
- Half-star support
- Hover effects
- Smooth interactions

## Use Cases

- Product ratings
- Review systems
- Feedback forms
- Display ratings
- Interactive ratings

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `number` | `0` | Current rating value |
| onValueChange | `(value: number) => void` | - | Callback when rating changes |
| max | `number` | `5` | Maximum rating |
| allowHalf | `boolean` | `false` | Enable half-star ratings |
| readOnly | `boolean` | `false` | Read-only mode |
| size | `"sm" \| "md" \| "lg"` | `"md"` | Size of stars |
| disabled | `boolean` | `false` | Disabled state |
| className | `string` | - | Additional CSS classes |

### Exported Components

- `Rating` - Rating component

## Examples

### Basic Rating

```typescript
import { Rating } from '@ctesibius/meccs-ui';

<Rating value={4} max={5} />
```

### Interactive

```typescript
const [rating, setRating] = useState(0);

<Rating value={rating} onValueChange={setRating} />
```

### Half Stars

```typescript
<Rating value={4.5} allowHalf />
```

### Read Only

```typescript
<Rating value={4.5} readOnly />
```

## Accessibility

- Keyboard navigation
- Screen reader support
- ARIA attributes

## Related Components

- **Slider** - Rating variant
- **RadioGroup** - Rating-star variant

## Implementation Details

- Hover state management
- Half-star calculation
- Star filling logic

