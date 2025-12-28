# Table

## Description

A table component with semantic HTML structure. Includes header, body, footer, and cell components with proper styling.

## Visual Design

- Semantic table structure
- Border styling
- Hover effects
- Selected state support
- Responsive design

## Use Cases

- Data tables
- Lists of data
- Comparison tables
- Reports
- Data display

## API

### Props

All components accept standard HTML table element props plus `className`.

### Exported Components

- `Table` - Main table element
- `TableHeader` - Header section (thead)
- `TableBody` - Body section (tbody)
- `TableFooter` - Footer section (tfoot)
- `TableRow` - Table row (tr)
- `TableHead` - Header cell (th)
- `TableCell` - Data cell (td)
- `TableCaption` - Table caption

## Examples

### Basic Table

```typescript
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@ctesibius/meccs-ui';

<Table>
  <TableHeader>
    <TableRow>
      <TableHead>Name</TableHead>
      <TableHead>Email</TableHead>
    </TableRow>
  </TableHeader>
  <TableBody>
    <TableRow>
      <TableCell>John</TableCell>
      <TableCell>john@example.com</TableCell>
    </TableRow>
  </TableBody>
</Table>
```

## Accessibility

- Semantic HTML structure
- Proper table roles
- Screen reader support
- Keyboard navigation

## Related Components

- **DataTable** - Enhanced table with features
- **DataTableAdvanced** - Advanced table features

## Implementation Details

- Semantic HTML
- Design system styling
- Hover and selected states

