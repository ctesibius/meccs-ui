# ContextMenu

## Description

A context menu component that appears on right-click. Provides a menu of actions contextual to the clicked element.

## Visual Design

- Right-click triggered menu
- Position-aware
- Menu items with icons
- Separators and submenus support

## Use Cases

- Right-click menus
- Contextual actions
- File operations
- Text selection menus

## API

### Props

#### ContextMenu

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | `boolean` | - | Controlled open state |
| onOpenChange | `(open: boolean) => void` | - | Callback when open state changes |

#### ContextMenuTrigger

Container that triggers the menu on right-click.

#### ContextMenuContent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| side | `"top" \| "right" \| "bottom" \| "left"` | - | Position |
| align | `"start" \| "center" \| "end"` | - | Alignment |

#### ContextMenuItem

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| disabled | `boolean` | - | Disable the item |

### Exported Components

- `ContextMenu` - Root container
- `ContextMenuTrigger` - Trigger container
- `ContextMenuContent` - Menu content
- `ContextMenuItem` - Menu item
- `ContextMenuSeparator` - Separator
- `ContextMenuSub` - Submenu
- `ContextMenuSubTrigger` - Submenu trigger
- `ContextMenuSubContent` - Submenu content

## Examples

### Basic Context Menu

```typescript
import { ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem } from '@ctesibius/meccs-ui';

<ContextMenu>
  <ContextMenuTrigger>Right-click me</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Copy</ContextMenuItem>
    <ContextMenuItem>Paste</ContextMenuItem>
    <ContextMenuSeparator />
    <ContextMenuItem>Delete</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

## Accessibility

- Keyboard navigation
- Screen reader support
- ARIA menu roles

## Related Components

- **DropdownMenu** - For click-triggered menus
- **Menu** - For navigation menus

## Implementation Details

- Right-click event handling
- Position calculation
- Submenu support

