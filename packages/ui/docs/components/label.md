# Label

## Description

A simple label component for form inputs. Automatically handles disabled states when associated with disabled inputs via the `peer` class pattern.

## Visual Design

- Standard text styling: `text-sm font-medium`
- Automatically adjusts opacity when associated input is disabled
- Uses design system typography tokens

## Use Cases

- Form field labels
- Input labels (when not using Input component's built-in label)
- Checkbox/Radio labels
- Standalone labels for custom form controls

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes |
| htmlFor | `string` | - | ID of associated form control |
| ...props | `LabelHTMLAttributes` | - | All standard label HTML attributes |

### Exported Components

- `Label` - Label component

## Examples

### Basic Label

```typescript
import { Label } from '@ctesibius/meccs-ui';

<Label htmlFor="email">Email</Label>
<input id="email" type="email" />
```

### With Input Component

```typescript
import { Label, Input } from '@ctesibius/meccs-ui';

// Note: Input component has built-in label, but you can use Label for custom layouts
<div>
  <Label htmlFor="custom-input">Custom Label</Label>
  <Input id="custom-input" label="Built-in Label" />
</div>
```

### With Checkbox

```typescript
import { Label, Checkbox } from '@ctesibius/meccs-ui';

<Label htmlFor="terms" className="flex items-center gap-2">
  <Checkbox id="terms" />
  Accept terms and conditions
</Label>
```

### Disabled State

```typescript
<Label htmlFor="disabled-input" className="peer-disabled:opacity-70">
  Disabled Field
</Label>
<input id="disabled-input" disabled className="peer" />
```

## Accessibility

- Uses semantic `<label>` element
- Proper association via `htmlFor` attribute
- Disabled state styling for better UX
- Screen reader friendly

## Related Components

- **Input** - Has built-in floating label
- **Checkbox** - Often used with Label
- **RadioGroup** - Uses Label for options

## Implementation Details

- **Styling**: Uses CVA for variant support (extensible)
- **Peer Pattern**: Works with Tailwind's `peer` utility for disabled states
- **Typography**: Follows design system font sizing

