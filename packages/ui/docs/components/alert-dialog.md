# AlertDialog

## Description

A specialized dialog component for alert and confirmation dialogs. Similar to Dialog but designed for critical user actions and confirmations.

## Visual Design

- Centered modal with backdrop
- Alert icon support
- Action buttons (Cancel/Action)
- Focus trap
- Keyboard navigation

## Use Cases

- Delete confirmations
- Critical warnings
- Action confirmations
- Error alerts
- Important notifications

## API

### Props

Similar to Dialog component. All sub-components follow the same pattern.

### Exported Components

- `AlertDialog` - Root container
- `AlertDialogTrigger` - Trigger button
- `AlertDialogPortal` - Portal wrapper
- `AlertDialogOverlay` - Backdrop overlay
- `AlertDialogContent` - Main content
- `AlertDialogHeader` - Header container
- `AlertDialogFooter` - Footer container
- `AlertDialogTitle` - Title heading
- `AlertDialogDescription` - Description text
- `AlertDialogAction` - Action button
- `AlertDialogCancel` - Cancel button

## Examples

### Confirmation Dialog

```typescript
import { AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogAction, AlertDialogCancel } from '@ctesibius/meccs-ui';

<AlertDialog>
  <AlertDialogTrigger>Delete</AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
      <AlertDialogDescription>
        This action cannot be undone.
      </AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
```

## Accessibility

- Focus trap
- Escape key to close
- Proper ARIA roles
- Screen reader support

## Related Components

- **Dialog** - For general modals (see [Dialog vs AlertDialog vs Drawer vs Sheet](#overlay-comparison))
- **Toast** - For non-blocking notifications

## Overlay Comparison

**AlertDialog** is a specialized version of **Dialog** designed for critical user actions:

- **AlertDialog**: For confirmations, warnings, and critical actions (includes AlertTriangle icon, action/cancel buttons)
- **Dialog**: For general modal content (forms, information, settings)
- **Drawer**: For bottom slide-out panels (mobile-friendly)
- **Sheet**: For side slide-in panels (navigation, filters)

Use AlertDialog for destructive actions and critical confirmations. Use Dialog for general content.

## Implementation Details

- Built on Dialog pattern
- Includes AlertTriangle icon support
- Action buttons use button variants

