import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { LineChart } from "@/components/ui/line-chart";
import { BarChart } from "@/components/ui/bar-chart";
import { Calendar, Target, CheckCircle2 } from "lucide-react";
import { TaskList, Task } from "./TaskList";
import { cn } from "@/lib/utils";

export interface Sprint {
  id: string;
  name: string;
  startDate: Date | string;
  endDate: Date | string;
  goal?: string;
  status: "planning" | "active" | "completed";
  totalPoints?: number;
  completedPoints?: number;
}

export interface SprintViewProps extends React.HTMLAttributes<HTMLDivElement> {
  sprint: Sprint;
  tasks: Task[];
  showBurndown?: boolean;
  showWorkload?: boolean;
  burndownData?: Array<{ date: string; remaining: number; ideal: number }>;
  workloadData?: Array<{ assignee: string; tasks: number; points: number }>;
  onTaskClick?: (task: Task) => void;
  className?: string;
}

export const SprintView = React.forwardRef<HTMLDivElement, SprintViewProps>(
  (
    {
      sprint,
      tasks,
      showBurndown = true,
      showWorkload = true,
      burndownData,
      workloadData,
      onTaskClick,
      className,
      ...props
    },
    ref
  ) => {
    const progress = sprint.totalPoints && sprint.completedPoints
      ? (sprint.completedPoints / sprint.totalPoints) * 100
      : 0;

    const formatDate = (date: Date | string): string => {
      const d = typeof date === "string" ? new Date(date) : date;
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
    };

    const getDaysRemaining = (): number => {
      const end = typeof sprint.endDate === "string" ? new Date(sprint.endDate) : sprint.endDate;
      const now = new Date();
      const diffMs = end.getTime() - now.getTime();
      const diffDays = Math.ceil(diffMs / 86400000);
      return Math.max(0, diffDays);
    };

    return (
      <div ref={ref} className={cn("space-y-6", className)} {...props}>
        {/* Sprint Header */}
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-xl font-bold">{sprint.name}</CardTitle>
                {sprint.goal && (
                  <p className="text-sm text-muted-foreground mt-1">{sprint.goal}</p>
                )}
              </div>
              <Badge
                variant="outline"
                className={cn(
                  sprint.status === "active" && "bg-primary/10 text-primary",
                  sprint.status === "completed" && "bg-success/10 text-success",
                  sprint.status === "planning" && "bg-muted text-muted-foreground"
                )}
              >
                {sprint.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3">
                <Calendar className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-xs text-muted-foreground">Dates</div>
                  <div className="text-sm font-medium">
                    {formatDate(sprint.startDate)} - {formatDate(sprint.endDate)}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Target className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-xs text-muted-foreground">Points</div>
                  <div className="text-sm font-medium">
                    {sprint.completedPoints || 0} / {sprint.totalPoints || 0}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-muted-foreground" />
                <div>
                  <div className="text-xs text-muted-foreground">Days Remaining</div>
                  <div className="text-sm font-medium">{getDaysRemaining()}</div>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Sprint Progress</span>
                <span className="font-medium">{progress.toFixed(0)}%</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Burndown Chart */}
        {showBurndown && burndownData && burndownData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Burndown Chart</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <LineChart
                  data={burndownData}
                  index="date"
                  categories={["remaining", "ideal"]}
                  valueFormatter={(value) => value.toString()}
                  showLegend={true}
                  showXAxis={true}
                  showYAxis={true}
                  showGridLines={true}
                  className="h-full"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Workload Distribution */}
        {showWorkload && workloadData && workloadData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold">Team Workload</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <BarChart
                  data={workloadData}
                  index="assignee"
                  categories={["tasks", "points"]}
                  valueFormatter={(value) => value.toString()}
                  showLegend={true}
                  showXAxis={true}
                  showYAxis={true}
                  showGridLines={true}
                  className="h-full"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tasks */}
        <div>
          <TaskList
            tasks={tasks}
            groupBy="status"
            onTaskClick={onTaskClick}
          />
        </div>
      </div>
    );
  }
);

SprintView.displayName = "SprintView";

