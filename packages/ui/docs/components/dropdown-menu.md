# DropdownMenu

## Description

A dropdown menu component triggered by click. Similar to ContextMenu but activated by click instead of right-click. Supports submenus and separators.

## Visual Design

- Click-triggered menu
- Position-aware
- Menu items with icons
- Separators and submenus

## Use Cases

- Action menus
- User menus
- Dropdown actions
- Navigation menus

## API

### Props

#### DropdownMenu

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | `boolean` | - | Controlled open state |
| defaultOpen | `boolean` | `false` | Uncontrolled default open state |
| onOpenChange | `(open: boolean) => void` | - | Callback when open state changes |

#### DropdownMenuTrigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| asChild | `boolean` | `false` | Render as child component |

#### DropdownMenuContent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| side | `"top" \| "right" \| "bottom" \| "left"` | `"bottom"` | Position |
| align | `"start" \| "center" \| "end"` | `"start"` | Alignment |

#### DropdownMenuItem

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| disabled | `boolean` | - | Disable the item |

### Exported Components

- `DropdownMenu` - Root container
- `DropdownMenuTrigger` - Trigger button
- `DropdownMenuContent` - Menu content
- `DropdownMenuItem` - Menu item
- `DropdownMenuSeparator` - Separator
- `DropdownMenuSub` - Submenu
- `DropdownMenuSubTrigger` - Submenu trigger
- `DropdownMenuSubContent` - Submenu content
- `DropdownMenuLabel` - Menu label
- `DropdownMenuGroup` - Menu group

## Examples

### Basic Dropdown Menu

```typescript
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from '@ctesibius/meccs-ui';

<DropdownMenu>
  <DropdownMenuTrigger>Actions</DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Edit</DropdownMenuItem>
    <DropdownMenuItem>Delete</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

## Accessibility

- Keyboard navigation
- Screen reader support
- ARIA menu roles
- Focus management

## Related Components

- **ContextMenu** - For right-click menus
- **Select** - For selection dropdowns

## Implementation Details

- Click event handling
- Position calculation
- Submenu support
- Click outside to close

