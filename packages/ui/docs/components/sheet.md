# Sheet

## Description

A side panel component that slides in from the left, right, top, or bottom. Similar to Dialog but designed for side panels and drawers.

## Visual Design

- Slides from side (left/right/top/bottom)
- Backdrop overlay
- Smooth slide animations
- Responsive design

## Use Cases

- Side navigation
- Settings panels
- Filters
- Sidebars
- Slide-out menus

## API

### Props

#### Sheet

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | `boolean` | - | Controlled open state |
| defaultOpen | `boolean` | `false` | Uncontrolled default open state |
| onOpenChange | `(open: boolean) => void` | - | Callback when open state changes |

#### SheetContent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| side | `"top" \| "right" \| "bottom" \| "left"` | `"right"` | Slide direction |

### Exported Components

- `Sheet` - Root container
- `SheetTrigger` - Trigger button
- `SheetPortal` - Portal wrapper
- `SheetOverlay` - Backdrop overlay
- `SheetContent` - Main content
- `SheetHeader` - Header container
- `SheetFooter` - Footer container
- `SheetTitle` - Title heading
- `SheetDescription` - Description text
- `SheetClose` - Close button

## Examples

### Right Side Sheet

```typescript
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from '@ctesibius/meccs-ui';

<Sheet>
  <SheetTrigger>Open</SheetTrigger>
  <SheetContent side="right">
    <SheetHeader>
      <SheetTitle>Settings</SheetTitle>
    </SheetHeader>
    Content
  </SheetContent>
</Sheet>
```

### Left Side Sheet

```typescript
<SheetContent side="left">
  Navigation content
</SheetContent>
```

## Accessibility

- Focus trap
- Keyboard navigation
- Escape to close
- Screen reader support

## Related Components

- **Drawer** - For bottom drawers (see [Dialog vs AlertDialog vs Drawer vs Sheet](#overlay-comparison))
- **Dialog** - For centered modals (see [Dialog vs AlertDialog vs Drawer vs Sheet](#overlay-comparison))
- **Sidebar** - For persistent sidebars

## Overlay Comparison

**Sheet** is designed for side panels:

- **Sheet**: Side panel that slides in (left/right/top/bottom, great for navigation and filters)
- **Dialog**: Centered modal (general content)
- **Drawer**: Bottom drawer (mobile-friendly)
- **AlertDialog**: Critical confirmation

Use Sheet for side navigation, filters, and settings panels. Use Dialog for centered content.

## Implementation Details

- Similar structure to Dialog
- Side positioning support
- Focus management
- Portal rendering

