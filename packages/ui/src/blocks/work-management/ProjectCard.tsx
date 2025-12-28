import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { MoreHorizontal, Calendar, Users } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export interface Project {
  id: string;
  name: string;
  description?: string;
  status: "planning" | "active" | "on-hold" | "completed" | "cancelled";
  progress: number;
  team?: Array<{
    name: string;
    avatar?: string;
    initials?: string;
  }>;
  dueDate?: Date | string;
  stats?: {
    totalTasks: number;
    completedTasks: number;
    completionRate: number;
  };
}

export interface ProjectCardProps extends React.HTMLAttributes<HTMLDivElement> {
  project: Project;
  onClick?: (project: Project) => void;
  onStatusChange?: (project: Project, newStatus: Project["status"]) => void;
  showStats?: boolean;
  className?: string;
}

const getStatusColor = (status: Project["status"]): string => {
  switch (status) {
    case "planning":
      return "bg-muted text-muted-foreground";
    case "active":
      return "bg-primary/10 text-primary";
    case "on-hold":
      return "bg-warning/10 text-warning";
    case "completed":
      return "bg-success/10 text-success";
    case "cancelled":
      return "bg-destructive/10 text-destructive";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export const ProjectCard = React.forwardRef<HTMLDivElement, ProjectCardProps>(
  (
    {
      project,
      onClick,
      onStatusChange,
      showStats = true,
      className,
      ...props
    },
    ref
  ) => {
    const formatDueDate = (dueDate?: Date | string): string => {
      if (!dueDate) return "";
      const date = typeof dueDate === "string" ? new Date(dueDate) : dueDate;
      return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    };

    return (
      <Card
        ref={ref}
        className={cn(
          "transition-all hover:shadow-md",
          onClick && "cursor-pointer",
          className
        )}
        onClick={() => onClick?.(project)}
        {...props}
      >
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base font-semibold truncate">{project.name}</CardTitle>
            {project.description && (
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                {project.description}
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
                  <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onStatusChange(project, "planning"); }}>
                    Mark as Planning
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onStatusChange(project, "active"); }}>
                    Mark as Active
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onStatusChange(project, "on-hold"); }}>
                    Mark as On Hold
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onStatusChange(project, "completed"); }}>
                    Mark as Completed
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className={cn("text-xs", getStatusColor(project.status))}>
              {project.status.replace("-", " ")}
            </Badge>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-2" />
          </div>

          {showStats && project.stats && (
            <div className="grid grid-cols-3 gap-4 pt-2 border-t border-border">
              <div className="text-center">
                <div className="text-lg font-semibold">{project.stats.totalTasks}</div>
                <div className="text-xs text-muted-foreground">Total Tasks</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold">{project.stats.completedTasks}</div>
                <div className="text-xs text-muted-foreground">Completed</div>
              </div>
              <div className="text-center">
                <div className="text-lg font-semibold">{project.stats.completionRate}%</div>
                <div className="text-xs text-muted-foreground">Rate</div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-2 border-t border-border">
            {project.team && project.team.length > 0 && (
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-muted-foreground" />
                <div className="flex -space-x-2">
                  {project.team.slice(0, 3).map((member, index) => (
                    <Avatar key={index} className="h-6 w-6 border-2 border-background">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback className="text-xs">
                        {member.initials || member.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                  ))}
                  {project.team.length > 3 && (
                    <div className="h-6 w-6 rounded-full border-2 border-background bg-muted flex items-center justify-center text-xs">
                      +{project.team.length - 3}
                    </div>
                  )}
                </div>
              </div>
            )}
            {project.dueDate && (
              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="h-3 w-3" />
                <span>{formatDueDate(project.dueDate)}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    );
  }
);

ProjectCard.displayName = "ProjectCard";

