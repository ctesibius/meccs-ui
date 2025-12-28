# NumberField

## Description

A composite number input component with increment/decrement buttons and optional scrub area for drag-to-adjust functionality. Built on top of the Input component.

## Visual Design

- **Sizes**: `sm`, `default`, `lg` (inherited from Input)
- Increment/decrement buttons on the right
- Connected appearance with input
- Optional scrub area for mouse drag adjustment

## Use Cases

- Numeric inputs with controls
- Quantity selectors
- Rating inputs
- Counter controls
- Spinner inputs

## API

### Props

#### NumberField

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| id | `string` | - | Field ID (auto-generated if not provided) |
| size | `"sm" \| "default" \| "lg"` | `"default"` | Size variant |
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | NumberFieldGroup and related components |

#### NumberFieldGroup

Container for input and buttons.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | Input and button components |

#### NumberFieldInput

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| type | `"number"` | - | Should be "number" |
| className | `string` | - | Additional CSS classes |
| ...props | `InputHTMLAttributes` | - | All Input component props |

#### NumberFieldIncrement

Increment button (+).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes |
| ...props | `ButtonProps` | - | Button component props |

#### NumberFieldDecrement

Decrement button (-).

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes |
| ...props | `ButtonProps` | - | Button component props |

#### NumberFieldScrubArea

Optional drag-to-adjust area.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes |
| children | `React.ReactNode` | - | Content |

### Exported Components

- `NumberField` - Root container
- `NumberFieldGroup` - Group container
- `NumberFieldInput` - Number input
- `NumberFieldIncrement` - Increment button
- `NumberFieldDecrement` - Decrement button
- `NumberFieldScrubArea` - Scrub area

## Examples

### Basic NumberField

```typescript
import { 
  NumberField, 
  NumberFieldGroup, 
  NumberFieldInput,
  NumberFieldIncrement,
  NumberFieldDecrement
} from '@ctesibius/meccs-ui';

<NumberField>
  <NumberFieldGroup>
    <NumberFieldInput type="number" defaultValue={0} />
    <NumberFieldIncrement />
    <NumberFieldDecrement />
  </NumberFieldGroup>
</NumberField>
```

### With Label

```typescript
import { NumberField, NumberFieldGroup, NumberFieldInput, NumberFieldIncrement, NumberFieldDecrement, Label } from '@ctesibius/meccs-ui';

<NumberField>
  <Label htmlFor="quantity">Quantity</Label>
  <NumberFieldGroup>
    <NumberFieldInput id="quantity" type="number" min={0} max={100} defaultValue={1} />
    <NumberFieldDecrement />
    <NumberFieldIncrement />
  </NumberFieldGroup>
</NumberField>
```

### Controlled

```typescript
const [value, setValue] = useState(0);

<NumberField>
  <NumberFieldGroup>
    <NumberFieldInput 
      type="number" 
      value={value} 
      onChange={(e) => setValue(Number(e.target.value))}
    />
    <NumberFieldDecrement onClick={() => setValue(v => Math.max(0, v - 1))} />
    <NumberFieldIncrement onClick={() => setValue(v => v + 1)} />
  </NumberFieldGroup>
</NumberField>
```

### With Scrub Area

```typescript
<NumberField>
  <NumberFieldGroup>
    <NumberFieldInput type="number" defaultValue={50} />
    <NumberFieldScrubArea />
    <NumberFieldDecrement />
    <NumberFieldIncrement />
  </NumberFieldGroup>
</NumberField>
```

## Accessibility

- Uses semantic `<input type="number">` element
- Buttons are accessible via keyboard
- Proper label association recommended
- Focus states clearly visible
- Disabled states properly handled

## Related Components

- **Input** - Base input component (NumberField uses Input internally)
- **Slider** - For range selection (see [NumberField vs Slider](#numberfield-vs-slider))
- **Button** - Used for increment/decrement

## NumberField vs Slider

**NumberField** and **Slider** both handle numeric input but serve different purposes:

- **NumberField**: Precise numeric input with increment/decrement buttons (good for exact values, quantities)
- **Slider**: Visual range selection with drag interaction (good for approximate values, ranges, visual feedback)

Use NumberField for precise numeric input (quantities, counts). Use Slider for range selection and approximate values.

## Implementation Details

- **Composition**: Composite component pattern
- **Context API**: Uses React Context for field ID sharing
- **Base Component**: Built on Input component
- **Button Integration**: Uses Button component for controls
- **Scrub Area**: Optional drag-to-adjust functionality

