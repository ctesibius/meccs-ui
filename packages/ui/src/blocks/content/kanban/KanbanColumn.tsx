import * as React from "react";
import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Plus, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";
import { KanbanColumn as KanbanColumnType } from "./kanban-types";
import { KanbanCardWrapper } from "./KanbanCardWrapper";

interface KanbanColumnProps {
  column: KanbanColumnType;
  items: any[];
  renderCard: (item: any, columnId: string) => React.ReactNode;
  enableDragDrop?: boolean;
  enableReorderWithinColumn?: boolean;
  columnWidth?: number | string;
  maxHeight?: number | string;
  onItemClick?: (item: any) => void;
  onAddItem?: (columnId: string) => void;
  onColumnUpdate?: (column: KanbanColumnType) => void;
  onColumnDelete?: (columnId: string) => void;
}

/**
 * Internal component that renders a single Kanban column
 */
export const KanbanColumn = React.forwardRef<HTMLDivElement, KanbanColumnProps>(
  (
    {
      column,
      items,
      renderCard,
      enableDragDrop = true,
      enableReorderWithinColumn = true,
      columnWidth = "320px",
      maxHeight,
      onItemClick,
      onAddItem,
      onColumnUpdate,
      onColumnDelete,
    },
    ref
  ) => {
    const { setNodeRef, isOver } = useDroppable({
      id: column.id,
      disabled: !enableDragDrop,
    });

    const itemIds = items.map((item, index) => item.id || item.value || `item-${index}`);

    // Determine tab color and text color based on column color configuration
    // Extract color name from header class (e.g., "bg-primary/10" -> "primary")
    const getTabColor = () => {
      if (!column.color?.header) return "var(--primary)";

      const headerClass = column.color.header;
      if (headerClass.includes("primary")) return "var(--primary)";
      if (headerClass.includes("success")) return "var(--success)";
      if (headerClass.includes("warning")) return "var(--warning)";
      if (headerClass.includes("info")) return "var(--info)";
      if (headerClass.includes("muted")) return "var(--muted-foreground)";
      return "var(--primary)";
    };

    const getTextColor = () => {
      if (column.color?.text) return column.color.text;
      return getTabColor();
    };

    return (
      <div
        ref={ref}
        className="shrink-0"
        style={{ width: typeof columnWidth === "number" ? `${columnWidth}px` : columnWidth }}
      >
        <Card
          ref={setNodeRef}
          className={cn(
            "h-full flex flex-col kanban-column-folder border shadow-sm bg-muted/80",
            isOver && enableDragDrop && "ring-2 ring-primary ring-offset-2"
          )}
          style={{
            "--kanban-tab-color": getTabColor(),
          } as React.CSSProperties}
          data-tab-color="custom"
        >
          <CardHeader
            className={cn(
              "flex flex-row items-center justify-between space-y-0 pb-2 pt-0 bg-transparent relative"
            )}
            style={{
              color: getTextColor(),
            }}
          >
            <div
              className="flex items-center gap-2 absolute"
              style={{
                left: '40px',
                top: '-13px', // Position just below the 5px colored bar (bar is at -18px, height 5px, so ends at -13px)
                zIndex: 3, // Above the tab shape (z-index: 1) and colored bar (z-index: 2)
              }}
            >
              <CardTitle className="text-sm font-semibold">{column.title}</CardTitle>
              <Badge variant="outline" className="text-xs bg-transparent border-transparent">
                {items.length}
              </Badge>
            </div>
            {(onColumnUpdate || onColumnDelete) && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 ml-auto"
                onClick={(e) => {
                  e.stopPropagation();
                  // TODO: Add dropdown menu for column actions
                }}
              >
                <MoreVertical className="h-4 w-4" />
              </Button>
            )}
          </CardHeader>
          <CardContent className="flex-1 p-2 overflow-hidden pt-6">
            <ScrollArea
              className="h-full"
              style={maxHeight ? { maxHeight: typeof maxHeight === "number" ? `${maxHeight}px` : maxHeight } : undefined}
            >
              <SortableContext
                items={itemIds}
                strategy={verticalListSortingStrategy}
                disabled={!enableDragDrop || !enableReorderWithinColumn}
              >
                <div className="space-y-2 min-h-[100px]">
                  {items.map((item, index) => {
                    const itemId = item.id || item.value || `item-${index}`;
                    return (
                      <div onClick={() => onItemClick?.(item)}>
                        <KanbanCardWrapper
                          key={itemId}
                          id={itemId}
                          item={item}
                          enableDragDrop={enableDragDrop}
                        >
                          {renderCard(item, column.id)}
                        </KanbanCardWrapper>
                      </div>
                    );
                  })}
                  {items.length === 0 && (
                    <div className="text-center py-8 text-sm text-muted-foreground border-2 border-dashed border-border rounded-md">
                      Drop items here
                    </div>
                  )}
                </div>
              </SortableContext>
            </ScrollArea>
          </CardContent>
          {onAddItem && (
            <div className="p-2 border-t border-border">
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start gap-2"
                onClick={() => onAddItem(column.id)}
              >
                <Plus className="h-4 w-4" />
                Add item
              </Button>
            </div>
          )}
        </Card>
      </div>
    );
  }
);

KanbanColumn.displayName = "KanbanColumn";

