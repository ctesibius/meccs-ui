# Dialog

## Description

A modal dialog component for displaying content in an overlay. Includes focus trap, click-outside handling, and keyboard navigation. Built with composable sub-components.

## Visual Design

- Centered modal with backdrop overlay
- Fade and zoom animations
- Close button in top-right corner
- Responsive design
- Focus trap for accessibility

## Use Cases

- Confirmation dialogs
- Forms in modals
- Content display
- User interactions
- Settings panels

## API

### Props

#### Dialog

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | `boolean` | - | Controlled open state |
| defaultOpen | `boolean` | `false` | Uncontrolled default open state |
| onOpenChange | `(open: boolean) => void` | - | Callback when open state changes |

#### DialogTrigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| asChild | `boolean` | `false` | Render as child component |

#### DialogContent

Main content container with close button.

#### DialogHeader

Header section container.

#### DialogFooter

Footer section container.

#### DialogTitle

Title heading (h2).

#### DialogDescription

Description text.

#### DialogClose

Close button component.

### Exported Components

- `Dialog` - Root container
- `DialogTrigger` - Trigger button
- `DialogPortal` - Portal wrapper
- `DialogOverlay` - Backdrop overlay
- `DialogContent` - Main content
- `DialogHeader` - Header container
- `DialogFooter` - Footer container
- `DialogTitle` - Title heading
- `DialogDescription` - Description text
- `DialogClose` - Close button

## Examples

### Basic Dialog

```typescript
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@ctesibius/meccs-ui';

<Dialog>
  <DialogTrigger>Open Dialog</DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>Dialog description text.</DialogDescription>
    </DialogHeader>
    Content goes here
  </DialogContent>
</Dialog>
```

### Controlled

```typescript
const [open, setOpen] = useState(false);

<Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger>Open</DialogTrigger>
  <DialogContent>Content</DialogContent>
</Dialog>
```

## Accessibility

- Focus trap when open
- Escape key to close
- Click outside to close
- Proper ARIA attributes
- Screen reader friendly

## Related Components

- **AlertDialog** - For alert/confirmation dialogs (see [Dialog vs AlertDialog vs Drawer vs Sheet](#overlay-comparison))
- **Drawer** - For slide-out panels (see [Dialog vs AlertDialog vs Drawer vs Sheet](#overlay-comparison))
- **Sheet** - For side panels (see [Dialog vs AlertDialog vs Drawer vs Sheet](#overlay-comparison))

## Overlay Comparison

**Dialog**, **AlertDialog**, **Drawer**, and **Sheet** are all overlay components but serve different purposes:

- **Dialog**: Centered modal for general content (forms, information)
- **AlertDialog**: Specialized dialog for critical confirmations and alerts
- **Drawer**: Bottom drawer that slides up (mobile-friendly)
- **Sheet**: Side panel that slides in from left/right/top/bottom

Choose based on content type and user context (mobile vs desktop, critical vs informational).

## Implementation Details

- **Focus Management**: Uses focus trap hook
- **Keyboard**: Escape key handling
- **Click Outside**: Closes on outside click
- **Portal**: Renders in portal for z-index management

