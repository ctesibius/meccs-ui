# Textarea

## Description

A multi-line text input component for longer text content. Simple and straightforward with focus states and disabled support.

## Visual Design

- Minimum height: 80px
- Rounded corners with border
- Focus ring for accessibility
- Placeholder text support
- Disabled state styling

## Use Cases

- Comments and notes
- Descriptions
- Long-form text input
- Message composition
- Feedback forms
- Bio/About sections

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| className | `string` | - | Additional CSS classes |
| rows | `number` | - | Number of visible rows |
| cols | `number` | - | Number of visible columns |
| placeholder | `string` | - | Placeholder text |
| disabled | `boolean` | - | Disabled state |
| value | `string` | - | Controlled value |
| defaultValue | `string` | - | Uncontrolled default value |
| onChange | `(e: ChangeEvent<HTMLTextAreaElement>) => void` | - | Change handler |
| ...props | `TextareaHTMLAttributes` | - | All standard textarea HTML attributes |

### Exported Components

- `Textarea` - Main textarea component

## Examples

### Basic Textarea

```typescript
import { Textarea } from '@ctesibius/meccs-ui';

<Textarea placeholder="Enter your message..." />
```

### With Label

```typescript
import { Textarea, Label } from '@ctesibius/meccs-ui';

<div className="space-y-2">
  <Label htmlFor="message">Message</Label>
  <Textarea id="message" placeholder="Type your message here..." />
</div>
```

### Controlled

```typescript
const [value, setValue] = useState("");

<Textarea 
  value={value} 
  onChange={(e) => setValue(e.target.value)}
  placeholder="Enter text..."
/>
```

### With Rows

```typescript
<Textarea rows={5} placeholder="Longer textarea..." />
```

### Disabled

```typescript
<Textarea disabled placeholder="Disabled textarea" />
```

## Accessibility

- Uses semantic `<textarea>` element
- Proper label association recommended
- Focus states clearly visible
- Disabled state properly handled
- Keyboard navigation fully supported

## Related Components

- **Input** - For single-line text input (see [Input vs Textarea](#input-vs-textarea))
- **Label** - For form labels
- **NumberField** - For numeric input

## Input vs Textarea

**Textarea** and **Input** both handle text input but serve different purposes:

- **Textarea**: Multi-line text input for longer content (comments, descriptions, messages)
- **Input**: Single-line text input with floating label, error states, and helper text

Use Textarea for longer content (comments, descriptions, notes). Use Input for short text (names, emails, search).

## Implementation Details

- **Styling**: Uses design system tokens
- **Focus States**: Ring with offset for accessibility
- **Design System**: Integrates with OKLCH color system
- **Min Height**: Ensures usable minimum size

