import * as React from "react";
import { cn } from "@/lib/utils";

export interface DashboardWidget {
  id: string;
  component: React.ReactNode;
  colSpan?: number;
  rowSpan?: number;
  mobileColSpan?: number; // Mobile-specific column span
}

export interface DashboardLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  widgets: DashboardWidget[];
  columns?: number;
  gap?: number;
  onWidgetChange?: (widgets: DashboardWidget[]) => void;
  className?: string;
}

export const DashboardLayout = React.forwardRef<HTMLDivElement, DashboardLayoutProps>(
  (
    {
      widgets,
      columns = 4,
      gap = 4,
      onWidgetChange,
      className,
      ...props
    },
    ref
  ) => {
    // Responsive grid columns: 1 on mobile, 2 on tablet, full columns on desktop
    const gridCols = React.useMemo(() => {
      if (columns === 1) return "grid-cols-1";
      if (columns === 2) return "grid-cols-1 md:grid-cols-2";
      if (columns === 3) return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";
      return "grid-cols-1 md:grid-cols-2 lg:grid-cols-4";
    }, [columns]);

    return (
      <div
        ref={ref}
        className={cn("w-full h-full", className)}
        {...props}
      >
        <div
          className={cn("grid w-full h-full", gridCols)}
          style={{
            gap: `${gap * 0.25}rem`,
          }}
        >
          {widgets.map((widget) => {
            // Mobile: use mobileColSpan if provided, otherwise default to 1
            // Desktop: use colSpan if provided, otherwise default to 1
            const mobileSpan = widget.mobileColSpan ?? 1;
            const desktopSpan = widget.colSpan ?? 1;

            return (
              <div
                key={widget.id}
                className="bg-card border border-border rounded-lg p-4"
                style={{
                  gridColumn: `span ${mobileSpan}`,
                  gridRow: widget.rowSpan ? `span ${widget.rowSpan}` : "span 1",
                }}
                data-mobile-span={mobileSpan}
                data-desktop-span={desktopSpan}
              >
                {widget.component}
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);

DashboardLayout.displayName = "DashboardLayout";

