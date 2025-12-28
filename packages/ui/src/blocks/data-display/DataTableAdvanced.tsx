import * as React from 'react';
import { DataTableAdvanced, DataTableAdvancedProps } from '@/components/ui/data-table-advanced';
import { Button } from '@/components/ui/button';
import { Plus, Minus, Columns, Rows } from 'lucide-react';
import { cn } from '@/lib/utils';

export type DataTablePreset = 'default' | 'editable' | 'exportable' | 'analytics' | 'full-featured';

export interface DataTableAdvancedBlockProps<TData = unknown, TValue = unknown>
  extends Omit<DataTableAdvancedProps<TData, TValue>, 'enableColumnResizing' | 'enableColumnReordering' | 'enableRowActions' | 'enableExport'> {
  preset?: DataTablePreset;
  className?: string;
  // Border styling
  showOuterBorder?: boolean;
  showTableBorder?: boolean;
  showCellBorders?: boolean;
  // Excel-like features
  enableRowNumbers?: boolean;
  onSelectAll?: () => void;
  // Add/Remove row/column
  enableAddRemoveRows?: boolean;
  enableAddRemoveColumns?: boolean;
  onAddRow?: () => TData;
  onRemoveRow?: (rowIndex: number) => void;
  onAddColumn?: () => { id: string; accessorKey: string; header: string };
  onRemoveColumn?: (columnId: string) => void;
}

const presetConfigs: Record<DataTablePreset, Partial<DataTableAdvancedProps<unknown, unknown>>> = {
  default: {
    enableSorting: true,
    enableFiltering: true,
    enablePagination: true,
  },
  editable: {
    enableSorting: true,
    enableFiltering: true,
    enablePagination: true,
    enableInlineEdit: true,
    enableRowActions: true,
    enableValidation: true,
  },
  exportable: {
    enableSorting: true,
    enableFiltering: true,
    enablePagination: true,
    enableExport: true,
    enableRowSelection: true,
  },
  analytics: {
    enableSorting: true,
    enableFiltering: true,
    enablePagination: true,
    enableAggregation: true,
    enableRowGrouping: true,
    enableConditionalFormatting: true,
    enableCellRenderers: true,
  },
  'full-featured': {
    enableSorting: true,
    enableFiltering: true,
    enablePagination: true,
    enableColumnResizing: true,
    enableColumnReordering: true,
    enableRowReorder: true,
    enableRowSelection: true,
    enableInlineEdit: true,
    enableRowActions: true,
    enableExport: true,
    enableImport: true,
    enableConditionalFormatting: true,
    enableCellRenderers: true,
    enableFormatting: true,
    enableKeyboardNavigation: true,
  },
};

export function DataTableAdvancedBlock<TData = unknown, TValue = unknown>({
  preset = 'default',
  className,
  showOuterBorder = true,
  showTableBorder = false,
  showCellBorders = true,
  enableRowNumbers = false,
  onSelectAll,
  enableAddRemoveRows = false,
  enableAddRemoveColumns = false,
  onAddRow,
  onRemoveRow,
  onAddColumn,
  onRemoveColumn,
  data: initialData,
  columns: initialColumns,
  ...props
}: DataTableAdvancedBlockProps<TData, TValue>) {
  const [data, setData] = React.useState<TData[]>(initialData || []);
  const [columns, setColumns] = React.useState(
    initialColumns || []
  );

  // Track if we've made local edits to prevent syncing from overwriting them
  const hasLocalEditsRef = React.useRef(false);

  // Sync with external data changes - only when initialData actually changes
  // Use a ref to store the last synced data reference
  const lastSyncedDataRef = React.useRef(initialData);
  React.useEffect(() => {
    // Only sync if:
    // 1. initialData is provided
    // 2. It's a different reference than what we last synced
    // 3. We haven't made local edits (or the parent explicitly updated the data)
    if (initialData && initialData !== lastSyncedDataRef.current) {
      // Check if content actually changed by comparing JSON (for deep equality)
      const currentDataKey = JSON.stringify(initialData);
      const lastDataKey = JSON.stringify(lastSyncedDataRef.current);

      // Only sync if content changed AND we haven't made local edits
      // This allows parent to override local edits if they explicitly update initialData
      if (currentDataKey !== lastDataKey) {
        // If we have local edits, only sync if the parent data is significantly different
        // (e.g., different length or structure)
        if (!hasLocalEditsRef.current ||
            initialData.length !== data.length ||
            JSON.stringify(initialData) !== JSON.stringify(data)) {
          setData(initialData);
          lastSyncedDataRef.current = initialData;
          hasLocalEditsRef.current = false;
        }
      }
    }
  }, [initialData, data]);

  React.useEffect(() => {
    if (initialColumns) {
      setColumns(initialColumns);
    }
  }, [initialColumns]);

  const presetConfig = presetConfigs[preset] as Partial<DataTableAdvancedProps<TData, TValue>>;

  const handleAddRow = React.useCallback(() => {
    if (onAddRow) {
      const newRow = onAddRow();
      setData((prev) => [...prev, newRow]);
    } else {
      // Default: create empty row based on first row structure
      if (data.length > 0) {
        const firstRow = data[0] as Record<string, unknown>;
        const newRow = Object.keys(firstRow).reduce((acc, key) => {
          acc[key] = '';
          return acc;
        }, {} as Record<string, unknown>) as TData;
        setData((prev) => [...prev, newRow]);
      }
    }
  }, [onAddRow, data]);

  const handleRemoveRow = React.useCallback(
    (rowIndex: number) => {
      if (onRemoveRow) {
        onRemoveRow(rowIndex);
      }
      setData((prev) => prev.filter((_, index) => index !== rowIndex));
    },
    [onRemoveRow]
  );

  const handleAddColumn = React.useCallback(() => {
    if (onAddColumn) {
      const newColumn = onAddColumn();
      setColumns((prev) => [...prev, newColumn as any]);
    } else {
      // Default: create a new column
      const columnId = `column_${Date.now()}`;
      const newColumn = {
        id: columnId,
        accessorKey: columnId,
        header: `Column ${columns.length + 1}`,
      };
      setColumns((prev) => [...prev, newColumn as any]);
    }
  }, [onAddColumn, columns.length]);

  const handleRemoveColumn = React.useCallback(
    (columnId: string) => {
      if (onRemoveColumn) {
        onRemoveColumn(columnId);
      }
      setColumns((prev) => prev.filter((col) => {
        const colId = (col as any).id || (col as any).accessorKey;
        return colId !== columnId;
      }));
    },
    [onRemoveColumn]
  );

  const handleCellEdit = React.useCallback(
    (rowIndex: number, columnId: string, value: unknown) => {
      hasLocalEditsRef.current = true;
      setData((prev) => {
        const newData = [...prev];
        // rowIndex is now from the original data array (fixed in data-table.tsx)
        if (rowIndex >= 0 && rowIndex < newData.length) {
          const row = { ...newData[rowIndex] } as Record<string, unknown>;
          row[columnId] = value;
          newData[rowIndex] = row as TData;
        }
        return newData;
      });
      // Call the original onCellEdit if provided
      props.onCellEdit?.(rowIndex, columnId, value);
    },
    [props]
  );

  // Border styling classes - applied to outer container
  const containerClasses = React.useMemo(() => {
    const classes: string[] = ['w-full'];

    if (showOuterBorder) {
      classes.push('border border-border rounded-lg overflow-hidden');
    }

    // Add padding inside border if outer border is enabled
    if (showOuterBorder) {
      classes.push('p-4');
    }

    return classes.join(' ');
  }, [showOuterBorder]);

  // Cell border classes - applied to table wrapper inside DataTableAdvanced
  const tableWrapperClasses = React.useMemo(() => {
    if (!showCellBorders) return '';

    return '[&_table]:border-collapse [&_th]:border-r [&_th]:border-border [&_th:last-child]:border-r-0 [&_td]:border-r [&_td]:border-border [&_td:last-child]:border-r-0 [&_tr]:border-b [&_tr]:border-border [&_tr:last-child]:border-b-0';
  }, [showCellBorders]);

  return (
    <div className={cn(containerClasses, className)}>
      <div className={cn('space-y-4', tableWrapperClasses)}>
        {/* Add/Remove Controls */}
        {(enableAddRemoveRows || enableAddRemoveColumns) && (
          <div className="flex items-center gap-2 p-2 bg-muted/30 rounded-md border border-border">
            {enableAddRemoveRows && (
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleAddRow}
                  className="h-8"
                >
                  <Plus className="h-4 w-4 mr-1" />
                  Add Row
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (data.length > 0) {
                      handleRemoveRow(data.length - 1);
                    }
                  }}
                  disabled={data.length === 0}
                  className="h-8"
                >
                  <Minus className="h-4 w-4 mr-1" />
                  Remove Row
                </Button>
              </div>
            )}
            {enableAddRemoveColumns && (
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleAddColumn}
                  className="h-8"
                >
                  <Columns className="h-4 w-4 mr-1" />
                  Add Column
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (columns.length > 0) {
                      const lastCol = columns[columns.length - 1];
                      const colId = (lastCol as any).id || (lastCol as any).accessorKey;
                      if (colId) {
                        handleRemoveColumn(colId);
                      }
                    }
                  }}
                  disabled={columns.length === 0}
                  className="h-8"
                >
                  <Minus className="h-4 w-4 mr-1" />
                  Remove Column
                </Button>
              </div>
            )}
          </div>
        )}

        {/* DataTableAdvanced - includes toolbar, filter bar, table, and pagination */}
        <DataTableAdvanced
          {...presetConfig}
          data={data}
          columns={columns}
          enableRowNumbers={enableRowNumbers}
          onSelectAll={onSelectAll}
          showTableBorder={showTableBorder}
          onCellEdit={handleCellEdit}
          onRowReorder={(newData) => {
            setData(newData);
            props.onRowReorder?.(newData);
          }}
          {...props}
        />
      </div>
    </div>
  );
}

