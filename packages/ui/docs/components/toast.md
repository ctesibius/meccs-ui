# Toast

## Description

A toast notification component for displaying temporary messages. Supports variants, actions, and swipe-to-dismiss.

## Visual Design

- **Variants**: `default`, `destructive`
- Slide-in animations
- Swipe to dismiss
- Action buttons
- Close button

## Use Cases

- Success notifications
- Error messages
- Temporary alerts
- Action confirmations

## API

### Props

#### Toast

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | `boolean` | - | Controlled open state |
| defaultOpen | `boolean` | `true` | Uncontrolled default open state |
| onOpenChange | `(open: boolean) => void` | - | Callback when open state changes |
| variant | `"default" \| "destructive"` | `"default"` | Visual variant |

#### ToastAction

Action button component.

#### ToastClose

Close button component.

#### ToastTitle

Title text component.

#### ToastDescription

Description text component.

### Exported Components

- `Toast` - Toast container
- `ToastAction` - Action button
- `ToastClose` - Close button
- `ToastTitle` - Title text
- `ToastDescription` - Description text

## Examples

### Basic Toast

```typescript
import { Toast, ToastTitle, ToastDescription } from '@ctesibius/meccs-ui';

<Toast>
  <ToastTitle>Success</ToastTitle>
  <ToastDescription>Operation completed.</ToastDescription>
</Toast>
```

### With Action

```typescript
<Toast>
  <ToastTitle>File deleted</ToastTitle>
  <ToastDescription>The file has been deleted.</ToastDescription>
  <ToastAction altText="Undo">Undo</ToastAction>
</Toast>
```

## Accessibility

- Proper ARIA attributes
- Keyboard navigation
- Screen reader support

## Related Components

- **Toaster** - Toast container/provider
- **Sonner** - Alternative toast system

## Implementation Details

- Swipe gestures
- Auto-dismiss support
- Portal rendering

