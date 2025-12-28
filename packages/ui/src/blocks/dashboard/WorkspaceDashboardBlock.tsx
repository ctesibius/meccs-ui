import * as React from "react";
import { AppLayout, AppLayoutProps } from "../layout/AppLayout";

/**
 * WorkspaceDashboardBlock - A simple block that provides workspace selector, sidebar structure, and user footer.
 * Users should import this and customize it to build their own dashboard.
 *
 * The sidebar component includes SidebarRail - a clickable border on the right edge (or left for right-side sidebars)
 * that allows users to expand/collapse the sidebar by clicking the border.
 */
export interface WorkspaceDashboardBlockProps extends Omit<AppLayoutProps, "sidebar" | "children"> {
  /**
   * Custom sidebar content. Users should build their own sidebar using Sidebar components.
   * Include SidebarRail component to provide the clickable border to expand/collapse.
   */
  sidebar?: React.ReactNode;

  /**
   * Main content area. Users should provide their own dashboard content here.
   */
  children?: React.ReactNode;

  className?: string;
}

export const WorkspaceDashboardBlock = React.forwardRef<HTMLDivElement, WorkspaceDashboardBlockProps>(
  (
    {
      sidebar,
      children,
      className,
      ...appLayoutProps
    },
    ref
  ) => {
    return (
      <AppLayout ref={ref} className={className} sidebar={sidebar} {...appLayoutProps}>
        {children}
      </AppLayout>
    );
  }
);

WorkspaceDashboardBlock.displayName = "WorkspaceDashboardBlock";
