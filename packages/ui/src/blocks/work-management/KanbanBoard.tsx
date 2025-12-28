import * as React from "react";
import { TaskCard, Task } from "./TaskCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, GripVertical } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export interface KanbanColumn {
  id: string;
  title: string;
  status: Task["status"];
  color?: string;
}

export interface KanbanBoardProps extends React.HTMLAttributes<HTMLDivElement> {
  columns: KanbanColumn[];
  tasks: Task[];
  onTaskMove?: (task: Task, fromColumn: string, toColumn: string) => void;
  onColumnAdd?: () => void;
  onColumnUpdate?: (column: KanbanColumn) => void;
  onTaskClick?: (task: Task) => void;
  onStatusChange?: (task: Task, newStatus: Task["status"]) => void;
  onDelete?: (task: Task) => void;
  className?: string;
}

export const KanbanBoard = React.forwardRef<HTMLDivElement, KanbanBoardProps>(
  (
    {
      columns,
      tasks,
      onTaskMove,
      onColumnAdd,
      onColumnUpdate,
      onTaskClick,
      onStatusChange,
      onDelete,
      className,
      ...props
    },
    ref
  ) => {
    const [draggedTask, setDraggedTask] = React.useState<Task | null>(null);
    const [dragOverColumn, setDragOverColumn] = React.useState<string | null>(null);

    const tasksByColumn = React.useMemo(() => {
      const grouped: Record<string, Task[]> = {};
      columns.forEach((col) => {
        grouped[col.id] = [];
      });
      tasks.forEach((task) => {
        const column = columns.find((col) => col.status === task.status);
        if (column) {
          grouped[column.id].push(task);
        }
      });
      return grouped;
    }, [tasks, columns]);

    const handleDragStart = (task: Task) => {
      setDraggedTask(task);
    };

    const handleDragOver = (e: React.DragEvent, columnId: string) => {
      e.preventDefault();
      setDragOverColumn(columnId);
    };

    const handleDragLeave = () => {
      setDragOverColumn(null);
    };

    const handleDrop = (e: React.DragEvent, columnId: string) => {
      e.preventDefault();
      if (draggedTask && onTaskMove) {
        const targetColumn = columns.find((col) => col.id === columnId);
        if (targetColumn && targetColumn.status !== draggedTask.status) {
          onTaskMove(draggedTask, draggedTask.status, targetColumn.status);
          if (onStatusChange) {
            onStatusChange(draggedTask, targetColumn.status);
          }
        }
      }
      setDraggedTask(null);
      setDragOverColumn(null);
    };

    return (
      <div
        ref={ref}
        className={cn("flex gap-4 overflow-x-auto pb-4", className)}
        {...props}
      >
        {columns.map((column) => {
          const columnTasks = tasksByColumn[column.id] || [];
          return (
            <div
              key={column.id}
              className="flex-shrink-0 w-80"
              onDragOver={(e) => handleDragOver(e, column.id)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, column.id)}
            >
              <Card className={cn(
                "h-full flex flex-col",
                dragOverColumn === column.id && "ring-2 ring-primary"
              )}>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-sm font-semibold">{column.title}</CardTitle>
                    <Badge variant="outline" className="text-xs">
                      {columnTasks.length}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="flex-1 p-2">
                  <ScrollArea className="h-[calc(100vh-200px)]">
                    <div className="space-y-2">
                      {columnTasks.map((task) => (
                        <div
                          key={task.id}
                          draggable
                          onDragStart={() => handleDragStart(task)}
                          className="cursor-move"
                        >
                          <TaskCard
                            task={task}
                            onClick={onTaskClick}
                            onStatusChange={onStatusChange}
                            onDelete={onDelete}
                          />
                        </div>
                      ))}
                      {columnTasks.length === 0 && (
                        <div className="text-center py-8 text-sm text-muted-foreground border-2 border-dashed border-border rounded-md">
                          Drop tasks here
                        </div>
                      )}
                    </div>
                  </ScrollArea>
                </CardContent>
              </Card>
            </div>
          );
        })}
        {onColumnAdd && (
          <div className="flex-shrink-0 w-80">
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
    );
  }
);

KanbanBoard.displayName = "KanbanBoard";

