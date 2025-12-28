import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { BarChart } from "@/components/ui/bar-chart";
import { BarList } from "@/components/ui/bar-list";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Workload {
  assignee: {
    id: string;
    name: string;
    avatar?: string;
    initials?: string;
  };
  tasks: number;
  points?: number;
  capacity?: number;
  projects?: number;
}

export interface WorkloadDistributionProps extends React.HTMLAttributes<HTMLDivElement> {
  workloads: Workload[];
  view?: "chart" | "list";
  showCapacity?: boolean;
  filterBy?: {
    team?: string[];
    project?: string[];
  };
  className?: string;
}

export const WorkloadDistribution = React.forwardRef<HTMLDivElement, WorkloadDistributionProps>(
  (
    {
      workloads,
      view = "chart",
      showCapacity = true,
      filterBy,
      className,
      ...props
    },
    ref
  ) => {
    const filteredWorkloads = React.useMemo(() => {
      let filtered = [...workloads];

      if (filterBy?.team && filterBy.team.length > 0) {
        filtered = filtered.filter((w) =>
          filterBy.team!.some((team) => w.assignee.name.toLowerCase().includes(team.toLowerCase()))
        );
      }

      return filtered;
    }, [workloads, filterBy]);

    const chartData = React.useMemo(() => {
      return filteredWorkloads.map((w) => ({
        assignee: w.assignee.name,
        tasks: w.tasks,
        points: w.points || 0,
      }));
    }, [filteredWorkloads]);

    const listData = React.useMemo(() => {
      return filteredWorkloads.map((w) => ({
        name: w.assignee.name,
        value: w.points || w.tasks,
      }));
    }, [filteredWorkloads]);

    const getCapacityStatus = (workload: Workload): { status: "over" | "under" | "optimal"; color: string } => {
      if (!showCapacity || !workload.capacity) {
        return { status: "optimal", color: "text-muted-foreground" };
      }

      const utilization = (workload.tasks / workload.capacity) * 100;
      if (utilization > 100) {
        return { status: "over", color: "text-destructive" };
      }
      if (utilization < 70) {
        return { status: "under", color: "text-warning" };
      }
      return { status: "optimal", color: "text-success" };
    };

    return (
      <Card ref={ref} className={cn("", className)} {...props}>
        <CardHeader>
          <CardTitle className="text-base font-semibold">Team Workload</CardTitle>
        </CardHeader>
        <CardContent>
          {view === "chart" ? (
            <div className="h-64">
              <BarChart
                data={chartData}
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
          ) : (
            <div className="space-y-3">
              {filteredWorkloads.map((workload) => {
                const capacityStatus = getCapacityStatus(workload);
                const utilization = workload.capacity
                  ? ((workload.tasks / workload.capacity) * 100).toFixed(0)
                  : null;

                return (
                  <div
                    key={workload.assignee.id}
                    className="flex items-center gap-4 p-3 rounded-md border border-border hover:bg-accent transition-colors"
                  >
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={workload.assignee.avatar} />
                      <AvatarFallback>
                        {workload.assignee.initials || workload.assignee.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm">{workload.assignee.name}</div>
                      <div className="flex items-center gap-4 mt-1">
                        <div className="text-xs text-muted-foreground">
                          {workload.tasks} task{workload.tasks !== 1 ? "s" : ""}
                        </div>
                        {workload.points !== undefined && (
                          <div className="text-xs text-muted-foreground">
                            {workload.points} points
                          </div>
                        )}
                        {workload.projects !== undefined && (
                          <div className="text-xs text-muted-foreground">
                            {workload.projects} project{workload.projects !== 1 ? "s" : ""}
                          </div>
                        )}
                      </div>
                    </div>
                    {showCapacity && workload.capacity && (
                      <div className="flex items-center gap-2">
                        {capacityStatus.status === "over" && (
                          <AlertTriangle className={cn("h-4 w-4", capacityStatus.color)} />
                        )}
                        {capacityStatus.status === "optimal" && (
                          <CheckCircle2 className={cn("h-4 w-4", capacityStatus.color)} />
                        )}
                        <Badge
                          variant="outline"
                          className={cn("text-xs", capacityStatus.color)}
                        >
                          {utilization}% capacity
                        </Badge>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    );
  }
);

WorkloadDistribution.displayName = "WorkloadDistribution";

