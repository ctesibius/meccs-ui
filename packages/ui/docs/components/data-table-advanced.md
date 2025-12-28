# DataTableAdvanced

## Description

An advanced data table component with extensive features including column resizing, row expansion, grouping, aggregation, virtualization, server-side support, and more.

## Visual Design

- All DataTable features plus:
- Column resizing
- Row expansion
- Grouping and aggregation
- Virtualization
- Export/import
- Conditional formatting
- Undo/redo

## Use Cases

- Enterprise data grids
- Complex data analysis
- Large datasets
- Advanced filtering
- Data manipulation

## API

### Props

Extends DataTableProps with additional features:

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| enableColumnResizing | `boolean` | `false` | Enable column resizing |
| enableColumnReordering | `boolean` | `false` | Enable column reordering |
| enableRowReorder | `boolean` | `false` | Enable row reordering |
| enableRowActions | `boolean` | `false` | Enable row action buttons |
| enableExport | `boolean` | `false` | Enable CSV export |
| enableImport | `boolean` | `false` | Enable CSV import |
| enableRowExpansion | `boolean` | `false` | Enable expandable rows |
| enableRowGrouping | `boolean` | `false` | Enable row grouping |
| enableAggregation | `boolean` | `false` | Enable aggregations |
| enableVirtualization | `boolean` | `false` | Enable virtualization |
| serverSide | `boolean` | `false` | Server-side data |
| enableValidation | `boolean` | `false` | Enable cell validation |
| enableUndoRedo | `boolean` | `false` | Enable undo/redo |
| enableKeyboardNavigation | `boolean` | `false` | Enhanced keyboard nav |

### Exported Components

- `DataTableAdvanced` - Advanced data table component

## Examples

### Advanced Features

```typescript
import { DataTableAdvanced } from '@ctesibius/meccs-ui';

<DataTableAdvanced
  columns={columns}
  data={data}
  enableColumnResizing
  enableRowExpansion
  enableExport
  enableVirtualization
/>
```

## Accessibility

- Full keyboard navigation
- ARIA attributes
- Screen reader support

## Related Components

- **DataTable** - Base data table
- **Table** - Simple table

## Implementation Details

- Extensive feature set
- Performance optimizations
- Server-side support

