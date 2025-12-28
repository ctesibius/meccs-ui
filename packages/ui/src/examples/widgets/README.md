# Widget Adapters for Low-Code Builders

This directory contains widget adapters that make meccs-ui components compatible with low-code builder platforms like Retool, ToolJet, or custom builders.

## Overview

Low-code builders require components to:
1. Accept JSON-serializable props (no functions)
2. Use string-based event system instead of function callbacks
3. Expose internal state through variables
4. Support dynamic prop injection

## Architecture

### Widget Adapter Pattern

```
┌─────────────────┐
│  Low-Code       │
│  Builder        │
└────────┬────────┘
         │ JSON Props
         │ String Events
         ▼
┌─────────────────┐
│  Widget Adapter │  ← Converts JSON to component props
│  (This File)    │  ← Handles event callbacks
└────────┬────────┘
         │ Component Props
         │ Function Callbacks
         ▼
┌─────────────────┐
│  meccs-ui       │
│  Component      │
└─────────────────┘
```

## Usage Example

### In Your Low-Code Builder

```typescript
import { DataTableAdvancedWidget } from '@meccs-ui/examples/widgets';

// Widget configuration (JSON-serializable)
const widgetConfig = {
  type: 'dataTableAdvanced',
  properties: {
    data: [
      { id: 1, name: 'John', email: 'john@example.com', status: 'Active' },
      { id: 2, name: 'Jane', email: 'jane@example.com', status: 'Inactive' },
    ],
    columns: [
      { id: 'name', accessorKey: 'name', header: 'Name' },
      { id: 'email', accessorKey: 'email', header: 'Email', format: 'text' },
      { id: 'status', accessorKey: 'status', header: 'Status', renderer: 'badge' },
    ],
    enableSorting: true,
    enableFiltering: true,
    enableRowSelection: true,
    enablePagination: true,
    pageSize: 10,
  },
  events: {
    onRowSelectionChange: 'handleRowSelection',
    onRowClick: 'handleRowClick',
  },
};

// Render widget
<DataTableAdvancedWidget
  id="table1"
  type="dataTableAdvanced"
  properties={widgetConfig.properties}
  events={widgetConfig.events}
  fireEvent={(eventName, data) => {
    // Handle event - call your builder's event handler
    console.log(`Event: ${eventName}`, data);
  }}
  setExposedVariable={(key, value) => {
    // Expose variable to builder context
    console.log(`Variable: ${key} =`, value);
  }}
/>
```

### ButtonWidget Example

```typescript
import { ButtonWidget } from '@meccs-ui/examples/widgets';

<ButtonWidget
  id="btn1"
  type="button"
  properties={{
    label: 'Save',
    variant: 'default',
    size: 'default',
    disabled: false,
  }}
  events={{
    onClick: 'handleSave',
  }}
  fireEvent={(eventName, data) => {
    console.log(`Event: ${eventName}`, data);
  }}
/>
```

**Exposed Variables:**
- `lastClick` - Last click event data with timestamp
- `isFocused` - Current focus state (boolean)

### DataTableAdvancedWidget Exposed Variables

The widget automatically exposes these variables:

- `data` - Current table data
- `columns` - Column definitions
- `selectedRows` - Object with selected row IDs as keys
- `selectedRowIds` - Array of selected row IDs
- `selectedRowCount` - Number of selected rows
- `filters` - Current active filters
- `globalFilter` - Global search filter value
- `columnSizing` - Column width settings
- `columnOrder` - Current column order
- `clickedRow` - Last clicked row data
- `clickedRowIndex` - Index of last clicked row
- `lastAction` - Last row action executed
- `lastEdit` - Last cell edit
- `exportedData` - Last exported data
- `exportFormat` - Format of last export

## Creating New Widget Adapters

### Step 1: Define Serializable Types

```typescript
export interface MyWidgetProperties {
  // Only JSON-serializable types
  data?: any[];
  title?: string;
  enabled?: boolean;
  // NO functions!
}
```

### Step 2: Create Adapter Component

```typescript
export function MyWidgetAdapter({
  properties,
  events,
  fireEvent,
  setExposedVariable,
}: WidgetProps) {
  // Convert JSON props to component props
  const componentProps = useMemo(() => {
    return {
      data: properties.data,
      title: properties.title,
      // ... convert as needed
    };
  }, [properties]);

  // Handle events
  const handleChange = useCallback((value: any) => {
    setExposedVariable?.('value', value);
    fireEvent?.(events?.onChange || '', { value });
  }, [events, fireEvent, setExposedVariable]);

  return (
    <MyComponent
      {...componentProps}
      onChange={handleChange}
    />
  );
}
```

### Step 3: Document Exposed Variables

List all variables the widget exposes for builder users.

## Best Practices

1. **Always validate props** - Handle missing or invalid props gracefully
2. **Provide defaults** - Use sensible defaults for all optional props
3. **Expose state** - Make internal state available through exposed variables
4. **Handle errors** - Wrap component in error boundary if needed
5. **Type safety** - Use TypeScript for better developer experience
6. **Documentation** - Document all props, events, and exposed variables

## Security Considerations

⚠️ **Important**: The `parseFunction` helper in the example uses `new Function()` which can be a security risk. In production:

- Use a proper expression parser (e.g., `expr-eval`, `mathjs`)
- Implement sandboxing for user-provided code
- Validate and sanitize all inputs
- Consider using Web Workers for code execution

## Available Widget Adapters

- `DataTableAdvancedWidget` - Full-featured data table with sorting, filtering, pagination, etc.
- `ButtonWidget` - Simple button component adapter (example for basic components)

## Contributing

When adding new widget adapters:

1. Follow the existing pattern
2. Add TypeScript types for all props
3. Document exposed variables
4. Include usage examples
5. Add tests if possible

