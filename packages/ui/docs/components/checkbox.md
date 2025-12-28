# Checkbox

## Description

A checkbox component with two visual variants: square (animated) and round (with gooey animation). Supports controlled and uncontrolled states, with built-in label support.

## Visual Design

- **Variants**: `square` (default), `round`
- **Square Variant**:
  - Animated checkmark with pulse effect
  - Background expansion animation on check
  - Smooth transitions
- **Round Variant**:
  - Circular checkbox
  - Gooey splash animation on check
  - SVG checkmark path animation

## Use Cases

- Form checkboxes
- Terms and conditions acceptance
- Multi-select options
- Feature toggles
- Filter checkboxes
- Settings toggles

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| variant | `"square" \| "round"` | `"square"` | Visual style variant |
| checked | `boolean` | - | Controlled checked state |
| defaultChecked | `boolean` | `false` | Uncontrolled default checked state |
| onCheckedChange | `(checked: boolean) => void` | - | Callback when checked state changes |
| disabled | `boolean` | - | Disabled state |
| children | `React.ReactNode` | - | Label text (square variant only) |
| className | `string` | - | Additional CSS classes |
| ...props | `InputHTMLAttributes` | - | Standard input attributes (excluding type) |

### Exported Components

- `Checkbox` - Main checkbox component

## Examples

### Basic Checkbox

```typescript
import { Checkbox } from '@ctesibius/meccs-ui';

<Checkbox />
<Checkbox defaultChecked />
```

### With Label (Square Variant)

```typescript
<Checkbox variant="square">Accept terms and conditions</Checkbox>
<Checkbox variant="square" defaultChecked>Subscribe to newsletter</Checkbox>
```

### Round Variant

```typescript
<Checkbox variant="round" />
<Checkbox variant="round" defaultChecked />
```

### Controlled

```typescript
const [checked, setChecked] = useState(false);

<Checkbox checked={checked} onCheckedChange={setChecked}>
  Controlled checkbox
</Checkbox>
```

### Disabled

```typescript
<Checkbox disabled>Disabled checkbox</Checkbox>
<Checkbox disabled defaultChecked>Disabled checked</Checkbox>
```

## Accessibility

- Uses semantic `<input type="checkbox">` element
- Proper label association (square variant wraps in label)
- Disabled state properly handled
- Keyboard navigation: Space to toggle
- Focus states visible

## Related Components

- **Switch** - For binary on/off toggles
- **Toggle** - For button-style toggles
- **RadioGroup** - For single selection

## Implementation Details

- **State Management**: Supports both controlled and uncontrolled modes
- **Animations**: Custom CSS animations for checkmark and background
- **Round Variant**: Uses SVG filters for gooey effect
- **Square Variant**: Includes label wrapper with hover effects
- **Design System**: Uses OKLCH color variables

