# DataTable

## Description

An advanced data table component built on TanStack Table. Supports sorting, filtering, pagination, row selection, column reordering, and inline editing.

## Visual Design

- Sortable columns
- Filterable columns
- Pagination
- Row selection
- Column reordering (drag & drop)
- Inline editing
- Column pinning

## Use Cases

- Data grids
- Admin tables
- Sortable lists
- Filterable data
- Editable tables

## API

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| columns | `ColumnDef<TData, TValue>[]` | - | **Required** - Table columns |
| data | `TData[]` | - | **Required** - Table data |
| enableSorting | `boolean` | - | Enable column sorting |
| enableFiltering | `boolean` | - | Enable filtering |
| enableRowSelection | `boolean` | - | Enable row selection |
| enablePagination | `boolean` | - | Enable pagination |
| enableColumnVisibility | `boolean` | - | Enable column visibility toggle |
| enableInlineEdit | `boolean` | - | Enable inline cell editing |
| enableColumnPinning | `boolean` | - | Enable column pinning |
| enableColumnReorder | `boolean` | - | Enable column reordering |
| enableRowReorder | `boolean` | - | Enable row reordering |
| initialSorting | `SortingState` | - | Initial sort state |
| initialFilters | `FilterConfig<TData>[]` | - | Initial filters |
| onRowSelectionChange | `(selection: RowSelectionState) => void` | - | Selection callback |
| onCellEdit | `(rowIndex, columnId, value) => void` | - | Cell edit callback |

### Exported Components

- `DataTable` - Data table component

## Examples

### Basic DataTable

```typescript
import { DataTable } from '@ctesibius/meccs-ui';

<DataTable 
  columns={columns} 
  data={data}
  enableSorting
  enableFiltering
/>
```

## Accessibility

- Keyboard navigation
- ARIA table roles
- Screen reader support

## Related Components

- **Table** - Base table component
- **DataTableAdvanced** - Enhanced features

## Implementation Details

- Built on TanStack Table
- Drag & drop for reordering
- Inline editing support

