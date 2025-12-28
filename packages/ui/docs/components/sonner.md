# Sonner

## Description

A toast notification system built on sonner library. Provides a simple API for showing toasts programmatically.

## Visual Design

- Modern toast design
- Multiple positions
- Theme-aware
- Smooth animations

## Use Cases

- Quick notifications
- Success/error messages
- Action feedback
- System notifications

## API

### Props

#### SonnerToaster

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| position | `ToastPosition` | `"bottom-right"` | Toast position |
| theme | `"light" \| "dark" \| "system"` | - | Theme |

### toast function

```typescript
toast.success("Success message");
toast.error("Error message");
toast("Default message");
```

### Exported Components

- `SonnerToaster` - Toast container
- `toast` - Toast function

## Examples

### Basic Setup

```typescript
import { SonnerToaster, toast } from '@ctesibius/meccs-ui';

function App() {
  return (
    <>
      <SonnerToaster />
      <button onClick={() => toast.success("Success!")}>
        Show Toast
      </button>
    </>
  );
}
```

### Toast Types

```typescript
toast("Default message");
toast.success("Success message");
toast.error("Error message");
toast.warning("Warning message");
toast.info("Info message");
```

## Accessibility

- ARIA live regions
- Screen reader support

## Related Components

- **Toast** - Alternative toast component
- **Toaster** - Alternative container

## Implementation Details

- Built on sonner library
- Theme integration
- Simple API

