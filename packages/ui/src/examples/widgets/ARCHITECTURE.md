# Widget Adapter Architecture

## File Structure

```
packages/ui/src/
├── components/ui/              ← Original UI Components (Pure React)
│   ├── data-table-advanced.tsx
│   ├── button.tsx
│   ├── input.tsx
│   └── ...
│
└── examples/widgets/           ← Widget Adapters (Wrappers for Low-Code)
    ├── DataTableAdvancedWidget.tsx  ← Wraps data-table-advanced.tsx
    ├── ButtonWidget.tsx             ← Wraps button.tsx
    └── ...
```

## Architecture Pattern

### Separation of Concerns

```
┌─────────────────────────────────────────────────────────┐
│                    Low-Code Builder                      │
│  (Retool, ToolJet, Custom Builder)                      │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ JSON Props + String Events
                     ▼
┌─────────────────────────────────────────────────────────┐
│              Widget Adapter Layer                        │
│  (examples/widgets/*.tsx)                               │
│                                                          │
│  • Converts JSON → Component Props                      │
│  • Handles String Events → Function Callbacks            │
│  • Exposes Variables                                     │
│  • Validates & Sanitizes Input                          │
└────────────────────┬────────────────────────────────────┘
                     │
                     │ Component Props + Function Callbacks
                     ▼
┌─────────────────────────────────────────────────────────┐
│              UI Component Layer                          │
│  (components/ui/*.tsx)                                  │
│                                                          │
│  • Pure React Components                                 │
│  • Standard Props Interface                              │
│  • Function Callbacks                                    │
│  • No Low-Code Dependencies                             │
└─────────────────────────────────────────────────────────┘
```

## Why Separate Files?

### 1. **Separation of Concerns**
   - **UI Components** (`components/ui/`) = Pure React, reusable anywhere
   - **Widget Adapters** (`examples/widgets/`) = Low-code specific, optional

### 2. **No Modification to Core Components**
   - UI components remain unchanged
   - Can be used directly in regular React apps
   - Widget adapters are optional wrappers

### 3. **Clear Boundaries**
   ```
   UI Component (data-table-advanced.tsx)
   ├── Accepts: Component Props (TypeScript interfaces)
   ├── Uses: Function callbacks (onClick, onChange)
   └── Returns: React Component
   
   Widget Adapter (DataTableAdvancedWidget.tsx)
   ├── Accepts: JSON Props + String Events
   ├── Converts: JSON → Component Props
   ├── Converts: String Events → Function Callbacks
   └── Returns: Wrapped Component
   ```

## Example Flow

### 1. Low-Code Builder Configuration (JSON)
```json
{
  "type": "dataTableAdvanced",
  "properties": {
    "data": "{{query1.data}}",
    "columns": [
      { "id": "name", "accessorKey": "name", "header": "Name" }
    ],
    "enableSorting": true
  },
  "events": {
    "onRowSelectionChange": "handleSelection"
  }
}
```

### 2. Widget Adapter Receives JSON
```typescript
// DataTableAdvancedWidget.tsx
export function DataTableAdvancedWidget({
  properties,  // ← JSON object
  events,      // ← String event names
  fireEvent,   // ← Builder's event handler
  setExposedVariable
}) {
  // Convert JSON columns to ColumnDef[]
  const columns = convertColumns(properties.columns);
  
  // Convert string event to function callback
  const handleSelection = (selection) => {
    fireEvent(events.onRowSelectionChange, { selection });
  };
  
  // Wrap and pass to UI component
  return (
    <DataTableAdvanced
      data={properties.data}
      columns={columns}           // ← Converted
      onRowSelectionChange={handleSelection}  // ← Converted
    />
  );
}
```

### 3. UI Component Receives Standard Props
```typescript
// data-table-advanced.tsx (unchanged)
export function DataTableAdvanced({
  data,                    // ← Standard prop
  columns,                  // ← Standard prop (ColumnDef[])
  onRowSelectionChange,    // ← Standard callback function
}) {
  // Pure React component logic
  // No knowledge of low-code builders
}
```

## Benefits of This Architecture

### ✅ **Reusability**
- UI components work in regular React apps
- UI components work in low-code builders (via adapters)
- No code duplication

### ✅ **Maintainability**
- UI components can evolve independently
- Widget adapters can be updated without touching UI code
- Clear separation makes debugging easier

### ✅ **Flexibility**
- Can create multiple adapters for different builders
- Can add builder-specific features in adapters
- UI components stay framework-agnostic

### ✅ **Type Safety**
- UI components have strong TypeScript types
- Widget adapters validate JSON props
- Clear conversion layer

## File Comparison

### UI Component (Original)
```typescript
// components/ui/data-table-advanced.tsx
export function DataTableAdvanced({
  data: TData[],
  columns: ColumnDef<TData, TValue>[],
  onRowSelectionChange?: (selection: RowSelectionState) => void,
  // ... other standard React props
}) {
  // Component implementation
}
```

### Widget Adapter (Wrapper)
```typescript
// examples/widgets/DataTableAdvancedWidget.tsx
export function DataTableAdvancedWidget({
  properties: {
    data?: any[],  // ← JSON-serializable
    columns?: SerializableColumnDef[],  // ← JSON-serializable
    // ...
  },
  events: {
    onRowSelectionChange?: string,  // ← Event name string
  },
  fireEvent?: (name: string, data: any) => void,
}) {
  // Convert JSON props to component props
  const columns = convertColumns(properties.columns);
  
  // Convert string events to callbacks
  const handleSelection = (selection) => {
    fireEvent(events.onRowSelectionChange, { selection });
  };
  
  // Wrap UI component
  return (
    <DataTableAdvanced
      data={properties.data}
      columns={columns}
      onRowSelectionChange={handleSelection}
    />
  );
}
```

## Summary

- **Widget files are separate** ✅
- **Widget files wrap UI files** ✅
- **UI files remain unchanged** ✅
- **Clear separation of concerns** ✅

This pattern allows you to:
1. Use UI components directly in React apps
2. Use UI components in low-code builders via adapters
3. Maintain both without conflicts
4. Keep code clean and organized

