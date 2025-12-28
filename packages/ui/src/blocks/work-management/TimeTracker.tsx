import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Play, Pause, Square, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export interface TimeEntry {
  id: string;
  taskId: string;
  taskName: string;
  startTime: Date | string;
  endTime?: Date | string;
  duration: number; // in seconds
  description?: string;
}

export interface TimeTrackerProps extends React.HTMLAttributes<HTMLDivElement> {
  taskId?: string;
  taskName?: string;
  onTimeLog?: (entry: TimeEntry) => void;
  timeEntries?: TimeEntry[];
  showSummary?: boolean;
  className?: string;
}

const formatDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return `${minutes}:${secs.toString().padStart(2, "0")}`;
};

export const TimeTracker = React.forwardRef<HTMLDivElement, TimeTrackerProps>(
  (
    {
      taskId,
      taskName,
      onTimeLog,
      timeEntries = [],
      showSummary = true,
      className,
      ...props
    },
    ref
  ) => {
    const [isRunning, setIsRunning] = React.useState(false);
    const [elapsed, setElapsed] = React.useState(0);
    const [startTime, setStartTime] = React.useState<Date | null>(null);
    const [description, setDescription] = React.useState("");

    React.useEffect(() => {
      let interval: NodeJS.Timeout | null = null;
      if (isRunning && startTime) {
        interval = setInterval(() => {
          const now = new Date();
          const diff = Math.floor((now.getTime() - startTime.getTime()) / 1000);
          setElapsed(diff);
        }, 1000);
      }
      return () => {
        if (interval) clearInterval(interval);
      };
    }, [isRunning, startTime]);

    const handleStart = () => {
      if (!taskId || !taskName) return;
      setIsRunning(true);
      setStartTime(new Date());
    };

    const handlePause = () => {
      setIsRunning(false);
    };

    const handleStop = () => {
      if (!taskId || !taskName || !startTime) return;

      const endTime = new Date();
      const duration = Math.floor((endTime.getTime() - startTime.getTime()) / 1000);

      if (onTimeLog && duration > 0) {
        onTimeLog({
          id: `entry-${Date.now()}`,
          taskId,
          taskName,
          startTime,
          endTime,
          duration,
          description,
        });
      }

      setIsRunning(false);
      setElapsed(0);
      setStartTime(null);
      setDescription("");
    };

    const todayEntries = React.useMemo(() => {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return timeEntries.filter((entry) => {
        const entryDate = typeof entry.startTime === "string" ? new Date(entry.startTime) : entry.startTime;
        return entryDate >= today;
      });
    }, [timeEntries]);

    const weeklyEntries = React.useMemo(() => {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return timeEntries.filter((entry) => {
        const entryDate = typeof entry.startTime === "string" ? new Date(entry.startTime) : entry.startTime;
        return entryDate >= weekAgo;
      });
    }, [timeEntries]);

    const totalToday = React.useMemo(() => {
      return todayEntries.reduce((sum, entry) => sum + entry.duration, 0);
    }, [todayEntries]);

    const totalWeekly = React.useMemo(() => {
      return weeklyEntries.reduce((sum, entry) => sum + entry.duration, 0);
    }, [weeklyEntries]);

    return (
      <div ref={ref} className={cn("space-y-4", className)} {...props}>
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Time Tracker</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {taskName && (
              <div>
                <Label className="text-sm font-medium">Current Task</Label>
                <div className="text-sm text-muted-foreground mt-1">{taskName}</div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="description">Description (optional)</Label>
              <Input
                id="description"
                placeholder="What are you working on?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={isRunning}
              />
            </div>

            <div className="flex items-center justify-center py-6">
              <div className="text-center">
                <div className="text-4xl font-bold font-mono">{formatDuration(elapsed)}</div>
                <div className="text-sm text-muted-foreground mt-2">Elapsed Time</div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {!isRunning ? (
                <Button
                  onClick={handleStart}
                  disabled={!taskId || !taskName}
                  className="flex-1"
                >
                  <Play className="mr-2 h-4 w-4" />
                  Start
                </Button>
              ) : (
                <>
                  <Button
                    variant="outline"
                    onClick={handlePause}
                    className="flex-1"
                  >
                    <Pause className="mr-2 h-4 w-4" />
                    Pause
                  </Button>
                  <Button
                    variant="destructive"
                    onClick={handleStop}
                    className="flex-1"
                  >
                    <Square className="mr-2 h-4 w-4" />
                    Stop
                  </Button>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {showSummary && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Clock className="h-4 w-4" />
                Time Summary
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-xs text-muted-foreground">Today</div>
                  <div className="text-lg font-semibold">{formatDuration(totalToday)}</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">This Week</div>
                  <div className="text-lg font-semibold">{formatDuration(totalWeekly)}</div>
                </div>
              </div>

              {todayEntries.length > 0 && (
                <div className="space-y-2 pt-4 border-t border-border">
                  <div className="text-xs font-semibold text-muted-foreground">Today's Entries</div>
                  <div className="space-y-2">
                    {todayEntries.map((entry) => (
                      <div key={entry.id} className="flex items-center justify-between text-sm">
                        <div className="flex-1 min-w-0">
                          <div className="font-medium truncate">{entry.taskName}</div>
                          {entry.description && (
                            <div className="text-xs text-muted-foreground truncate">{entry.description}</div>
                          )}
                        </div>
                        <div className="text-muted-foreground ml-4">
                          {formatDuration(entry.duration)}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    );
  }
);

TimeTracker.displayName = "TimeTracker";

