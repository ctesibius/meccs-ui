import * as React from "react";
import { AppLayout, AppLayoutProps } from "../layout/AppLayout";
import { MetricGrid, Metric } from "./MetricGrid";
import { QuickStats, QuickStat } from "./QuickStats";
import { ActivityFeed, Activity } from "./ActivityFeed";
import { RecentItems, RecentItem } from "./RecentItems";
import { DashboardLayout, DashboardWidget } from "../layout/DashboardLayout";
import { cn } from "@/lib/utils";

export interface DashboardBlockProps extends Omit<AppLayoutProps, "children"> {
  // Make children optional since we provide default dashboard content
  children?: React.ReactNode;
  // Dashboard content
  metrics?: Metric[];
  quickStats?: QuickStat[];
  activities?: Activity[];
  recentItems?: RecentItem[];
  widgets?: DashboardWidget[];

  // Layout configuration
  showMetrics?: boolean;
  showQuickStats?: boolean;
  showActivities?: boolean;
  showRecentItems?: boolean;
  useWidgetLayout?: boolean; // Use DashboardLayout for custom widgets

  // Content layout
  metricsColumns?: number;
  quickStatsOrientation?: "horizontal" | "vertical";
  activitiesMaxItems?: number;
  recentItemsMaxItems?: number;

  // Custom content (if you want to override default layout)
  children?: React.ReactNode;

  className?: string;
}

export const DashboardBlock = React.forwardRef<HTMLDivElement, DashboardBlockProps>(
  (
    {
      metrics,
      quickStats,
      activities,
      recentItems,
      widgets,
      showMetrics = true,
      showQuickStats = true,
      showActivities = true,
      showRecentItems = false,
      useWidgetLayout = false,
      metricsColumns = 4,
      quickStatsOrientation = "horizontal",
      activitiesMaxItems,
      recentItemsMaxItems,
      children,
      className,
      ...appLayoutProps
    },
    ref
  ) => {
    // Determine dashboard content
    const dashboardContent = React.useMemo(() => {
      // If custom children provided, use them
      if (children) {
        return children;
      }

      // If using custom widget layout
      if (useWidgetLayout && widgets) {
        return (
          <div className="p-6">
            <DashboardLayout widgets={widgets} columns={metricsColumns} />
          </div>
        );
      }

      // Default dashboard layout
      return (
        <div className="p-6 space-y-6">
          {/* Quick Stats Section */}
          {showQuickStats && quickStats && quickStats.length > 0 && (
            <QuickStats
              stats={quickStats}
              orientation={quickStatsOrientation}
            />
          )}

          {/* Metrics Grid Section */}
          {showMetrics && metrics && metrics.length > 0 && (
            <MetricGrid
              metrics={metrics}
              columns={metricsColumns}
            />
          )}

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Activities Feed */}
            {showActivities && activities && activities.length > 0 && (
              <div className="lg:col-span-2">
                <ActivityFeed
                  activities={activities}
                  maxItems={activitiesMaxItems}
                />
              </div>
            )}

            {/* Recent Items */}
            {showRecentItems && recentItems && recentItems.length > 0 && (
              <div className="lg:col-span-1">
                <RecentItems
                  items={recentItems}
                  maxItems={recentItemsMaxItems}
                />
              </div>
            )}
          </div>
        </div>
      );
    }, [
      children,
      useWidgetLayout,
      widgets,
      metricsColumns,
      showQuickStats,
      quickStats,
      quickStatsOrientation,
      showMetrics,
      metrics,
      showActivities,
      activities,
      activitiesMaxItems,
      showRecentItems,
      recentItems,
      recentItemsMaxItems,
    ]);

    return (
      <AppLayout ref={ref} className={className} {...appLayoutProps}>
        {dashboardContent}
      </AppLayout>
    );
  }
);

DashboardBlock.displayName = "DashboardBlock";

