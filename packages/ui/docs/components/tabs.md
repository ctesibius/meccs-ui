# Tabs

## Description

A tabs component for organizing content into multiple panels. Supports multiple variants, sizes, and orientations (horizontal/vertical).

## Visual Design

- **Variants**: `default`, `underline`, `enclosed`, `soft`, `solid`, `line`, `boxed`, `segmented`, `bar-top`, `bar-bottom`, `bar-left`, `bar-right`
- **Sizes**: `sm`, `default`, `lg`
- **Orientations**: `horizontal`, `vertical`
- Smooth transitions between tabs

## Use Cases

- Content organization
- Settings panels
- Multi-step forms
- Navigation sections
- Tabbed interfaces

## API

### Props

#### Tabs

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | - | Controlled active tab |
| defaultValue | `string` | - | Uncontrolled default tab |
| onValueChange | `(value: string) => void` | - | Callback when tab changes |
| variant | `TabsVariant` | `"default"` | Visual variant |
| size | `"sm" \| "default" \| "lg"` | `"default"` | Size variant |
| orientation | `"horizontal" \| "vertical"` | `"horizontal"` | Tab orientation |

#### TabsList

Container for tab triggers.

#### TabsTrigger

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | - | **Required** - Tab value |

#### TabsContent

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| value | `string` | - | **Required** - Associated tab value |

### Exported Components

- `Tabs` - Root container
- `TabsList` - Tab list container
- `TabsTrigger` - Tab trigger button
- `TabsContent` - Tab content panel

## Examples

### Basic Tabs

```typescript
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@ctesibius/meccs-ui';

<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content 1</TabsContent>
  <TabsContent value="tab2">Content 2</TabsContent>
</Tabs>
```

### Variants

```typescript
<Tabs variant="underline">...</Tabs>
<Tabs variant="enclosed">...</Tabs>
<Tabs variant="segmented">...</Tabs>
```

## Accessibility

- Keyboard navigation (Arrow keys)
- ARIA tabs roles
- Focus management
- Screen reader support

## Related Components

- **Accordion** - For collapsible sections
- **NavigationMenu** - For navigation menus

## Implementation Details

- Context API for state management
- CVA for variant system
- Smooth animations

