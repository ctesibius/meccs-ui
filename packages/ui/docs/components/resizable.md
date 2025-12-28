# Resizable

## Description

A resizable panel component for creating resizable layouts. Built on react-resizable-panels.

## Visual Design

- Resizable handles
- Drag to resize
- Vertical and horizontal layouts
- Smooth resizing

## Use Cases

- Split panes
- Resizable sidebars
- Code editors
- Dashboard layouts

## API

### Props

#### ResizablePanelGroup

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| direction | `"horizontal" \| "vertical"` | - | Panel direction |

#### ResizablePanel

Individual resizable panel.

#### ResizableHandle

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| withHandle | `boolean` | - | Show grip handle |

### Exported Components

- `ResizablePanelGroup` - Container for panels
- `ResizablePanel` - Resizable panel
- `ResizableHandle` - Resize handle

## Examples

### Basic Resizable

```typescript
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from '@ctesibius/meccs-ui';

<ResizablePanelGroup direction="horizontal">
  <ResizablePanel defaultSize={50}>Left</ResizablePanel>
  <ResizableHandle />
  <ResizablePanel defaultSize={50}>Right</ResizablePanel>
</ResizablePanelGroup>
```

## Accessibility

- Keyboard navigation
- Focus management
- ARIA attributes

## Related Components

- **Sheet** - For side panels
- **Sidebar** - For navigation panels

## Implementation Details

- Built on react-resizable-panels
- Drag to resize
- Smooth animations

