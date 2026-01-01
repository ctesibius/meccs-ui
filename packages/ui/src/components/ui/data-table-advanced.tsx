import * as React from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type RowSelectionState,
  type ColumnSizingState,
  type VisibilityState,
} from '@tanstack/react-table';
import { Download, MoreHorizontal, Upload, GripVertical } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { DataTable, DataTableProps, FilterConfig, ColumnPin } from './data-table';
import { exportToCSV, importFromCSV } from './data-table-utils';
import { formatValue, type FormatterType } from './data-table-formatters';
import { getRenderer, type RendererType, type RendererProps } from './data-table-renderers';

// Extended column definition with advanced features
export interface AdvancedColumnDef<TData, TValue> extends ColumnDef<TData, TValue> {
  minWidth?: number;
  maxWidth?: number;
  format?: 'currency' | 'percentage' | 'date' | 'number' | 'text' | ((value: unknown) => string);
  formatOptions?: Record<string, unknown>;
  renderer?: RendererType | ((props: RendererProps<TData, TValue>) => React.ReactNode);
  validation?: {
    required?: boolean;
    min?: number;
    max?: number;
    pattern?: RegExp;
    validator?: (value: unknown, row: TData) => string | null;
  };
}

// Helper function to safely get column ID from ColumnDef
function getColumnId<TData, TValue>(col: ColumnDef<TData, TValue> | AdvancedColumnDef<TData, TValue>): string {
  if (col.id) return col.id;
  // Type assertion needed because accessorKey exists at runtime but TypeScript doesn't always recognize it
  const colWithAccessor = col as ColumnDef<TData, TValue> & { accessorKey?: string };
  if (typeof colWithAccessor.accessorKey === 'string') {
    return colWithAccessor.accessorKey;
  }
  return '';
}

// Helper function to check if column matches an ID
function columnMatchesId<TData, TValue>(col: ColumnDef<TData, TValue> | AdvancedColumnDef<TData, TValue>, id: string): boolean {
  if (col.id === id) return true;
  const colWithAccessor = col as ColumnDef<TData, TValue> & { accessorKey?: string };
  return typeof colWithAccessor.accessorKey === 'string' && colWithAccessor.accessorKey === id;
}

// Conditional formatting rule
export type ConditionalFormatRule<TData> = {
  columnId: string;
  condition: (value: unknown, row: TData) => boolean;
  style: React.CSSProperties;
};

// Row action definition
export type RowAction<TData> = {
  id: string;
  label: string;
  icon?: React.ReactNode;
  onClick: (row: TData, index: number) => void;
  variant?: 'default' | 'destructive' | 'outline' | 'ghost';
};

export interface DataTableAdvancedProps<TData, TValue> extends Omit<DataTableProps<TData, TValue>, 'columns'> {
  columns: AdvancedColumnDef<TData, TValue>[];

  // Phase 1: Essential MVP Features
  enableColumnResizing?: boolean;
  onColumnSizingChange?: (sizing: ColumnSizingState) => void;
  initialColumnSizing?: ColumnSizingState;

  enableColumnReordering?: boolean;
  onColumnOrderChange?: (order: string[]) => void;
  initialColumnOrder?: string[];

  enableRowReorder?: boolean;
  onRowReorder?: (newData: TData[]) => void;
  getRowId?: (row: TData, index: number) => string;

  enableRowActions?: boolean;
  rowActions?: RowAction<TData>[] | ((row: TData, index: number) => React.ReactNode);
  onRowAction?: (action: string, row: TData, index: number) => void;
  bulkActions?: React.ReactNode;

  enableExport?: boolean;
  exportFileName?: string;
  onExport?: (data: TData[], format: 'csv' | 'excel') => void;

  enableConditionalFormatting?: boolean;
  conditionalFormatting?: ConditionalFormatRule<TData>[];

  enableCellRenderers?: boolean;

  // Phase 2: Core Features
  enableRowExpansion?: boolean;
  renderExpandedRow?: (row: TData, index: number) => React.ReactNode;
  getSubRows?: (row: TData) => TData[] | undefined;

  enableRowGrouping?: boolean;
  groupBy?: string[];
  onGroupByChange?: (columns: string[]) => void;

  enableAggregation?: boolean;
  aggregations?: Record<string, 'sum' | 'avg' | 'count' | 'min' | 'max' | ((values: unknown[]) => unknown)>;

  enableVirtualization?: boolean;
  virtualizationThreshold?: number;

  serverSide?: boolean;
  onServerSideChange?: (params: {
    page: number;
    pageSize: number;
    sorting: SortingState;
    filters: FilterConfig<TData>[];
  }) => Promise<{ data: TData[]; total: number }>;

  enableValidation?: boolean;
  validationRules?: Record<string, {
    required?: boolean;
    min?: number;
    max?: number;
    pattern?: RegExp;
    validator?: (value: unknown, row: TData) => string | null;
  }>;

  // Phase 3: Advanced Features
  enableFormatting?: boolean;

  enableUndoRedo?: boolean;
  maxHistorySize?: number;

  enableImport?: boolean;
  onImport?: (data: TData[]) => void;

  // Phase 4: Polish & Integration
  enableKeyboardNavigation?: boolean;
  enableFind?: boolean;
  enableTooltips?: boolean;
  enableModalIntegration?: boolean;
  onRowClick?: (row: TData, index: number) => void;
  workflowActions?: Record<string, (row: TData) => void>;

  // Excel-like features
  enableRowNumbers?: boolean;
  onSelectAll?: () => void;
  showTableBorder?: boolean;
}

export function DataTableAdvanced<TData, TValue>({
  columns: advancedColumns,
  // Phase 1 features
  enableColumnResizing = false,
  onColumnSizingChange,
  initialColumnSizing,
  enableColumnReordering = false,
  onColumnOrderChange,
  initialColumnOrder,
  enableRowReorder = false,
  onRowReorder,
  getRowId,
  enableRowActions = false,
  rowActions,
  onRowAction,
  bulkActions,
  enableExport = false,
  exportFileName = 'export',
  onExport,
  enableConditionalFormatting = false,
  conditionalFormatting,
  enableCellRenderers = false,
  // Phase 2 features
  enableRowExpansion = false,
  renderExpandedRow,
  getSubRows,
  enableRowGrouping = false,
  groupBy,
  onGroupByChange,
  enableAggregation = false,
  aggregations,
  enableVirtualization = false,
  virtualizationThreshold = 1000,
  serverSide = false,
  onServerSideChange,
  enableValidation = false,
  validationRules,
  // Phase 3 features
  enableFormatting = false,
  enableUndoRedo = false,
  maxHistorySize = 50,
  enableImport = false,
  onImport,
  // Phase 4 features
  enableKeyboardNavigation = false,
  enableFind = false,
  enableTooltips = false,
  enableModalIntegration = false,
  onRowClick,
  workflowActions,
  enableRowNumbers = false,
  onSelectAll,
  showTableBorder = false,
  // Pass through all other props to base DataTable
  ...baseProps
}: DataTableAdvancedProps<TData, TValue>) {
  const [columnSizing, setColumnSizing] = React.useState<ColumnSizingState>(initialColumnSizing || {});
  const [columnOrder, setColumnOrder] = React.useState<string[]>(
    initialColumnOrder || (advancedColumns || []).map((col) => {
      if (!col) return '';
      const colId = getColumnId(col);
      return colId || '';
    }).filter(Boolean)
  );
  const [selectedRows, setSelectedRows] = React.useState<RowSelectionState>({});
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Process columns to apply formatting, renderers, and conditional formatting
  const processedColumns = React.useMemo<ColumnDef<TData, TValue>[]>(() => {
    return (advancedColumns || []).filter(Boolean).map((col) => {
      const columnId = getColumnId(col);

      // Create enhanced cell renderer
      const originalCell = col.cell;
      const enhancedCell = (info: any) => {
        const { row, getValue } = info;
        const value = getValue();
        const rowData = row.original;

        // Apply formatting if enabled
        let formattedValue: unknown = value;
        if (enableFormatting && col.format) {
          formattedValue = formatValue(value, col.format as FormatterType, col.formatOptions);
        }

        // Apply conditional formatting
        let cellStyle: React.CSSProperties = {};
        if (enableConditionalFormatting && conditionalFormatting) {
          conditionalFormatting.forEach((rule) => {
            if (rule.columnId === columnId && rule.condition(value, rowData)) {
              cellStyle = { ...cellStyle, ...rule.style };
            }
          });
        }

        // Apply renderer if enabled
        if (enableCellRenderers && col.renderer) {
          const rendered = getRenderer(
            col.renderer,
            { value: formattedValue as TValue, row: rowData, column: col }
          );
          return <div style={cellStyle}>{rendered}</div>;
        }

        // Use original cell renderer or default
        const cellContent = originalCell
          ? flexRender(originalCell, info)
          : String(formattedValue ?? '');

        return <div style={cellStyle}>{cellContent}</div>;
      };

      // Apply column sizing constraints
      const size = col.minWidth || col.maxWidth
        ? {
            minSize: col.minWidth,
            maxSize: col.maxWidth,
            size: col.minWidth || 150,
          }
        : undefined;

      return {
        ...col,
        cell: enhancedCell,
        size: size?.size,
        minSize: size?.minSize,
        maxSize: size?.maxSize,
      } as ColumnDef<TData, TValue>;
    });
  }, [
    advancedColumns,
    enableFormatting,
    enableConditionalFormatting,
    conditionalFormatting,
    enableCellRenderers,
  ]);

  // Add row actions column if enabled
  const columnsWithActions = React.useMemo<ColumnDef<TData, TValue>[]>(() => {
    if (!enableRowActions) return processedColumns;

    const actionsColumn: ColumnDef<TData, TValue> = {
      id: 'actions',
      header: 'Actions',
      cell: ({ row, row: { index } }) => {
        if (typeof rowActions === 'function') {
          return rowActions(row.original, index);
        }

        if (Array.isArray(rowActions)) {
          return (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {rowActions.map((action) => (
                  <DropdownMenuItem
                    key={action.id}
                    onClick={() => {
                      action.onClick(row.original, index);
                      onRowAction?.(action.id, row.original, index);
                    }}
                  >
                    {action.icon && <span className="mr-2">{action.icon}</span>}
                    {action.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          );
        }

        return null;
      },
      enableSorting: false,
      enableHiding: false,
    };

    return [...processedColumns, actionsColumn];
  }, [processedColumns, enableRowActions, rowActions, onRowAction]);

  // Handle export
  const handleExport = React.useCallback(() => {
    const dataToExport = baseProps.data;
    const columnsToExport = columnsWithActions.filter((col) => col.id !== 'actions');

    if (onExport) {
      onExport(dataToExport, 'csv');
    } else {
      exportToCSV(dataToExport, columnsToExport, { filename: exportFileName });
    }
  }, [baseProps.data, columnsWithActions, exportFileName, onExport]);

  // Handle import
  const handleImport = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onImport) return;

    importFromCSV<TData>(file)
      .then((data) => {
        onImport(data);
      })
      .catch((error) => {
        console.error('Import failed:', error);
      });

    // Reset input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [onImport]);

  // Handle column sizing change
  React.useEffect(() => {
    if (onColumnSizingChange) {
      onColumnSizingChange(columnSizing);
    }
  }, [columnSizing, onColumnSizingChange]);

  // Note: Column order changes are now handled directly in the onColumnReorder callback
  // to avoid unnecessary re-renders and state sync issues

  // Reorder columns based on columnOrder
  const orderedColumns = React.useMemo(() => {
    if (!enableColumnReordering || columnOrder.length === 0) {
      return columnsWithActions;
    }

    const ordered: ColumnDef<TData, TValue>[] = [];
    const remaining = [...columnsWithActions];

    columnOrder.forEach((columnId) => {
      const index = remaining.findIndex(
        (col) => col && columnMatchesId(col, columnId)
      );
      if (index !== -1) {
        ordered.push(remaining.splice(index, 1)[0]);
      }
    });

    return [...ordered, ...remaining];
  }, [columnsWithActions, columnOrder, enableColumnReordering]);

  // Build base props with enhanced columns
  const enhancedBaseProps: DataTableProps<TData, TValue> = {
    ...baseProps,
    columns: orderedColumns,
  };

  // Add column resizing to table config if enabled
  // Note: This requires @tanstack/react-table's column sizing feature
  // The base DataTable will need to be enhanced to support this

  return (
    <div className="space-y-4">
      {/* Toolbar with Export/Import */}
      {(enableExport || enableImport) && (
        <div className="flex items-center justify-end gap-2">
          {enableImport && onImport && (
            <>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                onChange={handleImport}
                className="hidden"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="mr-2 h-4 w-4" />
                Import CSV
              </Button>
            </>
          )}
          {enableExport && (
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download className="mr-2 h-4 w-4" />
              Export CSV
            </Button>
          )}
        </div>
      )}

      {/* Bulk Actions Bar */}
      {enableRowActions && bulkActions && Object.keys(selectedRows).length > 0 && (
        <div className="flex items-center justify-between rounded-lg border bg-muted/50 p-3">
          <span className="text-sm text-muted-foreground">
            {Object.keys(selectedRows).length} row(s) selected
          </span>
          {bulkActions}
        </div>
      )}

      {/* Base DataTable */}
      <DataTable
        {...enhancedBaseProps}
        enableColumnReorder={enableColumnReordering}
        columnOrder={columnOrder}
        onColumnReorder={(newOrder) => {
          setColumnOrder(newOrder);
          onColumnOrderChange?.(newOrder);
        }}
        enableRowReorder={enableRowReorder}
        onRowReorder={onRowReorder}
        getRowId={getRowId}
        enableRowNumbers={enableRowNumbers}
        onSelectAll={onSelectAll}
        showTableBorder={showTableBorder}
        onRowSelectionChange={(selection) => {
          setSelectedRows(selection);
          baseProps.onRowSelectionChange?.(selection);
        }}
      />
    </div>
  );
}
