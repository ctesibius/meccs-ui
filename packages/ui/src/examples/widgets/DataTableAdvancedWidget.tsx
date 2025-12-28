/**
 * DataTableAdvanced Widget Adapter for Low-Code Builders
 *
 * This adapter wraps the DataTableAdvanced component to make it compatible
 * with low-code builder platforms like Retool, ToolJet, or custom builders.
 *
 * It converts JSON-serializable props to component props and handles
 * event callbacks through a string-based event system.
 */

import React, { useMemo, useCallback } from 'react';
import { DataTableAdvanced } from '../../components/ui/data-table-advanced';
import type { AdvancedColumnDef } from '../../components/ui/data-table-advanced';
import type { FormatterType } from '../../components/ui/data-table-formatters';
import type { RendererType } from '../../components/ui/data-table-renderers';
import type { ColumnDef } from '@tanstack/react-table';

/**
 * JSON-serializable column definition for low-code builders
 */
export interface SerializableColumnDef {
  id?: string;
  accessorKey?: string;
  header?: string;
  format?: FormatterType;
  formatOptions?: Record<string, any>;
  renderer?: RendererType;
  minWidth?: number;
  maxWidth?: number;
  enableSorting?: boolean;
  enableFiltering?: boolean;
  cell?: string; // Serialized cell renderer function (optional, advanced)
}

/**
 * Widget properties interface (JSON-serializable)
 */
export interface DataTableAdvancedWidgetProperties {
  // Data
  data?: any[];
  columns?: SerializableColumnDef[];

  // Feature toggles
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enableRowSelection?: boolean;
  enablePagination?: boolean;
  enableColumnResizing?: boolean;
  enableColumnReordering?: boolean;
  enableRowReorder?: boolean;
  enableRowActions?: boolean;
  enableExport?: boolean;
  enableImport?: boolean;
  enableConditionalFormatting?: boolean;
  enableCellRenderers?: boolean;
  enableFormatting?: boolean;

  // Pagination
  pageSize?: number;
  initialPage?: number;

  // Initial state
  initialSorting?: Array<{ id: string; desc?: boolean }>;
  initialFilters?: Array<{ columnId: string; operator: string; value: any }>;
  initialColumnSizing?: Record<string, number>;
  initialColumnOrder?: string[];

  // Display
  emptyMessage?: string;
  showFilterBar?: boolean;
  filterableColumns?: string[];

  // Row actions
  rowActions?: Array<{
    id: string;
    label: string;
    icon?: string; // Icon name from lucide-react
    variant?: 'default' | 'destructive' | 'outline' | 'ghost';
  }>;

  // Conditional formatting
  conditionalFormatting?: Array<{
    columnId: string;
    condition: string; // Serialized function or condition expression
    style: React.CSSProperties;
  }>;

  // Row ID function (serialized)
  getRowId?: string; // Serialized function: "(row, index) => row.id || index"
}

/**
 * Widget events interface
 */
export interface DataTableAdvancedWidgetEvents {
  onRowSelectionChange?: string; // Event name
  onFiltersChange?: string;
  onGlobalFilterChange?: string;
  onColumnSizingChange?: string;
  onColumnOrderChange?: string;
  onRowReorder?: string;
  onRowClick?: string;
  onRowAction?: string;
  onCellEdit?: string;
  onExport?: string;
  onImport?: string;
}

/**
 * Widget component props (matches low-code builder pattern)
 */
export interface DataTableAdvancedWidgetProps {
  id: string;
  type: string;
  properties: DataTableAdvancedWidgetProperties;
  styles?: Record<string, any>;
  events?: DataTableAdvancedWidgetEvents;
  fireEvent?: (eventName: string, data?: any) => void;
  setExposedVariable?: (key: string, value: any) => void;
  setExposedVariables?: (variables: Record<string, any>) => void;
  height?: number;
  width?: number;
  className?: string;
}

/**
 * Convert serializable column definitions to AdvancedColumnDef
 */
function convertColumns(
  columns: SerializableColumnDef[] = []
): AdvancedColumnDef<any, any>[] {
  return columns.map((col) => {
    const columnDef: ColumnDef<any, any> = {
      id: col.id,
      accessorKey: col.accessorKey,
      header: col.header || col.accessorKey,
      minWidth: col.minWidth,
      maxWidth: col.maxWidth,
      enableSorting: col.enableSorting ?? true,
      enableFiltering: col.enableFiltering ?? true,
    };

    // Add formatting if specified
    if (col.format) {
      columnDef.format = col.format;
      columnDef.formatOptions = col.formatOptions;
    }

    // Add renderer if specified
    if (col.renderer) {
      columnDef.renderer = col.renderer;
    }

    return columnDef;
  });
}

/**
 * Parse serialized function string (for advanced use cases)
 * WARNING: Only use with trusted input in sandboxed environments
 */
function parseFunction(funcString?: string): ((...args: any[]) => any) | undefined {
  if (!funcString) return undefined;

  try {
    // In a real implementation, you'd want to use a sandboxed eval
    // or a proper expression parser for security
    // This is just an example - DO NOT use eval in production without proper sandboxing
    return new Function('return ' + funcString)();
  } catch {
    return undefined;
  }
}

/**
 * DataTableAdvanced Widget Component
 *
 * Usage in low-code builder:
 * ```json
 * {
 *   "type": "dataTableAdvanced",
 *   "properties": {
 *     "data": "{{query1.data}}",
 *     "columns": [
 *       { "id": "name", "accessorKey": "name", "header": "Name" },
 *       { "id": "email", "accessorKey": "email", "header": "Email", "format": "text" },
 *       { "id": "status", "accessorKey": "status", "header": "Status", "renderer": "badge" }
 *     ],
 *     "enableSorting": true,
 *     "enableFiltering": true,
 *     "enableRowSelection": true
 *   },
 *   "events": {
 *     "onRowSelectionChange": "handleRowSelection",
 *     "onRowClick": "handleRowClick"
 *   }
 * }
 * ```
 */
export function DataTableAdvancedWidget({
  properties,
  events,
  fireEvent,
  setExposedVariable,
  setExposedVariables,
  className,
}: DataTableAdvancedWidgetProps) {
  // Convert serializable columns to ColumnDef
  const columns = useMemo(
    () => convertColumns(properties.columns),
    [properties.columns]
  );

  // Convert row actions
  const rowActions = useMemo(() => {
    if (!properties.rowActions) return undefined;

    return properties.rowActions.map((action) => {
      // In a real implementation, you'd map icon strings to actual icon components
      // This is a simplified example
      return {
        id: action.id,
        label: action.label,
        variant: action.variant || 'default',
        // icon would be mapped here
      };
    });
  }, [properties.rowActions]);

  // Parse getRowId function if provided
  const getRowId = useMemo(() => {
    if (properties.getRowId) {
      const parsed = parseFunction(properties.getRowId);
      if (parsed) return parsed;
    }
    // Default: use id field or index
    return (row: any, index: number) => {
      const id = row?.id;
      return id ? String(id) : String(index);
    };
  }, [properties.getRowId]);

  // Event handlers
  const handleRowSelectionChange = useCallback(
    (selection: Record<string, boolean>) => {
      if (setExposedVariable) {
        setExposedVariable('selectedRows', selection);
        setExposedVariable('selectedRowIds', Object.keys(selection).filter((id) => selection[id]));
      }
      if (setExposedVariables) {
        setExposedVariables({
          selectedRows: selection,
          selectedRowIds: Object.keys(selection).filter((id) => selection[id]),
          selectedRowCount: Object.keys(selection).filter((id) => selection[id]).length,
        });
      }
      if (events?.onRowSelectionChange && fireEvent) {
        fireEvent(events.onRowSelectionChange, { selection });
      }
    },
    [events, fireEvent, setExposedVariable, setExposedVariables]
  );

  const handleFiltersChange = useCallback(
    (filters: any[]) => {
      if (setExposedVariable) {
        setExposedVariable('filters', filters);
      }
      if (events?.onFiltersChange && fireEvent) {
        fireEvent(events.onFiltersChange, { filters });
      }
    },
    [events, fireEvent, setExposedVariable]
  );

  const handleGlobalFilterChange = useCallback(
    (filter: string) => {
      if (setExposedVariable) {
        setExposedVariable('globalFilter', filter);
      }
      if (events?.onGlobalFilterChange && fireEvent) {
        fireEvent(events.onGlobalFilterChange, { filter });
      }
    },
    [events, fireEvent, setExposedVariable]
  );

  const handleColumnSizingChange = useCallback(
    (sizing: Record<string, number>) => {
      if (setExposedVariable) {
        setExposedVariable('columnSizing', sizing);
      }
      if (events?.onColumnSizingChange && fireEvent) {
        fireEvent(events.onColumnSizingChange, { sizing });
      }
    },
    [events, fireEvent, setExposedVariable]
  );

  const handleColumnOrderChange = useCallback(
    (order: string[]) => {
      if (setExposedVariable) {
        setExposedVariable('columnOrder', order);
      }
      if (events?.onColumnOrderChange && fireEvent) {
        fireEvent(events.onColumnOrderChange, { order });
      }
    },
    [events, fireEvent, setExposedVariable]
  );

  const handleRowReorder = useCallback(
    (newData: any[]) => {
      if (setExposedVariable) {
        setExposedVariable('data', newData);
      }
      if (events?.onRowReorder && fireEvent) {
        fireEvent(events.onRowReorder, { data: newData });
      }
    },
    [events, fireEvent, setExposedVariable]
  );

  const handleRowClick = useCallback(
    (row: any, index: number) => {
      if (setExposedVariable) {
        setExposedVariable('clickedRow', row);
        setExposedVariable('clickedRowIndex', index);
      }
      if (events?.onRowClick && fireEvent) {
        fireEvent(events.onRowClick, { row, index });
      }
    },
    [events, fireEvent, setExposedVariable]
  );

  const handleRowAction = useCallback(
    (actionId: string, row: any, index: number) => {
      if (setExposedVariable) {
        setExposedVariable('lastAction', { actionId, row, index });
      }
      if (events?.onRowAction && fireEvent) {
        fireEvent(events.onRowAction, { actionId, row, index });
      }
    },
    [events, fireEvent, setExposedVariable]
  );

  const handleCellEdit = useCallback(
    (rowId: string, columnId: string, value: any) => {
      if (setExposedVariable) {
        setExposedVariable('lastEdit', { rowId, columnId, value });
      }
      if (events?.onCellEdit && fireEvent) {
        fireEvent(events.onCellEdit, { rowId, columnId, value });
      }
    },
    [events, fireEvent, setExposedVariable]
  );

  const handleExport = useCallback(
    (format: string, data: any[]) => {
      if (setExposedVariable) {
        setExposedVariable('exportedData', data);
        setExposedVariable('exportFormat', format);
      }
      if (events?.onExport && fireEvent) {
        fireEvent(events.onExport, { format, data });
      }
    },
    [events, fireEvent, setExposedVariable]
  );

  const handleImport = useCallback(
    (data: any[]) => {
      if (setExposedVariable) {
        setExposedVariable('importedData', data);
      }
      if (events?.onImport && fireEvent) {
        fireEvent(events.onImport, { data });
      }
    },
    [events, fireEvent, setExposedVariable]
  );

  // Expose initial variables
  React.useEffect(() => {
    if (setExposedVariables) {
      setExposedVariables({
        data: properties.data || [],
        columns: properties.columns || [],
        selectedRows: {},
        selectedRowIds: [],
        selectedRowCount: 0,
        filters: [],
        globalFilter: '',
        columnSizing: properties.initialColumnSizing || {},
        columnOrder: properties.initialColumnOrder || properties.columns?.map((c) => c.id || c.accessorKey || '') || [],
      });
    }
  }, [properties.data, properties.columns, setExposedVariables]);

  return (
    <div className={className} style={{ width: '100%', height: '100%' }}>
      <DataTableAdvanced
        data={properties.data || []}
        columns={columns}
        enableSorting={properties.enableSorting ?? true}
        enableFiltering={properties.enableFiltering ?? true}
        enableRowSelection={properties.enableRowSelection ?? false}
        enablePagination={properties.enablePagination ?? false}
        enableColumnResizing={properties.enableColumnResizing ?? false}
        enableColumnReordering={properties.enableColumnReordering ?? false}
        enableRowReorder={properties.enableRowReorder ?? false}
        enableRowActions={properties.enableRowActions ?? false}
        enableExport={properties.enableExport ?? false}
        enableImport={properties.enableImport ?? false}
        enableConditionalFormatting={properties.enableConditionalFormatting ?? false}
        enableCellRenderers={properties.enableCellRenderers ?? false}
        enableFormatting={properties.enableFormatting ?? false}
        pageSize={properties.pageSize}
        initialPage={properties.initialPage}
        initialSorting={properties.initialSorting}
        initialFilters={properties.initialFilters}
        initialColumnSizing={properties.initialColumnSizing}
        initialColumnOrder={properties.initialColumnOrder}
        emptyMessage={properties.emptyMessage}
        showFilterBar={properties.showFilterBar ?? true}
        filterableColumns={properties.filterableColumns}
        rowActions={rowActions}
        getRowId={getRowId}
        onRowSelectionChange={handleRowSelectionChange}
        onFiltersChange={handleFiltersChange}
        onGlobalFilterChange={handleGlobalFilterChange}
        onColumnSizingChange={handleColumnSizingChange}
        onColumnOrderChange={handleColumnOrderChange}
        onRowReorder={handleRowReorder}
        onRowClick={handleRowClick}
        onRowAction={handleRowAction}
        onCellEdit={handleCellEdit}
        onExport={handleExport}
        onImport={handleImport}
      />
    </div>
  );
}

