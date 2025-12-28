import * as React from "react";
import { TaskCard, Task, TaskCardProps } from "./TaskCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TaskListProps extends React.HTMLAttributes<HTMLDivElement> {
  tasks: Task[];
  groupBy?: "status" | "assignee" | "priority" | "none";
  sortBy?: "title" | "dueDate" | "priority" | "status";
  filters?: {
    status?: Task["status"][];
    priority?: Task["priority"][];
    assignee?: string[];
  };
  onBulkAction?: (taskIds: string[], action: string) => void;
  onTaskClick?: (task: Task) => void;
  onStatusChange?: TaskCardProps["onStatusChange"];
  onAssigneeChange?: TaskCardProps["onAssigneeChange"];
  onDelete?: TaskCardProps["onDelete"];
  showSearch?: boolean;
  showFilters?: boolean;
  className?: string;
}

export const TaskList = React.forwardRef<HTMLDivElement, TaskListProps>(
  (
    {
      tasks,
      groupBy = "status",
      sortBy,
      filters,
      onBulkAction,
      onTaskClick,
      onStatusChange,
      onAssigneeChange,
      onDelete,
      showSearch = true,
      showFilters = true,
      className,
      ...props
    },
    ref
  ) => {
    const [searchQuery, setSearchQuery] = React.useState("");
    const [selectedTasks, setSelectedTasks] = React.useState<Set<string>>(new Set());
    const [activeFilters, setActiveFilters] = React.useState(filters || {});

    const filteredTasks = React.useMemo(() => {
      let filtered = [...tasks];

      // Search filter
      if (searchQuery) {
        filtered = filtered.filter((task) =>
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description?.toLowerCase().includes(searchQuery.toLowerCase())
        );
      }

      // Status filter
      if (activeFilters.status && activeFilters.status.length > 0) {
        filtered = filtered.filter((task) => activeFilters.status!.includes(task.status));
      }

      // Priority filter
      if (activeFilters.priority && activeFilters.priority.length > 0) {
        filtered = filtered.filter((task) => task.priority && activeFilters.priority!.includes(task.priority));
      }

      // Assignee filter
      if (activeFilters.assignee && activeFilters.assignee.length > 0) {
        filtered = filtered.filter((task) =>
          task.assignee && activeFilters.assignee!.includes(task.assignee.name)
        );
      }

      return filtered;
    }, [tasks, searchQuery, activeFilters]);

    const sortedTasks = React.useMemo(() => {
      if (!sortBy) return filteredTasks;

      return [...filteredTasks].sort((a, b) => {
        switch (sortBy) {
          case "title":
            return a.title.localeCompare(b.title);
          case "dueDate":
            const aDate = a.dueDate ? (typeof a.dueDate === "string" ? new Date(a.dueDate) : a.dueDate) : new Date(0);
            const bDate = b.dueDate ? (typeof b.dueDate === "string" ? new Date(b.dueDate) : b.dueDate) : new Date(0);
            return aDate.getTime() - bDate.getTime();
          case "priority":
            const priorityOrder = { high: 3, medium: 2, low: 1 };
            const aPriority = a.priority ? priorityOrder[a.priority] : 0;
            const bPriority = b.priority ? priorityOrder[b.priority] : 0;
            return bPriority - aPriority;
          case "status":
            const statusOrder = { todo: 1, "in-progress": 2, review: 3, done: 4 };
            return statusOrder[a.status] - statusOrder[b.status];
          default:
            return 0;
        }
      });
    }, [filteredTasks, sortBy]);

    const groupedTasks = React.useMemo(() => {
      if (groupBy === "none") {
        return { "": sortedTasks };
      }

      const groups: Record<string, Task[]> = {};
      sortedTasks.forEach((task) => {
        let key = "";
        switch (groupBy) {
          case "status":
            key = task.status;
            break;
          case "assignee":
            key = task.assignee?.name || "Unassigned";
            break;
          case "priority":
            key = task.priority || "No Priority";
            break;
        }
        if (!groups[key]) {
          groups[key] = [];
        }
        groups[key].push(task);
      });

      return groups;
    }, [sortedTasks, groupBy]);

    const handleBulkAction = (action: string) => {
      if (onBulkAction && selectedTasks.size > 0) {
        onBulkAction(Array.from(selectedTasks), action);
        setSelectedTasks(new Set());
      }
    };

    return (
      <div ref={ref} className={cn("space-y-4", className)} {...props}>
        {(showSearch || showFilters) && (
          <div className="flex flex-col sm:flex-row gap-4">
            {showSearch && (
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search tasks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            )}
            {showFilters && (
              <div className="flex items-center gap-2">
                <Select
                  value={activeFilters.status?.[0] || "all"}
                  onValueChange={(value) =>
                    setActiveFilters((prev) => ({
                      ...prev,
                      status: value === "all" ? undefined : [value as Task["status"]],
                    }))
                  }
                >
                  <SelectTrigger className="w-40">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="todo">Todo</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="review">Review</SelectItem>
                    <SelectItem value="done">Done</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        )}

        {selectedTasks.size > 0 && onBulkAction && (
          <div className="flex items-center justify-between p-3 bg-muted rounded-md">
            <span className="text-sm font-medium">
              {selectedTasks.size} task{selectedTasks.size > 1 ? "s" : ""} selected
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleBulkAction("delete")}
              >
                Delete
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedTasks(new Set())}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}

        <div className="space-y-6">
          {Object.entries(groupedTasks).map(([groupKey, groupTasks]) => (
            <div key={groupKey} className="space-y-3">
              {groupBy !== "none" && groupKey && (
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold capitalize">{groupKey.replace("-", " ")}</h3>
                  <Badge variant="outline" className="text-xs">
                    {groupTasks.length}
                  </Badge>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {groupTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onClick={onTaskClick}
                    onStatusChange={onStatusChange}
                    onAssigneeChange={onAssigneeChange}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            </div>
          ))}
          {sortedTasks.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No tasks found
            </div>
          )}
        </div>
      </div>
    );
  }
);

TaskList.displayName = "TaskList";

