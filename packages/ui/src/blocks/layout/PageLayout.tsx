import * as React from "react";
import { Breadcrumbs, BreadcrumbItemType } from "../navigation/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { useIsMobile } from "@/hooks/use-mobile";
import { cn } from "@/lib/utils";

export interface PageLayoutAction {
  label: string;
  onClick?: () => void;
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
  icon?: React.ComponentType<{ className?: string }>;
}

export interface PageLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  breadcrumbs?: BreadcrumbItemType[];
  actions?: PageLayoutAction[];
  sidebar?: React.ReactNode;
  children: React.ReactNode;
  headerClassName?: string;
  contentClassName?: string;
  className?: string;
}

export const PageLayout = React.forwardRef<HTMLDivElement, PageLayoutProps>(
  (
    {
      title,
      description,
      breadcrumbs,
      actions = [],
      sidebar,
      children,
      headerClassName,
      contentClassName,
      className,
      ...props
    },
    ref
  ) => {
    const isMobile = useIsMobile();

    return (
      <div
        ref={ref}
        className={cn("flex flex-col h-full w-full", className)}
        {...props}
      >
        {/* Header */}
        {(title || breadcrumbs || actions.length > 0) && (
          <div
            className={cn(
              "flex-shrink-0 border-b border-border bg-background",
              headerClassName
            )}
          >
            <div className="px-4 py-3 md:px-6 md:py-4">
              {breadcrumbs && breadcrumbs.length > 0 && (
                <div className="mb-2">
                  <Breadcrumbs items={breadcrumbs} />
                </div>
              )}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex-1 min-w-0">
                  {title && (
                    <h1 className="text-xl md:text-2xl font-semibold tracking-tight">{title}</h1>
                  )}
                  {description && (
                    <p className="text-sm text-muted-foreground mt-1">{description}</p>
                  )}
                </div>
                {actions.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 flex-shrink-0 w-full sm:w-auto">
                    {actions.map((action, index) => {
                      const Icon = action.icon;
                      return (
                        <Button
                          key={index}
                          variant={action.variant || "default"}
                          onClick={action.onClick}
                          className="gap-2 w-full sm:w-auto"
                          size={isMobile ? "sm" : "default"}
                        >
                          {Icon && <Icon className="h-4 w-4" />}
                          {action.label}
                        </Button>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex flex-col md:flex-row flex-1 min-h-0">
          <main
            className={cn(
              "flex-1 overflow-auto",
              sidebar && "md:mr-0",
              contentClassName
            )}
          >
            <div className="p-4 md:p-6">{children}</div>
          </main>
          {sidebar && (
            <aside className={cn(
              "w-full md:w-80 border-t md:border-t-0 md:border-l border-border bg-muted/30 flex-shrink-0 overflow-auto",
              // On mobile, sidebar appears below content
              // On desktop, it appears on the right
              isMobile && "order-first md:order-last"
            )}>
              <div className="p-4 md:p-6">{sidebar}</div>
            </aside>
          )}
        </div>
      </div>
    );
  }
);

PageLayout.displayName = "PageLayout";

