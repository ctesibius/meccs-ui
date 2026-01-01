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
  type ColumnFiltersState,
  type VisibilityState,
  type RowSelectionState,
  type Table as TanStackTable,
} from '@tanstack/react-table';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
  horizontalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ArrowUpDown, ArrowUp, ArrowDown, Filter, X, Plus, Pin, PinOff, Edit2, Check, X as XIcon, GripVertical, ChevronDown } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Table,
  TableRoot,
  TableHeader,
  TableBody,
  TableFooter,
  TableHead,
  TableRow,
  TableCell,
} from '@/components/ui/table';

export type FilterConfig<TData> = {
  id: string;
  columnId: string;
  operator: 'equals' | 'contains' | 'startsWith' | 'endsWith' | 'greaterThan' | 'lessThan' | 'in';
  value: string | string[] | number;
};

export type ColumnPin = 'left' | 'right' | false;

// Helper function to safely get column ID from ColumnDef
function getColumnId<TData, TValue>(col: ColumnDef<TData, TValue>): string {
  if (col.id) return col.id;
  // Type assertion needed because accessorKey exists at runtime but TypeScript doesn't always recognize it
  const colWithAccessor = col as ColumnDef<TData, TValue> & { accessorKey?: string };
  if (typeof colWithAccessor.accessorKey === 'string') {
    return colWithAccessor.accessorKey;
  }
  return '';
}

// Helper function to check if column matches an ID
function columnMatchesId<TData, TValue>(col: ColumnDef<TData, TValue>, id: string): boolean {
  if (col.id === id) return true;
  const colWithAccessor = col as ColumnDef<TData, TValue> & { accessorKey?: string };
  return typeof colWithAccessor.accessorKey === 'string' && colWithAccessor.accessorKey === id;
}

// Helper function to safely get accessor key from column
function getAccessorKey<TData, TValue>(col: ColumnDef<TData, TValue>): string | undefined {
  const colWithAccessor = col as ColumnDef<TData, TValue> & { accessorKey?: string };
  return typeof colWithAccessor.accessorKey === 'string' ? colWithAccessor.accessorKey : undefined;
}

// Helper function to safely get accessor function from column
function getAccessorFn<TData, TValue>(col: ColumnDef<TData, TValue>): ((row: TData, index: number) => unknown) | undefined {
  const colWithAccessor = col as ColumnDef<TData, TValue> & { accessorFn?: (row: TData, index: number) => unknown };
  return colWithAccessor.accessorFn;
}

export interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  enableSorting?: boolean;
  enableFiltering?: boolean;
  enableRowSelection?: boolean;
  enablePagination?: boolean;
  enableColumnVisibility?: boolean;
  enableInlineEdit?: boolean;
  enableColumnPinning?: boolean;
  enableColumnFreezing?: boolean;
  freezeLeftAt?: string | number; // Column ID or index to freeze left at
  freezeRightAt?: string | number; // Column ID or index to freeze right at
  initialSorting?: SortingState;
  initialFilters?: FilterConfig<TData>[];
  globalFilter?: string;
  onGlobalFilterChange?: (value: string) => void;
  onRowSelectionChange?: (selection: RowSelectionState) => void;
  onFiltersChange?: (filters: FilterConfig<TData>[]) => void;
  onCellEdit?: (rowIndex: number, columnId: string, value: unknown) => void;
  onColumnPinChange?: (columnId: string, pin: ColumnPin) => void;
  onFreezeChange?: (freezeLeftAt?: string | number, freezeRightAt?: string | number) => void;
  enableColumnReorder?: boolean;
  columnOrder?: string[];
  onColumnReorder?: (columnIds: string[]) => void;
  enableRowReorder?: boolean;
  onRowReorder?: (newData: TData[]) => void;
  getRowId?: (row: TData, index: number) => string;
  enableRowNumbers?: boolean;
  onSelectAll?: () => void;
  showTableBorder?: boolean;
  className?: string;
  emptyMessage?: string;
  showFilterBar?: boolean;
  filterableColumns?: string[];
}

// Sortable header component - renders a draggable header
// Only the drag handle icon is draggable
function SortableHeader({
  id,
  children,
  className,
  style,
  dragHandleProps,
  ...props
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  dragHandleProps?: React.MutableRefObject<{ attributes: any; listeners: any } | null>;
  [key: string]: unknown;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  React.useEffect(() => {
    if (dragHandleProps) {
      dragHandleProps.current = { attributes, listeners };
    }
  }, [id, attributes, listeners, dragHandleProps]);

  const style_combined = {
    ...style,
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <TableHead
      ref={setNodeRef}
      style={style_combined}
      className={cn(className, isDragging && 'opacity-50')}
      {...props}
    >
      {children}
    </TableHead>
  );
}

// Sortable row component - renders a draggable row
// Only the drag handle icon is draggable
function SortableRow<TData>({
  id,
  children,
  className,
  style,
  dragHandleProps,
  ...props
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  dragHandleProps?: React.MutableRefObject<{ attributes: any; listeners: any } | null>;
  [key: string]: unknown;
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

  React.useEffect(() => {
    if (dragHandleProps) {
      dragHandleProps.current = { attributes, listeners };
    }
  }, [id, attributes, listeners, dragHandleProps]);

  const style_combined = {
    ...style,
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <TableRow
      ref={setNodeRef}
      style={style_combined}
      className={cn(className, isDragging && 'opacity-50')}
      {...props}
    >
      {children}
    </TableRow>
  );
}

export function DataTable<TData, TValue>({
  columns,
  data,
  enableSorting = true,
  enableFiltering = true,
  enableRowSelection = false,
  enablePagination = false,
  enableColumnVisibility = false,
  enableInlineEdit = false,
  enableColumnPinning = false,
  enableColumnFreezing = false,
  freezeLeftAt: controlledFreezeLeftAt,
  freezeRightAt: controlledFreezeRightAt,
  initialSorting = [],
  initialFilters = [],
  globalFilter: controlledGlobalFilter,
  onGlobalFilterChange,
  onRowSelectionChange,
  onFiltersChange,
  onCellEdit,
  onColumnPinChange,
  onFreezeChange,
  enableColumnReorder = false,
  columnOrder: controlledColumnOrder,
  onColumnReorder,
  enableRowReorder = false,
  onRowReorder,
  getRowId = (row: TData, index: number) => {
    const id = (row as { id?: string | number })?.id;
    return id ? String(id) : String(index);
  },
  enableRowNumbers = false,
  onSelectAll,
  showTableBorder = false,
  className,
  emptyMessage = 'No results found.',
  showFilterBar = true,
  filterableColumns,
}: DataTableProps<TData, TValue>) {
  const [sorting, setSorting] = React.useState<SortingState>(initialSorting);
  const [columnVisibility, setColumnVisibility] = React.useState<VisibilityState>({});
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({});
  const [globalFilter, setGlobalFilter] = React.useState(controlledGlobalFilter || '');
  const [activeFilters, setActiveFilters] = React.useState<FilterConfig<TData>[]>(initialFilters);
  const [isFilterPopoverOpen, setIsFilterPopoverOpen] = React.useState(false);
  const [openColumnFilterId, setOpenColumnFilterId] = React.useState<string | null>(null);
  const [editingCell, setEditingCell] = React.useState<{ rowId: string; columnId: string } | null>(null);
  const [editValue, setEditValue] = React.useState<string>('');
  const [columnPinning, setColumnPinning] = React.useState<Record<string, ColumnPin>>({});
  const [freezeLeftAt, setFreezeLeftAt] = React.useState<string | number | undefined>(controlledFreezeLeftAt);
  const [freezeRightAt, setFreezeRightAt] = React.useState<string | number | undefined>(controlledFreezeRightAt);

  // Column and row reorder state
  const getColumnIds = React.useCallback(() => {
    return (columns || []).filter(Boolean).map((col) => {
      const colId = getColumnId(col);
      return colId || '';
    }).filter(Boolean);
  }, [columns]);

  const [columnOrder, setColumnOrder] = React.useState<string[]>(
    controlledColumnOrder || getColumnIds()
  );
  const [rowData, setRowData] = React.useState<TData[]>(data);
  const isReorderingColumnRef = React.useRef(false);

  // Initialize column order from columns if not controlled and columns change
  React.useEffect(() => {
    if (!controlledColumnOrder && enableColumnReorder) {
      const currentIds = getColumnIds();
      const orderIds = columnOrder.filter(id => currentIds.includes(id));
      const newIds = currentIds.filter(id => !orderIds.includes(id));
      // Preserve existing order, add new columns at the end
      if (newIds.length > 0 || orderIds.length !== currentIds.length) {
        setColumnOrder([...orderIds, ...newIds]);
      }
    }
  }, [columns, controlledColumnOrder, enableColumnReorder, getColumnIds]);

  // Initialize drag handle refs for all columns when columns change (similar to rows)
  React.useEffect(() => {
    if (enableColumnReorder) {
      const currentIds = getColumnIds();
      // Initialize drag handle refs for all current columns
      currentIds.forEach((colId) => {
        if (colId && !columnDragHandleRefs.current.has(colId)) {
          const ref = { current: null as { attributes: any; listeners: any } | null };
          columnDragHandleRefs.current.set(colId, ref);
        }
      });
    }
  }, [columns, enableColumnReorder, getColumnIds]);

  // DnD sensors - only create when reordering is enabled
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Sync controlled column order - only update if it's actually different and meaningful
  const prevControlledOrderRef = React.useRef<string[] | undefined>(controlledColumnOrder);
  React.useEffect(() => {
    if (!isReorderingColumnRef.current && controlledColumnOrder && controlledColumnOrder.length > 0) {
      const prevOrder = prevControlledOrderRef.current;
      if (prevOrder !== controlledColumnOrder) {
        const currentStr = JSON.stringify(columnOrder);
        const controlledStr = JSON.stringify(controlledColumnOrder);
        if (currentStr !== controlledStr) {
          setColumnOrder(controlledColumnOrder);
        }
        prevControlledOrderRef.current = controlledColumnOrder;
      }
    }
  }, [controlledColumnOrder]);

  // Sync data changes - only update if data reference changes and we're not in the middle of a reorder
  const isReorderingRef = React.useRef(false);

  // Refs for drag handle props (column and row)
  const columnDragHandleRefs = React.useRef<Map<string, React.MutableRefObject<{ attributes: any; listeners: any } | null>>>(new Map());
  const rowDragHandleRefs = React.useRef<Map<string, React.MutableRefObject<{ attributes: any; listeners: any } | null>>>(new Map());

  // Clean up drag handle refs for removed columns
  React.useEffect(() => {
    if (enableColumnReorder) {
      const currentColumnIds = new Set(
        columns.map((col) => {
          const colId = getColumnId(col);
          return colId || '';
        }).filter(Boolean)
      );

      // Remove refs for columns that no longer exist
      columnDragHandleRefs.current.forEach((_, columnId) => {
        if (!currentColumnIds.has(columnId)) {
          columnDragHandleRefs.current.delete(columnId);
        }
      });
    }
  }, [columns, enableColumnReorder]);

  // Clean up drag handle refs for removed rows
  React.useEffect(() => {
    if (enableRowReorder) {
      const currentRowIds = new Set(
        data.map((row, idx) => getRowId(row, idx))
      );

      // Remove refs for rows that no longer exist
      rowDragHandleRefs.current.forEach((_, rowId) => {
        if (!currentRowIds.has(rowId)) {
          rowDragHandleRefs.current.delete(rowId);
        }
      });
    }
  }, [data, enableRowReorder, getRowId]);

  // Clean up columnPinning state for removed columns
  React.useEffect(() => {
    if (enableColumnPinning) {
      const currentColumnIds = new Set(
        columns.map((col) => {
          const colId = getColumnId(col);
          return colId || '';
        }).filter(Boolean)
      );

      // Remove pinning state for columns that no longer exist
      setColumnPinning((prev) => {
        const newPinning: Record<string, ColumnPin> = {};
        Object.keys(prev).forEach((columnId) => {
          if (currentColumnIds.has(columnId)) {
            newPinning[columnId] = prev[columnId];
          }
        });
        return newPinning;
      });
    }
  }, [columns, enableColumnPinning]);

  // Clean up freeze state for removed columns
  React.useEffect(() => {
    if (enableColumnFreezing) {
      const currentColumnIds = new Set(
        columns.map((col) => {
          const colId = getColumnId(col);
          return colId || '';
        }).filter(Boolean)
      );

      // Check if frozen columns still exist
      if (freezeLeftAt !== undefined) {
        const freezeLeftId = typeof freezeLeftAt === 'string' ? freezeLeftAt : (() => {
          const col = columns[freezeLeftAt];
          return col ? getColumnId(col) : undefined;
        })();
        if (freezeLeftId && !currentColumnIds.has(freezeLeftId)) {
          setFreezeLeftAt(undefined);
          onFreezeChange?.(undefined, freezeRightAt);
        }
      }

      if (freezeRightAt !== undefined) {
        const freezeRightId = typeof freezeRightAt === 'string' ? freezeRightAt : (() => {
          const col = columns[freezeRightAt];
          return col ? getColumnId(col) : undefined;
        })();
        if (freezeRightId && !currentColumnIds.has(freezeRightId)) {
          setFreezeRightAt(undefined);
          onFreezeChange?.(freezeLeftAt, undefined);
        }
      }
    }
  }, [columns, enableColumnFreezing, freezeLeftAt, freezeRightAt, onFreezeChange]);

  const getColumnDragHandleRef = React.useCallback((columnId: string) => {
    if (!columnId) {
      const ref = { current: null as { attributes: any; listeners: any } | null };
      return ref;
    }
    if (!columnDragHandleRefs.current.has(columnId)) {
      const ref = { current: null as { attributes: any; listeners: any } | null };
      columnDragHandleRefs.current.set(columnId, ref);
    }
    return columnDragHandleRefs.current.get(columnId)!;
  }, []);

  const getRowDragHandleRef = React.useCallback((rowId: string) => {
    if (!rowId) {
      const ref = { current: null as { attributes: any; listeners: any } | null };
      return ref;
    }
    if (!rowDragHandleRefs.current.has(rowId)) {
      const ref = { current: null as { attributes: any; listeners: any } | null };
      rowDragHandleRefs.current.set(rowId, ref);
    }
    return rowDragHandleRefs.current.get(rowId)!;
  }, []);

  React.useEffect(() => {
    if (!isReorderingRef.current && data !== rowData) {
      // Only reset if the data length or content actually changed
      const dataChanged = data.length !== rowData.length ||
        data.some((item, idx) => {
          const rowId = getRowId(item, idx);
          const existingRow = rowData.find((r, i) => getRowId(r, i) === rowId);
          return !existingRow || JSON.stringify(item) !== JSON.stringify(existingRow);
        });

      if (dataChanged) {
        setRowData(data);
        // Initialize drag handle refs for new rows immediately
        if (enableRowReorder) {
          data.forEach((row, idx) => {
            const rowId = getRowId(row, idx);
            if (rowId && !rowDragHandleRefs.current.has(rowId)) {
              const ref = { current: null as { attributes: any; listeners: any } | null };
              rowDragHandleRefs.current.set(rowId, ref);
            }
          });
        }
      }
    }
  }, [data, rowData, getRowId, enableRowReorder]);

  // Sync controlled global filter
  React.useEffect(() => {
    if (controlledGlobalFilter !== undefined) {
      setGlobalFilter(controlledGlobalFilter);
    }
  }, [controlledGlobalFilter]);

  // Sync controlled freeze points
  React.useEffect(() => {
    if (controlledFreezeLeftAt !== undefined) {
      setFreezeLeftAt(controlledFreezeLeftAt);
    }
  }, [controlledFreezeLeftAt]);

  React.useEffect(() => {
    if (controlledFreezeRightAt !== undefined) {
      setFreezeRightAt(controlledFreezeRightAt);
    }
  }, [controlledFreezeRightAt]);

  // Sync controlled row selection
  React.useEffect(() => {
    if (onRowSelectionChange) {
      onRowSelectionChange(rowSelection);
    }
  }, [rowSelection, onRowSelectionChange]);

  // Filter data based on active filters and global search
  const filteredData = React.useMemo(() => {
    // Use rowData if row reordering is enabled, otherwise use original data
    let result = (enableRowReorder ? rowData : data) || [];

    // Filter out any null/undefined rows first
    result = result.filter((row): row is TData => row != null && typeof row === 'object');

    // Apply global filter first
    if (enableFiltering && globalFilter) {
      const searchLower = globalFilter.toLowerCase();
      result = result.filter((row) => {
        if (!row || typeof row !== 'object') return false;
        return Object.values(row as Record<string, unknown>).some((value) => {
          return String(value || '').toLowerCase().includes(searchLower);
        });
      });
    }

    // Apply column-specific filters
    if (enableFiltering && activeFilters.length > 0) {
      result = result.filter((row) => {
        if (!row || typeof row !== 'object') return false;
        return activeFilters.every((filter) => {
          // Get column accessor key
          const column = (columns || []).find((col) => col && columnMatchesId(col, filter.columnId));
          if (!column) return true;

          // Get cell value using accessor
          let cellValue: unknown;
          try {
            const accessorKey = getAccessorKey(column);
            if (accessorKey) {
              cellValue = (row as Record<string, unknown>)?.[accessorKey];
            } else {
              const accessorFn = getAccessorFn(column);
              if (accessorFn) {
                cellValue = accessorFn(row, 0);
              } else {
                return true;
              }
            }
          } catch (e) {
            // Skip if accessor fails
            return false;
          }

          if (cellValue === null || cellValue === undefined) return false;

          const cellStr = String(cellValue).toLowerCase();
          const filterVal = Array.isArray(filter.value)
            ? filter.value.map((v) => String(v).toLowerCase())
            : String(filter.value).toLowerCase();

          switch (filter.operator) {
            case 'equals':
              return cellStr === filterVal;
            case 'contains':
              return cellStr.includes(filterVal);
            case 'startsWith':
              return cellStr.startsWith(filterVal);
            case 'endsWith':
              return cellStr.endsWith(filterVal);
            case 'in':
              return Array.isArray(filter.value) && filter.value.some((v) =>
                cellStr === String(v).toLowerCase()
              );
            case 'greaterThan':
              return Number(cellValue) > Number(filter.value);
            case 'lessThan':
              return Number(cellValue) < Number(filter.value);
            default:
              return true;
          }
        });
      });
    }

    return result;
  }, [data, rowData, enableRowReorder, activeFilters, globalFilter, enableFiltering, columns]);

  // Sync filters back to parent
  React.useEffect(() => {
    if (onFiltersChange) {
      onFiltersChange(activeFilters);
    }
  }, [activeFilters, onFiltersChange]);

  // Reorder columns based on pinning and/or reorder
  const orderedColumns = React.useMemo(() => {
    // Filter out any null/undefined columns
    const validColumns = (columns || []).filter(Boolean);
    let result = [...validColumns];

    // Apply column reorder if enabled
    if (enableColumnReorder && columnOrder.length > 0) {
      const ordered: ColumnDef<TData, TValue>[] = [];
      const remaining = [...columns];

      columnOrder.forEach((columnId) => {
        const index = remaining.findIndex(
          (col) => col && columnMatchesId(col, columnId)
        );
        if (index !== -1) {
          const col = remaining.splice(index, 1)[0];
          if (col) ordered.push(col);
        }
      });

      result = [...ordered, ...remaining];
    }

    // Apply column pinning if enabled
    if (enableColumnPinning) {
    const leftPinned: ColumnDef<TData, TValue>[] = [];
    const unpinned: ColumnDef<TData, TValue>[] = [];
    const rightPinned: ColumnDef<TData, TValue>[] = [];

      result.forEach((col) => {
        if (!col) return;
      const columnId = getColumnId(col);
      const pin = columnPinning[columnId] || false;

      if (pin === 'left') {
        leftPinned.push(col);
      } else if (pin === 'right') {
        rightPinned.push(col);
      } else {
        unpinned.push(col);
      }
    });

      result = [...leftPinned, ...unpinned, ...rightPinned];
    }

    return result;
  }, [columns, columnPinning, enableColumnPinning, enableColumnReorder, columnOrder]);

  const table = useReactTable({
    data: filteredData,
    columns: orderedColumns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
    getPaginationRowModel: enablePagination ? getPaginationRowModel() : undefined,
    onSortingChange: setSorting,
    onColumnVisibilityChange: setColumnVisibility,
    onRowSelectionChange: setRowSelection,
    enableSorting,
    enableRowSelection,
    state: {
      sorting,
      columnVisibility,
      rowSelection,
    },
  });

  // Handle cell editing
  const handleCellClick = React.useCallback((rowId: string, columnId: string, currentValue: unknown) => {
    if (!enableInlineEdit) return;
    setEditingCell({ rowId, columnId });
    setEditValue(String(currentValue ?? ''));
  }, [enableInlineEdit]);

  const handleCellSave = React.useCallback(() => {
    if (!editingCell || !onCellEdit) return;

    // Find row index in the original data array (not filtered/paginated)
    // Use rowData which is the original data, not table.getRowModel().rows
    const rowIndex = rowData.findIndex((row, idx) => getRowId(row, idx) === editingCell.rowId);
    if (rowIndex !== -1) {
      onCellEdit(rowIndex, editingCell.columnId, editValue);
    }
    setEditingCell(null);
    setEditValue('');
  }, [editingCell, editValue, onCellEdit, rowData, getRowId]);

  const handleCellCancel = React.useCallback(() => {
    setEditingCell(null);
    setEditValue('');
  }, []);

  // Handle drag end for columns and rows
  const handleDragEnd = React.useCallback((event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    // Column reorder
    if (enableColumnReorder && active.id.toString().startsWith('column-') && over.id.toString().startsWith('column-')) {
      isReorderingColumnRef.current = true;

      const activeColumnId = active.id.toString().replace('column-', '');
      const overColumnId = over.id.toString().replace('column-', '');

      const oldIndex = columnOrder.indexOf(activeColumnId);
      const newIndex = columnOrder.indexOf(overColumnId);

      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        const newOrder = arrayMove(columnOrder, oldIndex, newIndex);
        setColumnOrder(newOrder);
        onColumnReorder?.(newOrder);

        // Reset flag after state update
        setTimeout(() => {
          isReorderingColumnRef.current = false;
        }, 100);
      } else {
        isReorderingColumnRef.current = false;
      }
      return;
    }

    // Row reorder
    if (enableRowReorder && active.id.toString().startsWith('row-') && over.id.toString().startsWith('row-')) {
      isReorderingRef.current = true;

      const activeRowId = active.id.toString().replace('row-', '');
      const overRowId = over.id.toString().replace('row-', '');

      const oldIndex = rowData.findIndex((row, idx) => getRowId(row, idx) === activeRowId);
      const newIndex = rowData.findIndex((row, idx) => getRowId(row, idx) === overRowId);

      if (oldIndex !== -1 && newIndex !== -1 && oldIndex !== newIndex) {
        const newData = arrayMove(rowData, oldIndex, newIndex);
        setRowData(newData);
        onRowReorder?.(newData);

        // Reset flag after a short delay to allow state to update
        setTimeout(() => {
          isReorderingRef.current = false;
        }, 100);
      } else {
        isReorderingRef.current = false;
      }
    }
  }, [enableColumnReorder, enableRowReorder, columnOrder, rowData, onColumnReorder, onRowReorder, getRowId]);

  // Handle column pinning
  const handlePinColumn = React.useCallback((columnId: string, pin: ColumnPin) => {
    setColumnPinning((prev) => {
      const newPinning = { ...prev };
      if (pin === false) {
        delete newPinning[columnId];
      } else {
        newPinning[columnId] = pin;
      }
      onColumnPinChange?.(columnId, pin);
      return newPinning;
    });
  }, [onColumnPinChange]);

  // Helper to get column index by ID in original columns array
  const getOriginalColumnIndex = React.useCallback((columnId: string | number): number | undefined => {
    if (typeof columnId === 'number') return columnId;
    const index = columns.findIndex((col) => {
      const id = getColumnId(col);
      return id === columnId;
    });
    return index >= 0 ? index : undefined;
  }, [columns]);

  // Handle column freezing
  const handleFreezeColumn = React.useCallback((columnId: string, side: 'left' | 'right' | 'none') => {
    if (side === 'none') {
      if (freezeLeftAt === columnId || freezeLeftAt === getOriginalColumnIndex(columnId)) {
        setFreezeLeftAt(undefined);
        onFreezeChange?.(undefined, freezeRightAt);
      }
      if (freezeRightAt === columnId || freezeRightAt === getOriginalColumnIndex(columnId)) {
        setFreezeRightAt(undefined);
        onFreezeChange?.(freezeLeftAt, undefined);
      }
    } else if (side === 'left') {
      setFreezeLeftAt(columnId);
      onFreezeChange?.(columnId, freezeRightAt);
    } else {
      setFreezeRightAt(columnId);
      onFreezeChange?.(freezeLeftAt, columnId);
    }
  }, [freezeLeftAt, freezeRightAt, onFreezeChange, getOriginalColumnIndex]);

  // Helper to get column index in ordered columns array
  const getOrderedColumnIndex = React.useCallback((columnId: string | number): number | undefined => {
    if (typeof columnId === 'number') {
      // If it's a number, find the column at that index in original array, then find it in ordered
      const originalCol = columns[columnId];
      if (!originalCol) return undefined;
      const id = originalCol.id || (typeof originalCol.accessorKey === 'string' ? originalCol.accessorKey : '');
      if (!id) return undefined;
      const index = orderedColumns.findIndex((col) => {
        const colId = getColumnId(col);
        return colId === id;
      });
      return index >= 0 ? index : undefined;
    }
    const index = orderedColumns.findIndex((col) => {
      const id = getColumnId(col);
      return id === columnId;
    });
    return index >= 0 ? index : undefined;
  }, [columns, orderedColumns]);

  // Helper to check if column is frozen (based on column ID, not index)
  const isColumnFrozen = React.useCallback((columnId: string, orderedIndex: number): { frozen: boolean; side: 'left' | 'right' | null; left?: number } => {
    if (!enableColumnFreezing) return { frozen: false, side: null };

    // Get freeze points - prefer columnId over index
    const leftFreezeColumnId = freezeLeftAt !== undefined
      ? (typeof freezeLeftAt === 'string' ? freezeLeftAt : (() => {
          const col = columns[freezeLeftAt];
          return col ? getColumnId(col) : undefined;
        })())
      : undefined;

    const rightFreezeColumnId = freezeRightAt !== undefined
      ? (typeof freezeRightAt === 'string' ? freezeRightAt : (() => {
          const col = columns[freezeRightAt];
          return col ? getColumnId(col) : undefined;
        })())
      : undefined;

    // Get the original index of this column for position calculation
    const originalIndex = getOriginalColumnIndex(columnId);
    const leftFreezeOriginalIndex = leftFreezeColumnId ? getOriginalColumnIndex(leftFreezeColumnId) : undefined;
    const rightFreezeOriginalIndex = rightFreezeColumnId ? getOriginalColumnIndex(rightFreezeColumnId) : undefined;

    // Check if this column should be frozen left (everything up to and including freeze point)
    if (leftFreezeColumnId && originalIndex !== undefined && leftFreezeOriginalIndex !== undefined) {
      // Check if this column is the freeze point or comes before it
      if (columnId === leftFreezeColumnId || originalIndex <= leftFreezeOriginalIndex) {
      // Calculate left position based on cumulative widths of previous frozen columns in ordered array
      let cumulativeLeft = 0;
      const estimatedWidth = 150; // Default column width estimate

      // Find all columns that are frozen left and come before this one in ordered array
      for (let i = 0; i < orderedIndex; i++) {
        const prevCol = orderedColumns[i];
        const prevColId = prevCol.id || (typeof prevCol.accessorKey === 'string' ? prevCol.accessorKey : '');
        const prevOriginalIndex = getOriginalColumnIndex(prevColId);
        if (prevOriginalIndex !== undefined && leftFreezeOriginalIndex !== undefined && prevOriginalIndex <= leftFreezeOriginalIndex) {
          cumulativeLeft += estimatedWidth;
        }
      }

      return { frozen: true, side: 'left', left: cumulativeLeft };
      }
    }

    // Check if this column should be frozen right (everything from freeze point onwards)
    if (rightFreezeColumnId && originalIndex !== undefined && rightFreezeOriginalIndex !== undefined) {
      if (columnId === rightFreezeColumnId || originalIndex >= rightFreezeOriginalIndex) {
      return { frozen: true, side: 'right' };
      }
    }

    return { frozen: false, side: null };
  }, [enableColumnFreezing, freezeLeftAt, freezeRightAt, getOriginalColumnIndex, orderedColumns, columns]);

  // Get available columns for filtering
  const availableColumns = React.useMemo(() => {
    const colsToUse = enableColumnPinning ? orderedColumns : columns;
    return colsToUse.filter((column) => {
      const columnId = getColumnId(column);
      if (!columnId) return false;
      if (filterableColumns && !filterableColumns.includes(columnId)) {
        return false;
      }
      return columnId !== 'select' && columnId !== 'actions';
    });
  }, [columns, orderedColumns, enableColumnPinning, filterableColumns]);

  // Get unique values for a column (for select filters) - use original data
  const getColumnUniqueValues = React.useCallback(
    (columnId: string): string[] => {
      if (!columnId) return [];
      const validColumns = (columns || []).filter(Boolean);
      const column = validColumns.find((col) => {
        if (!col) return false;
        return columnMatchesId(col, columnId);
      });
      if (!column) return [];

      const values = new Set<string>();
      (data || []).forEach((row) => {
        if (!row || typeof row !== 'object') return;
        let value: unknown;
        try {
          const accessorKey = getAccessorKey(column);
          if (accessorKey) {
            value = (row as Record<string, unknown>)?.[accessorKey];
          } else {
            const accessorFn = getAccessorFn(column);
            if (accessorFn) {
              value = accessorFn(row, 0);
            }
          }
        } catch (e) {
          // Skip if accessor function fails
          return;
        }

        if (value !== null && value !== undefined) {
          const stringValue = String(value);
          if (stringValue) values.add(stringValue);
        }
      });
      return Array.from(values).sort();
    },
    [data, columns]
  );

  const addFilter = React.useCallback(
    (columnId: string, operator: FilterConfig<TData>['operator'], value: string | string[] | number, keepPopoverOpen?: boolean) => {
      const newFilter: FilterConfig<TData> = {
        id: `${columnId}-${Date.now()}`,
        columnId,
        operator,
        value,
      };
      setActiveFilters((prev) => [...prev, newFilter]);
      setIsFilterPopoverOpen(false);
      // Only close column filter popover if keepPopoverOpen is not true
      if (!keepPopoverOpen) {
        setOpenColumnFilterId(null);
      }
    },
    []
  );

  const removeFilter = React.useCallback((filterId: string) => {
    setActiveFilters((prev) => prev.filter((f) => f.id !== filterId));
  }, []);

  const clearAllFilters = React.useCallback(() => {
    setActiveFilters([]);
    setGlobalFilter('');
    if (onGlobalFilterChange) {
      onGlobalFilterChange('');
    }
  }, [onGlobalFilterChange]);

  return (
    <div className={cn('space-y-4', className)}>
      {/* Filter Bar */}
      {showFilterBar && enableFiltering && (
        <div className="flex flex-col gap-4">
          {/* Global Search */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Input
                placeholder="Search all columns..."
                value={globalFilter}
                onChange={(e) => {
                  const value = e.target.value;
                  setGlobalFilter(value);
                  if (onGlobalFilterChange) {
                    onGlobalFilterChange(value);
                  }
                }}
                className="pr-8"
              />
              {globalFilter && (
                <button
                  onClick={() => {
                    setGlobalFilter('');
                    if (onGlobalFilterChange) {
                      onGlobalFilterChange('');
                    }
                  }}
                  className="absolute right-2 top-1/2 -translate-y-1/2"
                >
                  <X className="h-4 w-4 text-muted-foreground" />
                </button>
              )}
            </div>

            {/* Add Filter Button */}
            {availableColumns.length > 0 && (
              <Popover open={isFilterPopoverOpen} onOpenChange={setIsFilterPopoverOpen}>
                <PopoverTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Plus className="mr-2 h-4 w-4" />
                    Add Filter
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80" align="start">
                  <FilterPopoverContent
                    columns={availableColumns}
                    onAddFilter={addFilter}
                    getColumnUniqueValues={getColumnUniqueValues}
                  />
                </PopoverContent>
              </Popover>
            )}

            {/* Clear All Filters */}
            {(activeFilters.length > 0 || globalFilter) && (
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                Clear All
              </Button>
            )}
          </div>

          {/* Active Filters */}
          {activeFilters.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {activeFilters.map((filter) => {
                const column = columns.find((col) => col && columnMatchesId(col, filter.columnId));
                const columnId = column ? getColumnId(column) : filter.columnId;

                return (
                  <Badge key={filter.id} variant="secondary" className="gap-1 px-2 py-1">
                    <span className="font-medium">{columnId}:</span>
                    <span className="capitalize">{filter.operator}</span>
                    <span className="mx-1">•</span>
                    <span>
                      {Array.isArray(filter.value) ? filter.value.join(', ') : String(filter.value)}
                    </span>
                    <button
                      onClick={() => removeFilter(filter.id)}
                      className="ml-1 rounded-full hover:bg-muted"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                );
              })}
            </div>
          )}

          {/* Results Count */}
          <div className="text-sm text-muted-foreground">
            Showing {table.getRowModel().rows.length} of {data.length} row(s)
            {activeFilters.length > 0 && ` (${activeFilters.length} filter${activeFilters.length > 1 ? 's' : ''} active)`}
          </div>
        </div>
      )}

      {/* Table */}
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        {showTableBorder ? (
          <div className="border border-border rounded-lg">
      <TableRoot>
        <Table>
          <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => {
                const columnIds = headerGroup.headers
                  .map((h) => {
                    const colId = h.column.id || (typeof h.column.columnDef.accessorKey === 'string' ? h.column.columnDef.accessorKey : '');
                    return colId ? `column-${colId}` : '';
                  })
                  .filter(Boolean) as string[];

                return (
                  <SortableContext
                    key={`${headerGroup.id}-${columnIds.join('-')}`}
                    items={enableColumnReorder ? columnIds : []}
                    strategy={horizontalListSortingStrategy}
                  >
                    <TableRow key={headerGroup.id} className="group">
                      {/* Row Number Column - Corner Cell */}
                      {enableRowNumbers && (
                        <TableHead
                          className="w-12 min-w-[3rem] max-w-[3rem] bg-muted/30 backdrop-blur-sm border-r border-border sticky left-0 top-0 z-30 text-center"
                          style={{
                            boxShadow: '2px 0 2px -1px rgba(0, 0, 0, 0.1)',
                          }}
                        >
                          <button
                            onClick={onSelectAll}
                            className="w-full h-full flex items-center justify-center hover:bg-muted/50 transition-colors cursor-pointer"
                            aria-label="Select all"
                            title="Select all cells"
                          >
                            <ChevronDown className="h-3 w-3 text-muted-foreground rotate-[-45deg]" />
                          </button>
                        </TableHead>
                      )}
                {headerGroup.headers.map((header, headerIndex) => {
                  const canSort = enableSorting && header.column.getCanSort();
                  const canFilter = enableFiltering && header.column.getCanFilter();
                  const isSorted = header.column.getIsSorted();
                  const columnId = header.column.id || getColumnId(header.column.columnDef);
                        // Skip if columnId is empty (shouldn't happen after filtering, but safety check)
                        if (!columnId) {
                          return null;
                        }
                  const currentPin = enableColumnPinning ? (columnPinning[columnId] || false) : false;
                  const freezeInfo = isColumnFrozen(columnId, headerIndex);
                  const isFrozenLeft = freezeInfo.frozen && freezeInfo.side === 'left';
                  const isFrozenRight = freezeInfo.frozen && freezeInfo.side === 'right';
                        const sortableId = `column-${columnId}`;
                        // Always initialize ref for valid columns - useSortable will handle registration
                        const HeaderComponent = enableColumnReorder ? SortableHeader : TableHead;
                        const columnDragHandleRef = enableColumnReorder ? getColumnDragHandleRef(columnId) : null;

                  return (
                          <HeaderComponent
                            key={`${header.id}-${sortableId}`}
                            id={enableColumnReorder ? sortableId : undefined}
                            dragHandleProps={columnDragHandleRef || undefined}
                      className={cn(
                        canSort && 'cursor-pointer select-none hover:bg-muted/50',
                        'transition-colors',
                              enableColumnPinning && currentPin === 'left' && 'sticky left-0 z-10 bg-background/80 backdrop-blur-sm',
                              enableColumnPinning && currentPin === 'right' && 'sticky right-0 z-10 bg-background/80 backdrop-blur-sm',
                              enableColumnFreezing && isFrozenLeft && 'sticky z-10 bg-background/80 backdrop-blur-sm',
                              enableColumnFreezing && isFrozenRight && 'sticky right-0 z-10 bg-background/80 backdrop-blur-sm'
                      )}
                      style={
                        enableColumnPinning && currentPin === 'left'
                          ? { boxShadow: '2px 0 4px -2px rgba(0, 0, 0, 0.1)' }
                          : enableColumnPinning && currentPin === 'right'
                            ? { boxShadow: '-2px 0 4px -2px rgba(0, 0, 0, 0.1)' }
                            : enableColumnFreezing && isFrozenLeft
                              ? {
                                  left: freezeInfo.left ?? 0,
                                  boxShadow: '2px 0 4px -2px rgba(0, 0, 0, 0.1)'
                                }
                              : enableColumnFreezing && isFrozenRight
                                ? { boxShadow: '-2px 0 4px -2px rgba(0, 0, 0, 0.1)' }
                                : undefined
                      }
                      onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                      onKeyDown={(e) => {
                        if (canSort && e.key === 'Enter') {
                          header.column.getToggleSortingHandler()?.(e);
                        }
                      }}
                      tabIndex={canSort ? 0 : -1}
                      aria-sort={
                        isSorted === 'asc'
                          ? 'ascending'
                          : isSorted === 'desc'
                            ? 'descending'
                            : 'none'
                      }
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                                {enableColumnReorder && (
                                  <span
                                    className="inline-flex items-center rounded p-1 text-muted-foreground cursor-grab active:cursor-grabbing hover:bg-muted/50 opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity"
                                    {...(columnDragHandleRef?.current?.attributes || {})}
                                    {...(columnDragHandleRef?.current?.listeners || {})}
                                  >
                                    <GripVertical className="h-4 w-4" />
                                  </span>
                                )}
                          {flexRender(header.column.columnDef.header, header.getContext())}
                          {canFilter && (
                            <Popover
                              open={openColumnFilterId === header.id}
                              onOpenChange={(open) => setOpenColumnFilterId(open ? header.id : null)}
                            >
                              <PopoverTrigger asChild>
                                <button
                                  className="rounded p-1 hover:bg-muted"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  <Filter className="h-3 w-3" />
                                </button>
                              </PopoverTrigger>
                              <PopoverContent className="w-64" align="start">
                                <ColumnFilterContent
                                  column={header.column}
                                  onAddFilter={addFilter}
                                  getColumnUniqueValues={getColumnUniqueValues}
                                />
                              </PopoverContent>
                            </Popover>
                          )}
                          {(enableColumnPinning || enableColumnFreezing) && columnId && (
                            <Popover>
                              <PopoverTrigger asChild>
                                <button
                                  className="rounded p-1 hover:bg-muted"
                                  onClick={(e) => e.stopPropagation()}
                                >
                                  {currentPin === 'left' ? (
                                    <Pin className="h-3 w-3 rotate-[-45deg] text-primary" />
                                  ) : currentPin === 'right' ? (
                                    <Pin className="h-3 w-3 rotate-[45deg] text-primary" />
                                  ) : freezeInfo.frozen ? (
                                    <GripVertical className="h-3 w-3 text-primary" />
                                  ) : (
                                    <PinOff className="h-3 w-3" />
                                  )}
                                </button>
                              </PopoverTrigger>
                              <PopoverContent className="w-56" align="start">
                                <div className="space-y-1">
                                  {enableColumnPinning && (
                                    <>
                                      <div className="px-2 py-1 text-xs font-semibold text-muted-foreground uppercase">Pin Column</div>
                                      <button
                                        className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-accent flex items-center gap-2"
                                        onClick={() => handlePinColumn(columnId, 'left')}
                                      >
                                        <Pin className="h-3 w-3 rotate-[-45deg]" />
                                        Pin Left
                                      </button>
                                      <button
                                        className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-accent flex items-center gap-2"
                                        onClick={() => handlePinColumn(columnId, 'right')}
                                      >
                                        <Pin className="h-3 w-3 rotate-[45deg]" />
                                        Pin Right
                                      </button>
                                      {currentPin && (
                                        <button
                                          className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-accent flex items-center gap-2"
                                          onClick={() => handlePinColumn(columnId, false)}
                                        >
                                          <PinOff className="h-3 w-3" />
                                          Unpin
                                        </button>
                                      )}
                                    </>
                                  )}
                                  {enableColumnFreezing && (
                                    <>
                                      {enableColumnPinning && <div className="border-t my-1" />}
                                      <div className="px-2 py-1 text-xs font-semibold text-muted-foreground uppercase">Freeze Column</div>
                                      <button
                                        className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-accent flex items-center gap-2"
                                        onClick={() => handleFreezeColumn(columnId, 'left')}
                                      >
                                        <GripVertical className="h-3 w-3" />
                                        Freeze Left (Excel-style)
                                      </button>
                                      <button
                                        className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-accent flex items-center gap-2"
                                        onClick={() => handleFreezeColumn(columnId, 'right')}
                                      >
                                        <GripVertical className="h-3 w-3" />
                                        Freeze Right (Excel-style)
                                      </button>
                                      {freezeInfo.frozen && (
                                        <button
                                          className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-accent flex items-center gap-2"
                                          onClick={() => handleFreezeColumn(columnId, 'none')}
                                        >
                                          <X className="h-3 w-3" />
                                          Unfreeze
                                        </button>
                                      )}
                                    </>
                                  )}
                                </div>
                              </PopoverContent>
                            </Popover>
                          )}
                        </div>
                        {canSort && (
                          <div className="flex flex-col">
                            {isSorted === 'asc' ? (
                              <ArrowUp className="h-3 w-3" />
                            ) : isSorted === 'desc' ? (
                              <ArrowDown className="h-3 w-3" />
                            ) : (
                              <ArrowUpDown className="h-3 w-3 opacity-50" />
                            )}
                          </div>
                        )}
                      </div>
                          </HeaderComponent>
                  );
                })}
              </TableRow>
                  </SortableContext>
                );
              })}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length > 0 ? (
              (() => {
                const rows = table.getRowModel().rows;
                const rowIds = enableRowReorder
                  ? rows.map((row, idx) => `row-${getRowId(row.original, idx)}`)
                  : [];

                return (
                  <SortableContext key={`rows-${rowIds.join('-')}`} items={rowIds} strategy={verticalListSortingStrategy}>
                    {rows.map((row, rowIndex) => {
                      const rowId = getRowId(row.original, rowIndex);
                      const sortableRowId = `row-${rowId}`;
                      const RowComponent = enableRowReorder ? SortableRow : TableRow;
                      const rowDragHandleRef = enableRowReorder ? getRowDragHandleRef(rowId) : null;

                      return (
                        <RowComponent
                  key={row.id}
                          id={enableRowReorder ? sortableRowId : undefined}
                          dragHandleProps={rowDragHandleRef || undefined}
                  data-state={row.getIsSelected() && 'selected'}
                          className={cn(
                            'group',
                            row.getIsSelected() && 'bg-muted/50'
                          )}
                        >
                          {/* Row Number Column */}
                          {enableRowNumbers && (
                            <TableCell
                              className="w-12 min-w-[3rem] max-w-[3rem] bg-muted/30 backdrop-blur-sm border-r border-border sticky left-0 z-20 text-center text-xs text-muted-foreground font-mono"
                              style={{
                                boxShadow: '2px 0 2px -1px rgba(0, 0, 0, 0.1)',
                              }}
                            >
                              <div className="flex items-center justify-center gap-1">
                                {enableRowReorder && (
                                  <span
                                    className="inline-flex items-center text-muted-foreground cursor-grab active:cursor-grabbing hover:bg-muted/50 rounded p-1 opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity"
                                    {...(rowDragHandleRef?.current?.attributes || {})}
                                    {...(rowDragHandleRef?.current?.listeners || {})}
                                  >
                                    <GripVertical className="h-3 w-3" />
                                  </span>
                                )}
                                <span>{rowIndex + 1}</span>
                              </div>
                            </TableCell>
                          )}
                  {row.getVisibleCells().map((cell, cellIndex) => {
                    const columnId = cell.column.id || getColumnId(cell.column.columnDef);
                    const currentPin = enableColumnPinning ? (columnPinning[columnId] || false) : false;
                    const freezeInfo = isColumnFrozen(columnId, cellIndex);
                    const isFrozenLeft = freezeInfo.frozen && freezeInfo.side === 'left';
                    const isFrozenRight = freezeInfo.frozen && freezeInfo.side === 'right';
                    const isEditing = editingCell?.rowId === row.id && editingCell?.columnId === columnId;

                    // Get cell value for editing
                    let cellValue: unknown;
                    const column = orderedColumns.find((col) => {
                      const colId = getColumnId(col);
                      return colId === columnId;
                    });

                    if (column) {
                      const accessorKey = getAccessorKey(column);
                      if (accessorKey) {
                        cellValue = (row.original as Record<string, unknown>)[accessorKey];
                      } else {
                        const accessorFn = getAccessorFn(column);
                        if (accessorFn) {
                          cellValue = accessorFn(row.original, 0);
                        }
                      }
                    }

                    return (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          enableColumnPinning && currentPin === 'left' && 'sticky left-0 z-10 bg-background/80 backdrop-blur-sm',
                          enableColumnPinning && currentPin === 'right' && 'sticky right-0 z-10 bg-background/80 backdrop-blur-sm',
                          enableColumnFreezing && isFrozenLeft && 'sticky z-10 bg-background/80 backdrop-blur-sm',
                          enableColumnFreezing && isFrozenRight && 'sticky right-0 z-10 bg-background/80 backdrop-blur-sm',
                          enableInlineEdit && !isEditing && 'cursor-pointer hover:bg-muted/30',
                          isEditing && 'p-0'
                        )}
                        style={
                          enableColumnPinning && currentPin === 'left'
                            ? { boxShadow: '2px 0 4px -2px rgba(0, 0, 0, 0.1)' }
                            : enableColumnPinning && currentPin === 'right'
                              ? { boxShadow: '-2px 0 4px -2px rgba(0, 0, 0, 0.1)' }
                              : enableColumnFreezing && isFrozenLeft
                                ? {
                                    left: freezeInfo.left ?? 0,
                                    boxShadow: '2px 0 4px -2px rgba(0, 0, 0, 0.1)'
                                  }
                                : enableColumnFreezing && isFrozenRight
                                  ? { boxShadow: '-2px 0 4px -2px rgba(0, 0, 0, 0.1)' }
                                  : undefined
                        }
                        onClick={() => !isEditing && handleCellClick(row.id, columnId, cellValue)}
                      >
                        {isEditing ? (
                          <div className="flex items-center gap-1 p-1">
                            <Input
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  handleCellSave();
                                } else if (e.key === 'Escape') {
                                  handleCellCancel();
                                }
                              }}
                              className="h-8"
                              autoFocus
                              onClick={(e) => e.stopPropagation()}
                            />
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCellSave();
                              }}
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCellCancel();
                              }}
                            >
                              <XIcon className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          flexRender(cell.column.columnDef.cell, cell.getContext())
                        )}
                      </TableCell>
                    );
                  })}
                        </RowComponent>
                      );
                    })}
                  </SortableContext>
                );
              })()
            ) : (
              <TableRow>
                {enableRowNumbers && (
                  <TableCell
                    className="w-12 min-w-[3rem] max-w-[3rem] bg-muted/30 backdrop-blur-sm border-r border-border sticky left-0 z-20"
                  />
                )}
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  {emptyMessage}
                </TableCell>
                </TableRow>
            )}
          </TableBody>
        </Table>
            </TableRoot>
          </div>
        ) : (
          <TableRoot>
            <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => {
                const columnIds = headerGroup.headers
                  .map((h) => {
                    const colId = h.column.id || (typeof h.column.columnDef.accessorKey === 'string' ? h.column.columnDef.accessorKey : '');
                    return colId ? `column-${colId}` : '';
                  })
                  .filter(Boolean) as string[];

                return (
                  <SortableContext
                    key={`${headerGroup.id}-${columnIds.join('-')}`}
                    items={enableColumnReorder ? columnIds : []}
                    strategy={horizontalListSortingStrategy}
                  >
                    <TableRow key={headerGroup.id} className="group">
                      {/* Row Number Column - Corner Cell */}
                      {enableRowNumbers && (
                        <TableHead
                          className="w-12 min-w-[3rem] max-w-[3rem] bg-muted/30 backdrop-blur-sm border-r border-border sticky left-0 top-0 z-30 text-center"
                          style={{
                            boxShadow: '2px 0 2px -1px rgba(0, 0, 0, 0.1)',
                          }}
                        >
                          <button
                            onClick={onSelectAll}
                            className="w-full h-full flex items-center justify-center hover:bg-muted/50 transition-colors cursor-pointer"
                            aria-label="Select all"
                            title="Select all cells"
                          >
                            <ChevronDown className="h-3 w-3 text-muted-foreground rotate-[-45deg]" />
                          </button>
                        </TableHead>
                      )}
                      {headerGroup.headers.map((header, headerIndex) => {
                        const canSort = enableSorting && header.column.getCanSort();
                        const canFilter = enableFiltering && header.column.getCanFilter();
                        const isSorted = header.column.getIsSorted();
                        const columnId = header.column.id || getColumnId(header.column.columnDef);
                        // Skip if columnId is empty (shouldn't happen after filtering, but safety check)
                        if (!columnId) {
                          return null;
                        }
                        const currentPin = enableColumnPinning ? (columnPinning[columnId] || false) : false;
                        const freezeInfo = isColumnFrozen(columnId, headerIndex);
                        const isFrozenLeft = freezeInfo.frozen && freezeInfo.side === 'left';
                        const isFrozenRight = freezeInfo.frozen && freezeInfo.side === 'right';
                        const sortableId = `column-${columnId}`;
                        // Always initialize ref for valid columns - useSortable will handle registration
                        const HeaderComponent = enableColumnReorder ? SortableHeader : TableHead;
                        const columnDragHandleRef = enableColumnReorder ? getColumnDragHandleRef(columnId) : null;

                        return (
                          <HeaderComponent
                            key={`${header.id}-${sortableId}`}
                            id={enableColumnReorder ? sortableId : undefined}
                            dragHandleProps={columnDragHandleRef || undefined}
                            className={cn(
                              canSort && 'cursor-pointer select-none hover:bg-muted/50',
                              'transition-colors',
                              enableColumnPinning && currentPin === 'left' && 'sticky left-0 z-10 bg-background/80 backdrop-blur-sm',
                              enableColumnPinning && currentPin === 'right' && 'sticky right-0 z-10 bg-background/80 backdrop-blur-sm',
                              enableColumnFreezing && isFrozenLeft && 'sticky z-10 bg-background/80 backdrop-blur-sm',
                              enableColumnFreezing && isFrozenRight && 'sticky right-0 z-10 bg-background/80 backdrop-blur-sm'
                            )}
                            style={
                              enableColumnPinning && currentPin === 'left'
                                ? { boxShadow: '2px 0 4px -2px rgba(0, 0, 0, 0.1)' }
                                : enableColumnPinning && currentPin === 'right'
                                  ? { boxShadow: '-2px 0 4px -2px rgba(0, 0, 0, 0.1)' }
                                  : enableColumnFreezing && isFrozenLeft
                                    ? {
                                        left: freezeInfo.left ?? 0,
                                        boxShadow: '2px 0 4px -2px rgba(0, 0, 0, 0.1)'
                                      }
                                    : enableColumnFreezing && isFrozenRight
                                      ? { boxShadow: '-2px 0 4px -2px rgba(0, 0, 0, 0.1)' }
                                      : undefined
                            }
                            onClick={canSort ? header.column.getToggleSortingHandler() : undefined}
                            onKeyDown={(e) => {
                              if (canSort && e.key === 'Enter') {
                                header.column.getToggleSortingHandler()?.(e);
                              }
                            }}
                            tabIndex={canSort ? 0 : -1}
                            aria-sort={
                              isSorted === 'asc'
                                ? 'ascending'
                                : isSorted === 'desc'
                                  ? 'descending'
                                  : 'none'
                            }
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                {enableColumnReorder && (
                                  <span
                                    className="inline-flex items-center rounded p-1 text-muted-foreground cursor-grab active:cursor-grabbing hover:bg-muted/50 opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity"
                                    {...(columnDragHandleRef?.current?.attributes || {})}
                                    {...(columnDragHandleRef?.current?.listeners || {})}
                                  >
                                    <GripVertical className="h-4 w-4" />
                                  </span>
                                )}
                                {flexRender(header.column.columnDef.header, header.getContext())}
                                {canFilter && (
                                  <Popover
                                    open={openColumnFilterId === header.id}
                                    onOpenChange={(open) => setOpenColumnFilterId(open ? header.id : null)}
                                  >
                                    <PopoverTrigger asChild>
                                      <button
                                        className="rounded p-1 hover:bg-muted"
                                        onClick={(e) => e.stopPropagation()}
                                      >
                                        <Filter className="h-3 w-3" />
                                      </button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-64" align="start">
                                      <ColumnFilterContent
                                        column={header.column}
                                        onAddFilter={addFilter}
                                        getColumnUniqueValues={getColumnUniqueValues}
                                      />
                                    </PopoverContent>
                                  </Popover>
                                )}
                                {(enableColumnPinning || enableColumnFreezing) && columnId && (
                                  <Popover>
                                    <PopoverTrigger asChild>
                                      <button
                                        className="rounded p-1 hover:bg-muted"
                                        onClick={(e) => e.stopPropagation()}
                                      >
                                        {currentPin === 'left' ? (
                                          <Pin className="h-3 w-3 rotate-[-45deg] text-primary" />
                                        ) : currentPin === 'right' ? (
                                          <Pin className="h-3 w-3 rotate-[45deg] text-primary" />
                                        ) : freezeInfo.frozen ? (
                                          <GripVertical className="h-3 w-3 text-primary" />
                                        ) : (
                                          <PinOff className="h-3 w-3" />
                                        )}
                                      </button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-56" align="start">
                                      <div className="space-y-1">
                                        {enableColumnPinning && (
                                          <>
                                            <div className="px-2 py-1 text-xs font-semibold text-muted-foreground uppercase">Pin Column</div>
                                            <button
                                              className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-accent flex items-center gap-2"
                                              onClick={() => handlePinColumn(columnId, 'left')}
                                            >
                                              <Pin className="h-3 w-3 rotate-[-45deg]" />
                                              Pin Left
                                            </button>
                                            <button
                                              className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-accent flex items-center gap-2"
                                              onClick={() => handlePinColumn(columnId, 'right')}
                                            >
                                              <Pin className="h-3 w-3 rotate-[45deg]" />
                                              Pin Right
                                            </button>
                                            {currentPin && (
                                              <button
                                                className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-accent flex items-center gap-2"
                                                onClick={() => handlePinColumn(columnId, false)}
                                              >
                                                <PinOff className="h-3 w-3" />
                                                Unpin
                                              </button>
                                            )}
                                          </>
                                        )}
                                        {enableColumnFreezing && (
                                          <>
                                            {enableColumnPinning && <div className="border-t my-1" />}
                                            <div className="px-2 py-1 text-xs font-semibold text-muted-foreground uppercase">Freeze Column</div>
                                            <button
                                              className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-accent flex items-center gap-2"
                                              onClick={() => handleFreezeColumn(columnId, 'left')}
                                            >
                                              <GripVertical className="h-3 w-3" />
                                              Freeze Left (Excel-style)
                                            </button>
                                            <button
                                              className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-accent flex items-center gap-2"
                                              onClick={() => handleFreezeColumn(columnId, 'right')}
                                            >
                                              <GripVertical className="h-3 w-3" />
                                              Freeze Right (Excel-style)
                                            </button>
                                            {freezeInfo.frozen && (
                                              <button
                                                className="w-full text-left px-2 py-1.5 text-sm rounded hover:bg-accent flex items-center gap-2"
                                                onClick={() => handleFreezeColumn(columnId, 'none')}
                                              >
                                                <X className="h-3 w-3" />
                                                Unfreeze
                                              </button>
                                            )}
                                          </>
                                        )}
                                      </div>
                                    </PopoverContent>
                                  </Popover>
                                )}
                              </div>
                              {canSort && (
                                <div className="flex flex-col">
                                  {isSorted === 'asc' ? (
                                    <ArrowUp className="h-3 w-3" />
                                  ) : isSorted === 'desc' ? (
                                    <ArrowDown className="h-3 w-3" />
                                  ) : (
                                    <ArrowUpDown className="h-3 w-3 opacity-50" />
                                  )}
                                </div>
                              )}
                            </div>
                          </HeaderComponent>
                        );
                      })}
                    </TableRow>
                  </SortableContext>
                );
              })}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length > 0 ? (
              (() => {
                const rows = table.getRowModel().rows;
                const rowIds = enableRowReorder
                  ? rows.map((row, idx) => `row-${getRowId(row.original, idx)}`)
                  : [];

                return (
                  <SortableContext key={`rows-${rowIds.join('-')}`} items={rowIds} strategy={verticalListSortingStrategy}>
                    {rows.map((row, rowIndex) => {
                      const rowId = getRowId(row.original, rowIndex);
                      const sortableRowId = `row-${rowId}`;
                      const RowComponent = enableRowReorder ? SortableRow : TableRow;
                      const rowDragHandleRef = enableRowReorder ? getRowDragHandleRef(rowId) : null;

                      return (
                        <RowComponent
                          key={row.id}
                          id={enableRowReorder ? sortableRowId : undefined}
                          dragHandleProps={rowDragHandleRef || undefined}
                          data-state={row.getIsSelected() && 'selected'}
                          className={cn(
                            'group',
                            row.getIsSelected() && 'bg-muted/50'
                          )}
                        >
                          {/* Row Number Column */}
                          {enableRowNumbers && (
                            <TableCell
                              className="w-12 min-w-[3rem] max-w-[3rem] bg-muted/30 backdrop-blur-sm border-r border-border sticky left-0 z-20 text-center text-xs text-muted-foreground font-mono"
                              style={{
                                boxShadow: '2px 0 2px -1px rgba(0, 0, 0, 0.1)',
                              }}
                            >
                              <div className="flex items-center justify-center gap-1">
                                {enableRowReorder && (
                                  <span
                                    className="inline-flex items-center text-muted-foreground cursor-grab active:cursor-grabbing hover:bg-muted/50 rounded p-1 opacity-0 group-hover:opacity-100 hover:opacity-100 transition-opacity"
                                    {...(rowDragHandleRef?.current?.attributes || {})}
                                    {...(rowDragHandleRef?.current?.listeners || {})}
                                  >
                                    <GripVertical className="h-3 w-3" />
                                  </span>
                                )}
                                <span>{rowIndex + 1}</span>
                              </div>
                            </TableCell>
                          )}
                  {row.getVisibleCells().map((cell, cellIndex) => {
                    const columnId = cell.column.id || getColumnId(cell.column.columnDef);
                    const currentPin = enableColumnPinning ? (columnPinning[columnId] || false) : false;
                    const freezeInfo = isColumnFrozen(columnId, cellIndex);
                    const isFrozenLeft = freezeInfo.frozen && freezeInfo.side === 'left';
                    const isFrozenRight = freezeInfo.frozen && freezeInfo.side === 'right';
                    const isEditing = editingCell?.rowId === row.id && editingCell?.columnId === columnId;

                    // Get cell value for editing
                    let cellValue: unknown;
                    const column = orderedColumns.find((col) => {
                      const colId = getColumnId(col);
                      return colId === columnId;
                    });

                    if (column) {
                      const accessorKey = getAccessorKey(column);
                      if (accessorKey) {
                        cellValue = (row.original as Record<string, unknown>)[accessorKey];
                      } else {
                        const accessorFn = getAccessorFn(column);
                        if (accessorFn) {
                          cellValue = accessorFn(row.original, 0);
                        }
                      }
                    }

                    return (
                      <TableCell
                        key={cell.id}
                        className={cn(
                          enableColumnPinning && currentPin === 'left' && 'sticky left-0 z-10 bg-background/80 backdrop-blur-sm',
                          enableColumnPinning && currentPin === 'right' && 'sticky right-0 z-10 bg-background/80 backdrop-blur-sm',
                          enableColumnFreezing && isFrozenLeft && 'sticky z-10 bg-background/80 backdrop-blur-sm',
                          enableColumnFreezing && isFrozenRight && 'sticky right-0 z-10 bg-background/80 backdrop-blur-sm',
                          enableInlineEdit && !isEditing && 'cursor-pointer hover:bg-muted/30',
                          isEditing && 'p-0'
                        )}
                        style={
                          enableColumnPinning && currentPin === 'left'
                            ? { boxShadow: '2px 0 4px -2px rgba(0, 0, 0, 0.1)' }
                            : enableColumnPinning && currentPin === 'right'
                              ? { boxShadow: '-2px 0 4px -2px rgba(0, 0, 0, 0.1)' }
                              : enableColumnFreezing && isFrozenLeft
                                ? {
                                    left: freezeInfo.left ?? 0,
                                    boxShadow: '2px 0 4px -2px rgba(0, 0, 0, 0.1)'
                                  }
                                : enableColumnFreezing && isFrozenRight
                                  ? { boxShadow: '-2px 0 4px -2px rgba(0, 0, 0, 0.1)' }
                                  : undefined
                        }
                        onClick={() => !isEditing && handleCellClick(row.id, columnId, cellValue)}
                      >
                        {isEditing ? (
                          <div className="flex items-center gap-1 p-1">
                            <Input
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  handleCellSave();
                                } else if (e.key === 'Escape') {
                                  handleCellCancel();
                                }
                              }}
                              className="h-8"
                              autoFocus
                              onClick={(e) => e.stopPropagation()}
                            />
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCellSave();
                              }}
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-8 w-8 p-0"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleCellCancel();
                              }}
                            >
                              <XIcon className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          flexRender(cell.column.columnDef.cell, cell.getContext())
                        )}
                      </TableCell>
                    );
                  })}
                        </RowComponent>
                      );
                    })}
                  </SortableContext>
                );
              })()
            ) : (
              <TableRow>
                {enableRowNumbers && (
                  <TableCell
                    className="w-12 min-w-[3rem] max-w-[3rem] bg-muted/30 backdrop-blur-sm border-r border-border sticky left-0 z-20"
                  />
                )}
                <TableCell colSpan={columns.length} className="h-24 text-center">
                  {emptyMessage}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableRoot>
        )}
      </DndContext>

      {/* Pagination */}
      {enablePagination && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Page {table.getState().pagination.pageIndex + 1} of {table.getPageCount()}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

// Filter Popover Content Component
interface FilterPopoverContentProps<TData> {
  columns: ColumnDef<TData, any>[];
  onAddFilter: (columnId: string, operator: FilterConfig<TData>['operator'], value: string | string[] | number) => void;
  getColumnUniqueValues: (columnId: string) => string[];
}

function FilterPopoverContent<TData>({
  columns,
  onAddFilter,
  getColumnUniqueValues,
}: FilterPopoverContentProps<TData>) {
  const [selectedColumn, setSelectedColumn] = React.useState<string>('');
  const [selectedOperator, setSelectedOperator] = React.useState<FilterConfig<TData>['operator']>('equals');
  const [filterValue, setFilterValue] = React.useState<string>('');
  const [selectedValues, setSelectedValues] = React.useState<string[]>([]);

  const column = selectedColumn ? (columns || []).find((col) => {
    if (!col) return false;
          const colId = getColumnId(col);
    return colId === selectedColumn;
  }) : null;
  const uniqueValues = selectedColumn ? getColumnUniqueValues(selectedColumn) : [];

  const handleApplyFilter = () => {
    if (!selectedColumn) return;

    if (selectedOperator === 'in') {
      if (selectedValues.length > 0) {
        onAddFilter(selectedColumn, selectedOperator, selectedValues);
      }
    } else {
      if (filterValue) {
        onAddFilter(selectedColumn, selectedOperator, filterValue);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Column</label>
        <Select value={selectedColumn} onValueChange={(value) => setSelectedColumn(typeof value === 'string' ? value : value[0] || '')}>
          <SelectTrigger>
            <SelectValue placeholder="Select column" />
          </SelectTrigger>
          <SelectContent>
            {(columns || []).filter(Boolean).map((col) => {
              if (!col) return null;
              const columnId = getColumnId(col);
              if (!columnId) return null;
              return (
                <SelectItem key={columnId} value={columnId}>
                  {columnId}
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      {selectedColumn && (
        <>
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Operator</label>
            <Select value={selectedOperator} onValueChange={(value) => setSelectedOperator(value as FilterConfig<TData>['operator'])}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="equals">Equals</SelectItem>
                <SelectItem value="contains">Contains</SelectItem>
                <SelectItem value="startsWith">Starts With</SelectItem>
                <SelectItem value="endsWith">Ends With</SelectItem>
                <SelectItem value="greaterThan">Greater Than</SelectItem>
                <SelectItem value="lessThan">Less Than</SelectItem>
                <SelectItem value="in">In (Multiple Values)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {selectedOperator === 'in' ? (
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Values</label>
              <div className="max-h-48 space-y-1.5 overflow-y-auto border border-border rounded-md bg-muted/30 p-3">
                {uniqueValues.map((value) => (
                  <div key={value} className="flex items-center gap-2.5 py-1.5 px-1 rounded-sm hover:bg-accent/50 transition-colors">
                    <Checkbox
                      id={`filter-${value}`}
                      checked={selectedValues.includes(value)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedValues((prev) => [...prev, value]);
                        } else {
                          setSelectedValues((prev) => prev.filter((v) => v !== value));
                        }
                      }}
                    />
                    <label
                      htmlFor={`filter-${value}`}
                      className="text-sm font-normal cursor-pointer flex-1 leading-relaxed"
                    >
                      {value}
                    </label>
                  </div>
                ))}
              </div>
            </div>
          ) : selectedOperator === 'greaterThan' || selectedOperator === 'lessThan' ? (
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Value</label>
              <Input
                type="number"
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                placeholder="Enter number"
              />
            </div>
          ) : uniqueValues.length > 0 && uniqueValues.length <= 20 ? (
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Value</label>
              <Select value={filterValue} onValueChange={(value) => setFilterValue(typeof value === 'string' ? value : value[0] || '')}>
                <SelectTrigger>
                  <SelectValue placeholder="Select value" />
                </SelectTrigger>
                <SelectContent>
                  {uniqueValues.map((value) => (
                    <SelectItem key={value} value={value}>
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ) : (
            <div className="space-y-2">
              <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Value</label>
              <Input
                value={filterValue}
                onChange={(e) => setFilterValue(e.target.value)}
                placeholder="Enter value"
              />
            </div>
          )}

          <Button onClick={handleApplyFilter} className="w-full" size="sm">
            Apply Filter
          </Button>
        </>
      )}
    </div>
  );
}

// Column Filter Content Component
interface ColumnFilterContentProps<TData> {
  column: ReturnType<TanStackTable<TData>['getColumn']>;
  onAddFilter: (columnId: string, operator: FilterConfig<TData>['operator'], value: string | string[] | number) => void;
  getColumnUniqueValues: (columnId: string) => string[];
}

function ColumnFilterContent<TData>({
  column,
  onAddFilter,
  getColumnUniqueValues,
}: ColumnFilterContentProps<TData>) {
  const [selectedOperator, setSelectedOperator] = React.useState<FilterConfig<TData>['operator']>('equals');
  const [filterValue, setFilterValue] = React.useState<string>('');
  const [selectedValues, setSelectedValues] = React.useState<string[]>([]);

  if (!column || !column.id) return null;

  const uniqueValues = getColumnUniqueValues(column.id);

  const handleApplyFilter = () => {
    if (selectedOperator === 'in') {
      if (selectedValues.length > 0) {
        onAddFilter(column.id, selectedOperator, selectedValues, true); // Keep popover open
      }
    } else {
      if (filterValue) {
        onAddFilter(column.id, selectedOperator, filterValue, true); // Keep popover open
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <label className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Operator</label>
        <Select value={selectedOperator} onValueChange={(value) => setSelectedOperator(value as FilterConfig<TData>['operator'])}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="equals">Equals</SelectItem>
            <SelectItem value="contains">Contains</SelectItem>
            <SelectItem value="startsWith">Starts With</SelectItem>
            <SelectItem value="endsWith">Ends With</SelectItem>
            <SelectItem value="greaterThan">Greater Than</SelectItem>
            <SelectItem value="lessThan">Less Than</SelectItem>
            <SelectItem value="in">In (Multiple Values)</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {selectedOperator === 'in' ? (
        <div className="space-y-2">
          <label className="text-sm font-medium">Values</label>
          <div className="max-h-48 space-y-2 overflow-y-auto border rounded-md p-2">
            {uniqueValues.map((value) => (
              <div key={value} className="flex items-center space-x-2">
                <Checkbox
                  id={`col-filter-${value}`}
                  checked={selectedValues.includes(value)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedValues((prev) => [...prev, value]);
                    } else {
                      setSelectedValues((prev) => prev.filter((v) => v !== value));
                    }
                  }}
                />
                <label
                  htmlFor={`col-filter-${value}`}
                  className="text-sm font-normal cursor-pointer flex-1"
                >
                  {value}
                </label>
              </div>
            ))}
          </div>
        </div>
      ) : selectedOperator === 'greaterThan' || selectedOperator === 'lessThan' ? (
        <div className="space-y-2">
          <label className="text-sm font-medium">Value</label>
          <Input
            type="number"
            value={filterValue}
            onChange={(e) => setFilterValue(e.target.value)}
            placeholder="Enter number"
          />
        </div>
      ) : uniqueValues.length > 0 && uniqueValues.length <= 20 ? (
        <div className="space-y-2">
          <label className="text-sm font-medium">Value</label>
          <Select value={filterValue} onValueChange={(value) => setFilterValue(typeof value === 'string' ? value : value[0] || '')}>
            <SelectTrigger>
              <SelectValue placeholder="Select value" />
            </SelectTrigger>
            <SelectContent>
              {uniqueValues.map((value) => (
                <SelectItem key={value} value={value}>
                  {value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      ) : (
        <div className="space-y-2">
          <label className="text-sm font-medium">Value</label>
          <Input
            value={filterValue}
            onChange={(e) => setFilterValue(e.target.value)}
            placeholder="Enter value"
          />
        </div>
      )}

      <Button onClick={handleApplyFilter} className="w-full" size="sm">
        Apply Filter
      </Button>
    </div>
  );
}

