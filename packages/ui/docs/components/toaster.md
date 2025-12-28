# Toaster

## Description

A toast container component that provides a context for managing toast notifications. Renders toasts in a fixed position.

## Visual Design

- Fixed position container
- Stack of toasts
- Position options (top, bottom, etc.)
- Z-index management

## Use Cases

- Toast notification system
- Global toast container
- Notification management

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| position | `ToastPosition` | - | Toast position |

### Exported Components

- `Toaster` - Toast container

## Examples

### Basic Toaster

```typescript
import { Toaster } from '@ctesibius/meccs-ui';

function App() {
  return (
    <>
      <Toaster />
      {/* App content */}
    </>
  );
}
```

## Accessibility

- Proper ARIA live regions
- Screen reader announcements

## Related Components

- **Toast** - Individual toast component
- **useToast** - Hook for showing toasts

## Implementation Details

- Toast queue management
- Position handling
- Auto-dismiss logic

