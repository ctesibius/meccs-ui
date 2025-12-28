# Input

## Description

A text input component with floating labels, error states, helper text, and multiple size variants. Includes built-in OTP input components for verification codes.

## Visual Design

- **Sizes**: `sm`, `default`, `lg`
- **Features**:
  - Floating label that animates on focus/value
  - 3D raised effect with shadows
  - Focus glow effect matching design system
  - Error state with destructive colors
  - Helper text support
  - Required indicator
  - Dark mode optimized

## Use Cases

- Form inputs
- Text fields
- Search inputs
- Email/password inputs
- OTP verification codes
- Number inputs (use NumberField for specialized number input)

## API

### Props

#### Input

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| size | `"sm" \| "default" \| "lg"` | `"default"` | Size variant |
| label | `string` | - | **Required** - Label text (becomes floating label) |
| required | `boolean` | `false` | Show required indicator (*) |
| error | `boolean` | `false` | Error state styling |
| helperText | `string` | - | Helper text below input |
| id | `string` | - | Input ID (auto-generated if not provided) |
| placeholder | `string` | - | Placeholder text (defaults to label if not provided) |
| className | `string` | - | Additional CSS classes |
| ...props | `InputHTMLAttributes` | - | All standard input HTML attributes |

#### InputOTP

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| maxLength | `number` | - | Maximum number of characters |
| containerClassName | `string` | - | Classes for container |
| className | `string` | - | Additional CSS classes |

#### InputOTPGroup

Container for OTP input slots.

#### InputOTPSlot

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| index | `number` | - | **Required** - Slot index |
| className | `string` | - | Additional CSS classes |

#### InputOTPSeparator

Visual separator between OTP groups.

### Exported Components

- `Input` - Main text input with floating label
- `InputOTP` - OTP input container
- `InputOTPGroup` - Group of OTP slots
- `InputOTPSlot` - Individual OTP character slot
- `InputOTPSeparator` - Separator between groups

## Examples

### Basic Input

```typescript
import { Input } from '@ctesibius/meccs-ui';

<Input label="Email" type="email" />
```

### With Error

```typescript
<Input 
  label="Email" 
  type="email" 
  error 
  helperText="Please enter a valid email address" 
/>
```

### Required Field

```typescript
<Input label="Name" required />
```

### Size Variants

```typescript
<Input label="Small" size="sm" />
<Input label="Default" size="default" />
<Input label="Large" size="lg" />
```

### OTP Input

```typescript
import { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator } from '@ctesibius/meccs-ui';

<InputOTP maxLength={6}>
  <InputOTPGroup>
    <InputOTPSlot index={0} />
    <InputOTPSlot index={1} />
    <InputOTPSlot index={2} />
  </InputOTPGroup>
  <InputOTPSeparator />
  <InputOTPGroup>
    <InputOTPSlot index={3} />
    <InputOTPSlot index={4} />
    <InputOTPSlot index={5} />
  </InputOTPGroup>
</InputOTP>
```

## Accessibility

- Proper label association via `aria-labelledby`
- Error state communicated via `aria-invalid`
- Helper text linked via `aria-describedby`
- Required fields indicated with asterisk and `aria-label`
- Keyboard navigation fully supported
- Focus states clearly visible

## Related Components

- **Textarea** - For multi-line text input (see [Input vs Textarea](#input-vs-textarea))
- **NumberField** - For numeric input with controls
- **Select** - For dropdown selection
- **Label** - Standalone label component

## Input vs Textarea

**Input** and **Textarea** both handle text input but serve different purposes:

- **Input**: Single-line text input with floating label, error states, and helper text
- **Textarea**: Multi-line text input for longer content (comments, descriptions, messages)

Use Input for short text (names, emails, search). Use Textarea for longer content (comments, descriptions, notes).

## Implementation Details

- **Floating Label**: Uses CSS transitions and `:placeholder-shown` pseudo-class
- **State Management**: Controlled or uncontrolled via standard input props
- **Focus Effects**: Custom shadow and border glow using color-mix
- **Error States**: Destructive color scheme with matching focus effects
- **OTP Input**: Uses `input-otp` library under the hood

