# NavigationMenu

## Description

A navigation menu component for main site navigation. Supports dropdowns, submenus, and keyboard navigation.

## Visual Design

- Horizontal navigation
- Dropdown menus
- Submenu support
- Keyboard navigation
- Active states

## Use Cases

- Main navigation
- Site menus
- Header navigation
- Multi-level menus

## API

### Props

#### NavigationMenu

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| open | `boolean` | - | Controlled open state |
| defaultOpen | `boolean` | `false` | Uncontrolled default open state |
| onOpenChange | `(open: boolean) => void` | - | Callback when open state changes |

#### NavigationMenuList

Container for menu items.

#### NavigationMenuItem

Individual menu item.

#### NavigationMenuTrigger

Trigger for dropdown menu.

#### NavigationMenuContent

Dropdown content.

### Exported Components

- `NavigationMenu` - Root container
- `NavigationMenuList` - Menu list
- `NavigationMenuItem` - Menu item
- `NavigationMenuTrigger` - Dropdown trigger
- `NavigationMenuContent` - Dropdown content
- `NavigationMenuLink` - Navigation link

## Examples

### Basic NavigationMenu

```typescript
import { NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuLink } from '@ctesibius/meccs-ui';

<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuLink href="/">Home</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```

## Accessibility

- Keyboard navigation
- ARIA menu roles
- Focus management
- Screen reader support

## Related Components

- **Tabs** - For tabbed navigation
- **Breadcrumb** - For breadcrumb navigation

## Implementation Details

- Position calculation
- Click outside handling
- Keyboard shortcuts

