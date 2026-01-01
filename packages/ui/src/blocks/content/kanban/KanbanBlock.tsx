import * as React from "react";
import {
  DndContext,
  closestCenter,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
  DragOverEvent,
  DragStartEvent,
  DragOverlay,
} from "@dnd-kit/core";
import {
  SortableContext,
  horizontalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { KanbanBlockProps, KanbanColumn, GroupingOption } from "./kanban-types";
import { KanbanColumn as KanbanColumnComponent } from "./KanbanColumn";
import "./kanban.css";

/**
 * Get nested property value from object using dot notation
 */
const getNestedValue = (obj: any, path: string): any => {
  return path.split(".").reduce((current, prop) => current?.[prop], obj);
};

/**
 * Get the grouping value for an item based on the grouping option
 */
const getGroupingValue = (item: any, grouping: GroupingOption): string => {
  switch (grouping.type) {
    case "status":
    case "user":
    case "field":
      const value = getNestedValue(item, grouping.field);
      return String(value || "");
    case "custom":
      return String(grouping.fn(item) || "");
    default:
      return "";
  }
};

/**
 * Generate columns automatically from items based on grouping
 */
const generateColumns = (
  items: any[],
  grouping: GroupingOption,
  columnColors?: Record<string, string>
): KanbanColumn[] => {
  const uniqueValues = new Set<string>();

  items.forEach((item) => {
    const value = getGroupingValue(item, grouping);
    if (value) {
      uniqueValues.add(value);
    }
  });

  return Array.from(uniqueValues).map((value, index) => ({
    id: `column-${value}`,
    title: value.charAt(0).toUpperCase() + value.slice(1).replace(/-/g, " "),
    value,
    color: columnColors?.[value]
      ? {
          header: columnColors[value],
        }
      : undefined,
  }));
};

/**
 * Group items by column based on grouping option
 */
const groupItemsByColumns = (
  items: any[],
  columns: KanbanColumn[],
  grouping?: GroupingOption
): Record<string, any[]> => {
  const grouped: Record<string, any[]> = {};

  // Initialize all columns
  columns.forEach((col) => {
    grouped[col.id] = [];
  });

  if (!grouping) {
    // If no grouping, put all items in first column
    if (columns.length > 0) {
      grouped[columns[0].id] = [...items];
    }
    return grouped;
  }

  // Group items by their grouping value
  items.forEach((item) => {
    const groupingValue = getGroupingValue(item, grouping);
    const column = columns.find((col) => col.value === groupingValue);

    if (column) {
      if (!grouped[column.id]) {
        grouped[column.id] = [];
      }
      grouped[column.id].push(item);
    } else {
      // If no matching column, put in first column as fallback
      if (columns.length > 0) {
        grouped[columns[0].id].push(item);
      }
    }
  });

  return grouped;
};

/**
 * KanbanBlock - A scalable Kanban board component that provides structure and drag-and-drop functionality.
 * Users provide their own card components via the renderCard prop.
 *
 * @example
 * ```tsx
 * <KanbanBlock
 *   items={tasks}
 *   renderCard={(item) => <TaskCard task={item} />}
 *   grouping={{ type: 'status', field: 'status' }}
 *   autoGenerateColumns={true}
 *   onItemMove={(item, from, to) => updateTask(item.id, { status: to })}
 * />
 * ```
 */
export const KanbanBlock = React.forwardRef<HTMLDivElement, KanbanBlockProps>(
  (
    {
      items,
      renderCard,
      columns: providedColumns,
      grouping,
      autoGenerateColumns = false,
      columnColors,
      onItemMove,
      onItemReorder,
      onItemClick,
      onColumnAdd,
      onColumnUpdate,
      onColumnDelete,
      enableDragDrop = true,
      enableReorderWithinColumn = true,
      enableColumnReorder = false,
      columnWidth = "320px",
      maxHeight,
      className,
      ...props
    },
    ref
  ) => {
    const [activeId, setActiveId] = React.useState<string | null>(null);
    const [activeItem, setActiveItem] = React.useState<any | null>(null);
    const [dragOffset, setDragOffset] = React.useState<{ x: number; y: number } | null>(null);
    const [columns, setColumns] = React.useState<KanbanColumn[]>(() => {
      if (providedColumns) {
        return providedColumns;
      }
      if (autoGenerateColumns && grouping) {
        return generateColumns(items, grouping, columnColors);
      }
      return [];
    });

    // Update columns when providedColumns or grouping changes
    React.useEffect(() => {
      if (providedColumns) {
        setColumns(providedColumns);
      } else if (autoGenerateColumns && grouping) {
        setColumns(generateColumns(items, grouping, columnColors));
      }
    }, [providedColumns, autoGenerateColumns, grouping, items, columnColors]);

    // Group items by columns
    const groupedItems = React.useMemo(() => {
      return groupItemsByColumns(items, columns, grouping);
    }, [items, columns, grouping]);

    // Drag and drop sensors
    const sensors = useSensors(
      useSensor(PointerSensor),
      useSensor(KeyboardSensor)
    );

    const handleDragStart = (event: DragStartEvent) => {
      const id = event.active.id as string;
      setActiveId(id);

      // Calculate offset from initial grab point
      const activatorEvent = event.activatorEvent as PointerEvent | MouseEvent | TouchEvent | null;
      if (activatorEvent) {
        // Try to find the dragged element - check both data-id and the active element
        const activeElement =
          (activatorEvent.target as HTMLElement)?.closest(`[data-id="${id}"]`) as HTMLElement ||
          document.querySelector(`[data-id="${id}"]`) as HTMLElement;

        if (activeElement) {
          const rect = activeElement.getBoundingClientRect();
          const clientX = 'touches' in activatorEvent
            ? activatorEvent.touches[0]?.clientX ?? (activatorEvent as MouseEvent).clientX
            : (activatorEvent as MouseEvent).clientX;
          const clientY = 'touches' in activatorEvent
            ? activatorEvent.touches[0]?.clientY ?? (activatorEvent as MouseEvent).clientY
            : (activatorEvent as MouseEvent).clientY;

          if (clientX !== undefined && clientY !== undefined) {
            const offsetX = clientX - rect.left;
            const offsetY = clientY - rect.top;
            setDragOffset({ x: offsetX, y: offsetY });
          }
        }
      }

      // Find the item being dragged
      for (const [colId, colItems] of Object.entries(groupedItems)) {
        const item = colItems.find((item, index) => {
          const itemId = item.id || item.value || `item-${index}`;
          return String(itemId) === String(id);
        });
        if (item) {
          setActiveItem(item);
          break;
        }
      }
    };

    const handleDragOver = (event: DragOverEvent) => {
      // Visual feedback is handled by KanbanColumn component
    };

    const handleDragEnd = (event: DragEndEvent) => {
      const { active, over } = event;

      if (!over || !enableDragDrop) {
        setActiveId(null);
        return;
      }

      const activeId = active.id as string;
      const overId = over.id as string;

      // Find the item being dragged
      let draggedItem: any = null;
      let sourceColumnId: string | null = null;

      for (const [colId, colItems] of Object.entries(groupedItems)) {
        const item = colItems.find((item, index) => {
          const itemId = item.id || item.value || `item-${index}`;
          return String(itemId) === String(activeId);
        });
        if (item) {
          draggedItem = item;
          sourceColumnId = colId;
          break;
        }
      }

      if (!draggedItem || !sourceColumnId) {
        setActiveId(null);
        return;
      }

      // Check if dropped on a column (direct drop on column)
      let targetColumn = columns.find((col) => col.id === overId);

      // If not dropped directly on column, check if dropped on another item
      if (!targetColumn) {
        // Find which column the over item belongs to
        for (const [colId, colItems] of Object.entries(groupedItems)) {
          const item = colItems.find((item, index) => {
            const itemId = item.id || item.value || `item-${index}`;
            return String(itemId) === String(overId);
          });
          if (item) {
            targetColumn = columns.find((col) => col.id === colId);
            break;
          }
        }
      }

      // If still no target column, try to find by checking if overId matches any column
      if (!targetColumn) {
        targetColumn = columns.find((col) => col.id === overId);
      }

      if (targetColumn) {
        if (targetColumn.id !== sourceColumnId) {
          // Move item to new column - pass column value (for grouping) or column id
          const fromValue = columns.find((col) => col.id === sourceColumnId)?.value || sourceColumnId;
          const toValue = targetColumn.value || targetColumn.id;
          onItemMove?.(draggedItem, fromValue, toValue);
        } else if (enableReorderWithinColumn) {
          // Reordered within the same column (only if enabled)
          const columnItems = groupedItems[sourceColumnId] || [];
          const oldIndex = columnItems.findIndex((item, index) => {
            const itemId = item.id || item.value || `item-${index}`;
            return String(itemId) === String(activeId);
          });

          let newIndex = oldIndex;
          // Find the new index based on where it was dropped
          const overItemIndex = columnItems.findIndex((item, index) => {
            const itemId = item.id || item.value || `item-${index}`;
            return String(itemId) === String(overId);
          });

          if (overItemIndex !== -1) {
            // Dropped on another item - determine position
            newIndex = overItemIndex;
            // If dragging down, the new index should be after the target
            if (oldIndex < overItemIndex) {
              newIndex = overItemIndex;
            } else {
              newIndex = overItemIndex;
            }
          }

          if (oldIndex !== newIndex && oldIndex !== -1 && newIndex !== -1) {
            // Calculate new order using arrayMove
            const itemIds = columnItems.map((item, index) => {
              return item.id || item.value || `item-${index}`;
            });
            const newOrder = arrayMove(itemIds, oldIndex, newIndex);
            onItemReorder?.(draggedItem, newIndex, sourceColumnId, newOrder);
          }
        }
      }

      setActiveId(null);
      setActiveItem(null);
      setDragOffset(null);
    };

    const columnIds = columns.map((col) => col.id);

    // Find the column for the active item to render in overlay
    const activeColumn = React.useMemo(() => {
      if (!activeItem) return null;
      for (const [colId, colItems] of Object.entries(groupedItems)) {
        const item = colItems.find((item, index) => {
          const itemId = item.id || item.value || `item-${index}`;
          return String(itemId) === String(activeId);
        });
        if (item) {
          return columns.find((col) => col.id === colId);
        }
      }
      return null;
    }, [activeItem, activeId, groupedItems, columns]);

    return (
      <div
        ref={ref}
        className={cn("w-full", className)}
        {...props}
      >
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 overflow-x-auto pb-4 pt-5">
            <SortableContext
              items={enableColumnReorder ? columnIds : []}
              strategy={horizontalListSortingStrategy}
              disabled={!enableColumnReorder}
            >
              {columns.map((column) => {
                const columnItems = groupedItems[column.id] || [];
                return (
                  <KanbanColumnComponent
                    key={column.id}
                    column={column}
                    items={columnItems}
                    renderCard={renderCard}
                    enableDragDrop={enableDragDrop}
                    enableReorderWithinColumn={enableReorderWithinColumn}
                    columnWidth={columnWidth}
                    maxHeight={maxHeight}
                    onItemClick={onItemClick}
                    onAddItem={onColumnAdd ? () => onColumnAdd() : undefined}
                    onColumnUpdate={onColumnUpdate}
                    onColumnDelete={onColumnDelete}
                  />
                );
              })}
            </SortableContext>
            {onColumnAdd && (
              <div
                className="shrink-0"
                style={{ width: typeof columnWidth === "number" ? `${columnWidth}px` : columnWidth }}
              >
                <Card className="h-full flex items-center justify-center border-dashed">
                  <Button
                    variant="ghost"
                    className="w-full h-full flex flex-col gap-2"
                    onClick={onColumnAdd}
                  >
                    <Plus className="h-6 w-6" />
                    <span className="text-sm">Add Column</span>
                  </Button>
                </Card>
              </div>
            )}
          </div>
          {enableDragDrop && activeItem && activeColumn && (
            <DragOverlay
              dropAnimation={{
                duration: 200,
                easing: "cubic-bezier(0.18, 0.67, 0.6, 1)",
              }}
            >
              <div
                className="opacity-95 shadow-2xl"
                style={{
                  transform: dragOffset
                    ? `translate(-${dragOffset.x}px, -${dragOffset.y}px) rotate(3deg) scale(1.02)`
                    : "rotate(3deg) scale(1.02)",
                  cursor: "grabbing",
                  filter: "drop-shadow(0 20px 25px rgba(0, 0, 0, 0.15)) drop-shadow(0 10px 10px rgba(0, 0, 0, 0.1))",
                }}
              >
                {renderCard(activeItem, activeColumn.id)}
              </div>
            </DragOverlay>
          )}
        </DndContext>
      </div>
    );
  }
);

KanbanBlock.displayName = "KanbanBlock";

