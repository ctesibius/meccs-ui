# Breadcrumb

## Description

A breadcrumb navigation component for showing the current page's location in a hierarchy.

## Visual Design

- Horizontal navigation
- Separator icons
- Link styling
- Ellipsis for overflow

## Use Cases

- Navigation hierarchy
- Page location
- Site structure
- Breadcrumb trails

## API

### Props

All components accept standard HTML element props.

### Exported Components

- `Breadcrumb` - Root nav container
- `BreadcrumbList` - List container (ol)
- `BreadcrumbItem` - Individual item (li)
- `BreadcrumbLink` - Link component
- `BreadcrumbPage` - Current page (non-link)
- `BreadcrumbSeparator` - Separator icon
- `BreadcrumbEllipsis` - Ellipsis for overflow

## Examples

### Basic Breadcrumb

```typescript
import { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage } from '@ctesibius/meccs-ui';

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbItem>
      <BreadcrumbPage>Current</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

## Accessibility

- `aria-label="breadcrumb"` on nav
- `aria-current="page"` on current page
- Semantic HTML structure

## Related Components

- **NavigationMenu** - For main navigation
- **Tabs** - For tabbed navigation

## Implementation Details

- Semantic nav structure
- Separator handling
- Link support via Slot

