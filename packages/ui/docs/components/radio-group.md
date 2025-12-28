# RadioGroup

## Description

A radio group component for single selection with multiple visual variants: animated, sliding, bordered, and rating-star. Supports controlled and uncontrolled states.

## Visual Design

- **Variants**: `animated` (default), `sliding`, `bordered`, `rating-star`
- **Animated Variant**: Standard radio buttons with smooth animations
- **Sliding Variant**: Sliding indicator background that moves to selected item
- **Bordered Variant**: Radio options with bordered containers
- **Rating-Star Variant**: Star rating interface with optional half-star support

## Use Cases

- Single selection forms
- Option selection
- Rating inputs
- Preference selection
- Filter options
- Star ratings

## API

### Props

#### RadioGroup

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | - | Controlled selected value |
| defaultValue | `string` | - | Uncontrolled default value |
| onValueChange | `(value: string) => void` | - | Callback when value changes |
| disabled | `boolean` | - | Disable all radio items |
| variant | `"animated" \| "sliding" \| "bordered" \| "rating-star"` | `"animated"` | Visual style variant |
| maxRating | `number` | `5` | Maximum rating (rating-star variant only) |
| allowHalf | `boolean` | `false` | Allow half-star ratings (rating-star variant only) |
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | RadioGroupItem components |

#### RadioGroupItem

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | - | **Required** - Item value |
| disabled | `boolean` | - | Disable this specific item |
| children | `React.ReactNode` | - | Item label/content |
| className | `string` | - | Additional CSS classes |
| ...props | `InputHTMLAttributes` | - | Standard input attributes (excluding type) |

### Exported Components

- `RadioGroup` - Container component
- `RadioGroupItem` - Individual radio option

## Examples

### Basic Radio Group

```typescript
import { RadioGroup, RadioGroupItem } from '@ctesibius/meccs-ui';

<RadioGroup defaultValue="option1">
  <RadioGroupItem value="option1">Option 1</RadioGroupItem>
  <RadioGroupItem value="option2">Option 2</RadioGroupItem>
  <RadioGroupItem value="option3">Option 3</RadioGroupItem>
</RadioGroup>
```

### Animated Variant

```typescript
<RadioGroup variant="animated" defaultValue="small">
  <RadioGroupItem value="small">Small</RadioGroupItem>
  <RadioGroupItem value="medium">Medium</RadioGroupItem>
  <RadioGroupItem value="large">Large</RadioGroupItem>
</RadioGroup>
```

### Sliding Variant

```typescript
<RadioGroup variant="sliding" defaultValue="left">
  <RadioGroupItem value="left">
    <AlignLeft className="h-4 w-4" />
  </RadioGroupItem>
  <RadioGroupItem value="center">
    <AlignCenter className="h-4 w-4" />
  </RadioGroupItem>
  <RadioGroupItem value="right">
    <AlignRight className="h-4 w-4" />
  </RadioGroupItem>
</RadioGroup>
```

### Bordered Variant

```typescript
<RadioGroup variant="bordered" defaultValue="basic">
  <RadioGroupItem value="basic">Basic Plan</RadioGroupItem>
  <RadioGroupItem value="pro">Pro Plan</RadioGroupItem>
  <RadioGroupItem value="enterprise">Enterprise Plan</RadioGroupItem>
</RadioGroup>
```

### Star Rating

```typescript
<RadioGroup variant="rating-star" defaultValue="5" maxRating={5}>
  {/* Stars are auto-generated */}
</RadioGroup>
```

### Half-Star Rating

```typescript
<RadioGroup variant="rating-star" allowHalf maxRating={5}>
  {/* Generates 10 options (0.5, 1, 1.5, ..., 5) */}
</RadioGroup>
```

### Controlled

```typescript
const [value, setValue] = useState("option1");

<RadioGroup value={value} onValueChange={setValue}>
  <RadioGroupItem value="option1">Option 1</RadioGroupItem>
  <RadioGroupItem value="option2">Option 2</RadioGroupItem>
</RadioGroup>
```

## Accessibility

- Uses semantic `<input type="radio">` elements
- Proper `role="radiogroup"` on container
- Keyboard navigation: Arrow keys to navigate, Space to select
- Disabled states properly handled
- Screen reader friendly

## Related Components

- **Checkbox** - For multiple selection
- **Select** - For dropdown selection
- **ToggleGroup** - For button-style selection

## Implementation Details

- **State Management**: Supports controlled and uncontrolled modes
- **Sliding Indicator**: Uses ResizeObserver and MutationObserver for position updates
- **Rating Variant**: Auto-generates star options based on maxRating
- **Half-Stars**: Creates double the options (0.5 increments) when allowHalf is true
- **Context API**: Uses React Context for state sharing

