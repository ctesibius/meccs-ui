# Pagination

## Description

A pagination component for navigating through pages of content. Includes previous/next buttons and page numbers.

## Visual Design

- Page number buttons
- Previous/Next buttons
- Ellipsis for many pages
- Active state styling

## Use Cases

- Table pagination
- List pagination
- Search results
- Table navigation

## API

### Props

#### Pagination

Root navigation container.

#### PaginationContent

List container for pagination items.

#### PaginationItem

Individual pagination item.

#### PaginationLink

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| isActive | `boolean` | - | Active page indicator |
| size | `ButtonSize` | `"icon"` | Button size |

#### PaginationPrevious

Previous page button.

#### PaginationNext

Next page button.

#### PaginationEllipsis

Ellipsis for skipped pages.

### Exported Components

- `Pagination` - Root container
- `PaginationContent` - List container
- `PaginationItem` - Item container
- `PaginationLink` - Page link
- `PaginationPrevious` - Previous button
- `PaginationNext` - Next button
- `PaginationEllipsis` - Ellipsis

## Examples

### Basic Pagination

```typescript
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationPrevious, PaginationNext } from '@ctesibius/meccs-ui';

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" isActive>1</PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>
```

## Accessibility

- `role="navigation"`
- `aria-label="pagination"`
- `aria-current` on active page
- Screen reader support

## Related Components

- **DataTable** - Uses pagination
- **Button** - For navigation buttons

## Implementation Details

- Semantic nav structure
- Button variants for styling
- Ellipsis handling

