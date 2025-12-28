# Sidebar

## Description

A sidebar component with collapsible state, mobile support, and persistence. Includes provider, trigger, and content components.

## Visual Design

- Collapsible sidebar
- Mobile drawer
- Expanded/collapsed states
- Persistent state (cookie)
- Tooltips for collapsed items

## Use Cases

- App navigation
- Settings panels
- Side navigation
- Dashboard layouts

## API

### Props

#### SidebarProvider

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| defaultOpen | `boolean` | `true` | Default open state |
| open | `boolean` | - | Controlled open state |
| onOpenChange | `(open: boolean) => void` | - | Open state callback |

#### Sidebar

Main sidebar container.

#### SidebarTrigger

Toggle button for sidebar.

#### SidebarContent

Sidebar content area.

### Exported Components

- `SidebarProvider` - Context provider
- `Sidebar` - Root container
- `SidebarTrigger` - Toggle button
- `SidebarContent` - Content area
- `SidebarHeader` - Header section
- `SidebarFooter` - Footer section
- `useSidebar` - Hook for sidebar state

## Examples

### Basic Sidebar

```typescript
import { SidebarProvider, Sidebar, SidebarTrigger, SidebarContent } from '@ctesibius/meccs-ui';

<SidebarProvider>
  <Sidebar>
    <SidebarTrigger />
    <SidebarContent>
      Navigation content
    </SidebarContent>
  </Sidebar>
</SidebarProvider>
```

## Accessibility

- Keyboard shortcut (B key)
- ARIA attributes
- Focus management
- Screen reader support

## Related Components

- **Sheet** - Used for mobile sidebar
- **NavigationMenu** - For navigation items

## Implementation Details

- Cookie persistence
- Mobile/desktop transitions
- Collapsed state with tooltips

