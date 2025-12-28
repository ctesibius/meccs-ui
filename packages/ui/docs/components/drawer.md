# Drawer

## Description

A bottom drawer component that slides up from the bottom of the screen. Built on vaul library. Perfect for mobile-friendly modals and panels.

## Visual Design

- Slides up from bottom
- Drag handle indicator
- Backdrop overlay
- Smooth animations
- Responsive design

## Use Cases

- Mobile menus
- Bottom sheets
- Action panels
- Mobile-friendly modals
- Settings panels

## API

### Props

#### Drawer

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | `boolean` | - | Controlled open state |
| onOpenChange | `(open: boolean) => void` | - | Callback when open state changes |
| direction | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | Slide direction |
| shouldScaleBackground | `boolean` | `true` | Scale background on open |

### Exported Components

- `Drawer` - Root container
- `DrawerTrigger` - Trigger button
- `DrawerPortal` - Portal wrapper
- `DrawerOverlay` - Backdrop overlay
- `DrawerContent` - Main content
- `DrawerHeader` - Header container
- `DrawerFooter` - Footer container
- `DrawerTitle` - Title heading
- `DrawerDescription` - Description text
- `DrawerClose` - Close button

## Examples

### Basic Drawer

```typescript
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle } from '@ctesibius/meccs-ui';

<Drawer>
  <DrawerTrigger>Open Drawer</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Drawer Title</DrawerTitle>
    </DrawerHeader>
    Content here
  </DrawerContent>
</Drawer>
```

## Accessibility

- Keyboard navigation
- Focus management
- Screen reader support
- ARIA attributes

## Related Components

- **Sheet** - For side panels (see [Dialog vs AlertDialog vs Drawer vs Sheet](#overlay-comparison))
- **Dialog** - For centered modals (see [Dialog vs AlertDialog vs Drawer vs Sheet](#overlay-comparison))

## Overlay Comparison

**Drawer** is optimized for mobile interactions:

- **Drawer**: Bottom drawer that slides up (mobile-optimized, drag gestures)
- **Dialog**: Centered modal (desktop-optimized)
- **Sheet**: Side panel (left/right/top/bottom)
- **AlertDialog**: Critical confirmation modal

Use Drawer for mobile-friendly modals and bottom sheets. Use Dialog for desktop-centered content.

## Implementation Details

- Built on vaul library
- Supports drag gestures
- Smooth animations
- Mobile-optimized

