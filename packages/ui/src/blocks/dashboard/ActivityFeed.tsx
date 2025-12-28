import * as React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface Activity {
  id: string;
  user: {
    name: string;
    avatar?: string;
    initials?: string;
  };
  action: string;
  target?: string;
  timestamp: Date | string;
  type?: "create" | "update" | "delete" | "comment" | "assign" | "status";
  metadata?: Record<string, unknown>;
}

export interface ActivityFeedProps extends React.HTMLAttributes<HTMLDivElement> {
  activities: Activity[];
  groupBy?: "date" | "time" | "none";
  filterBy?: {
    user?: string;
    type?: Activity["type"];
  };
  maxItems?: number;
  onLoadMore?: () => void;
  isLoadingMore?: boolean;
  hasMore?: boolean;
  className?: string;
}

const formatTimestamp = (timestamp: Date | string, groupBy: "date" | "time" | "none"): string => {
  const date = typeof timestamp === "string" ? new Date(timestamp) : timestamp;
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (groupBy === "time") {
    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  }

  if (groupBy === "date") {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const activityDate = new Date(date);
    activityDate.setHours(0, 0, 0, 0);

    if (activityDate.getTime() === today.getTime()) {
      return "Today";
    }
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    if (activityDate.getTime() === yesterday.getTime()) {
      return "Yesterday";
    }
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  return date.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
};

const getTypeColor = (type?: Activity["type"]): string => {
  switch (type) {
    case "create":
      return "bg-success/10 text-success";
    case "update":
      return "bg-primary/10 text-primary";
    case "delete":
      return "bg-destructive/10 text-destructive";
    case "comment":
      return "bg-info/10 text-info";
    case "assign":
      return "bg-warning/10 text-warning";
    case "status":
      return "bg-muted text-muted-foreground";
    default:
      return "bg-muted text-muted-foreground";
  }
};

export const ActivityFeed = React.forwardRef<HTMLDivElement, ActivityFeedProps>(
  (
    {
      activities,
      groupBy = "time",
      filterBy,
      maxItems,
      onLoadMore,
      isLoadingMore = false,
      hasMore = false,
      className,
      ...props
    },
    ref
  ) => {
    const filteredActivities = React.useMemo(() => {
      let filtered = [...activities];

      if (filterBy?.user) {
        filtered = filtered.filter((a) => a.user.name.toLowerCase().includes(filterBy.user!.toLowerCase()));
      }

      if (filterBy?.type) {
        filtered = filtered.filter((a) => a.type === filterBy.type);
      }

      if (maxItems) {
        filtered = filtered.slice(0, maxItems);
      }

      return filtered;
    }, [activities, filterBy, maxItems]);

    const groupedActivities = React.useMemo(() => {
      if (groupBy === "none") {
        return { "": filteredActivities };
      }

      const groups: Record<string, Activity[]> = {};
      filteredActivities.forEach((activity) => {
        const key = formatTimestamp(activity.timestamp, groupBy);
        if (!groups[key]) {
          groups[key] = [];
        }
        groups[key].push(activity);
      });

      return groups;
    }, [filteredActivities, groupBy]);

    return (
      <div ref={ref} className={cn("flex flex-col h-full", className)} {...props}>
        <ScrollArea className="flex-1">
          <div className="space-y-6 p-4">
            {Object.entries(groupedActivities).map(([groupKey, groupActivities]) => (
              <div key={groupKey} className="space-y-4">
                {groupBy !== "none" && groupKey && (
                  <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    {groupKey}
                  </div>
                )}
                <div className="space-y-3">
                  {groupActivities.map((activity) => (
                    <div key={activity.id} className="flex items-start gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={activity.user.avatar} />
                        <AvatarFallback>
                          {activity.user.initials || activity.user.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-medium">{activity.user.name}</span>
                          <span className="text-sm text-muted-foreground">{activity.action}</span>
                          {activity.target && (
                            <span className="text-sm font-medium text-foreground">{activity.target}</span>
                          )}
                          {activity.type && (
                            <Badge variant="outline" className={cn("text-xs", getTypeColor(activity.type))}>
                              {activity.type}
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {formatTimestamp(activity.timestamp, groupBy === "date" ? "time" : "none")}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {filteredActivities.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                No activities found
              </div>
            )}
          </div>
        </ScrollArea>
        {hasMore && onLoadMore && (
          <div className="border-t border-border p-4">
            <Button
              variant="outline"
              className="w-full"
              onClick={onLoadMore}
              disabled={isLoadingMore}
            >
              {isLoadingMore ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Loading...
                </>
              ) : (
                "Load More"
              )}
            </Button>
          </div>
        )}
      </div>
    );
  }
);

ActivityFeed.displayName = "ActivityFeed";

