import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MoreHorizontal, Calendar, Tag } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: "todo" | "in-progress" | "review" | "done";
  priority?: "low" | "medium" | "high";
  assignee?: {
    name: string;
    avatar?: string;
    initials?: string;
  };
  dueDate?: Date | string;
  tags?: string[];
  progress?: number;
}

export interface TaskCardProps extends React.HTMLAttributes<HTMLDivElement> {
  task: Task;
  onClick?: (task: Task) => void;
  onStatusChange?: (task: Task, newStatus: Task["status"]) => void;
  onAssigneeChange?: (task: Task, assignee: Task["assignee"]) => void;
  onDelete?: (task: Task) => void;
  showProgress?: boolean;
  className?: string;
}

const getStatusColor = (status: Task["status"]): string => {
  switch (status) {
    case "todo":
      return "bg-muted text-muted-foreground";
    case "in-progress":
      return "bg-primary/10 text-primary";
    case "review":
      return "bg-warning/10 text-warning";
    case "done":
      return "bg-success/10 text-success";
    default:
      return "bg-muted text-muted-foreground";
  }
};

const getPriorityColor = (priority?: Task["priority"]): string => {
  switch (priority) {
    case "high":
      return "bg-destructive/10 text-destructive";
    case "medium":
      return "bg-warning/10 text-warning";
    case "low":
      return "bg-success/10 text-success";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export const TaskCard = React.forwardRef<HTMLDivElement, TaskCardProps>(
  (
    {
      task,
      onClick,
      onStatusChange,
      onAssigneeChange,
      onDelete,
      showProgress = false,
      className,
      ...props
    },
    ref
  ) => {
    const formatDueDate = (dueDate?: Date | string): string => {
      if (!dueDate) return "";
      const date = typeof dueDate === "string" ? new Date(dueDate) : dueDate;
      const now = new Date();
      const diffMs = date.getTime() - now.getTime();
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffDays < 0) return "Overdue";
      if (diffDays === 0) return "Due today";
      if (diffDays === 1) return "Due tomorrow";
      if (diffDays < 7) return `Due in ${diffDays} days`;
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
    };

    return (
      <Card
        ref={ref}
        className={cn(
          "transition-all hover:shadow-md",
          onClick && "cursor-pointer",
          className
        )}
        onClick={() => onClick?.(task)}
        {...props}
      >
        <CardContent className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-sm truncate">{task.title}</h3>
              {task.description && (
                <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                  {task.description}
                </p>
              )}
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 flex-shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {onStatusChange && (
                  <>
                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onStatusChange(task, "todo"); }}>
                      Mark as Todo
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onStatusChange(task, "in-progress"); }}>
                      Mark as In Progress
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onStatusChange(task, "review"); }}>
                      Mark as Review
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onStatusChange(task, "done"); }}>
                      Mark as Done
                    </DropdownMenuItem>
                  </>
                )}
                {onDelete && (
                  <DropdownMenuItem
                    className="text-destructive"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(task);
                    }}
                  >
                    Delete
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="outline" className={cn("text-xs", getStatusColor(task.status))}>
              {task.status.replace("-", " ")}
            </Badge>
            {task.priority && (
              <Badge variant="outline" className={cn("text-xs", getPriorityColor(task.priority))}>
                {task.priority}
              </Badge>
            )}
          </div>

          {showProgress && task.progress !== undefined && (
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Progress</span>
                <span className="font-medium">{task.progress}%</span>
              </div>
              <Progress value={task.progress} className="h-2" />
            </div>
          )}

          {(task.tags && task.tags.length > 0) && (
            <div className="flex items-center gap-1 flex-wrap">
              <Tag className="h-3 w-3 text-muted-foreground" />
              {task.tags.map((tag, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-border">
            {task.assignee && (
              <div className="flex items-center gap-2">
                <Avatar className="h-6 w-6">
                  <AvatarImage src={task.assignee.avatar} />
                  <AvatarFallback className="text-xs">
                    {task.assignee.initials || task.assignee.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <span className="text-xs text-muted-foreground">{task.assignee.name}</span>
              </div>
            )}
            {task.dueDate && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{formatDueDate(task.dueDate)}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }
);

TaskCard.displayName = "TaskCard";

