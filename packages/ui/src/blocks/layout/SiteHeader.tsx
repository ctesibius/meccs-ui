import * as React from "react";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";
import { SidebarTrigger } from "@/components/ui/sidebar";

export interface SiteHeaderProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Title text to display in the header
   */
  title?: string;

  /**
   * Actions/content to display on the right side of the header
   */
  actions?: React.ReactNode;

  /**
   * Whether to show the sidebar trigger button
   * @default true
   */
  showSidebarTrigger?: boolean;

  /**
   * Custom separator component (optional)
   */
  separator?: React.ReactNode;
}

/**
 * SiteHeader - Header component for dashboard layouts
 *
 * Similar to dashboard-01's SiteHeader pattern, provides a consistent
 * header bar with sidebar trigger, title, and action buttons.
 *
 * @example
 * ```tsx
 * <SiteHeader
 *   title="Documents"
 *   actions={<Button>New</Button>}
 * />
 * ```
 */
export const SiteHeader = React.forwardRef<HTMLElement, SiteHeaderProps>(
  (
    {
      title,
      actions,
      showSidebarTrigger = true,
      separator,
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <header
        ref={ref}
        className={cn(
          "flex h-14 shrink-0 items-center gap-2 border-b border-border transition-[width,height] ease-linear",
          "group-has-data-[collapsible=icon]/sidebar-wrapper:h-14",
          className
        )}
        {...props}
      >
        <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
          {showSidebarTrigger && (
            <>
              <SidebarTrigger className="-ml-1" />
              {separator !== null && (
                separator || (
                  <Separator
                    orientation="vertical"
                    className="mx-2 data-[orientation=vertical]:h-4"
                  />
                )
              )}
            </>
          )}
          {title && (
            <h1 className="text-base font-medium">{title}</h1>
          )}
          {children}
          {actions && (
            <div className="ml-auto flex items-center gap-2">
              {actions}
            </div>
          )}
        </div>
      </header>
    );
  }
);

SiteHeader.displayName = "SiteHeader";

