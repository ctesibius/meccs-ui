import * as React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { cn } from "@/lib/utils";

export interface BreadcrumbItemType {
  label: string;
  href?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

export interface BreadcrumbsProps extends React.HTMLAttributes<HTMLElement> {
  items: BreadcrumbItemType[];
  separator?: React.ReactNode;
  maxItems?: number;
  className?: string;
}

export const Breadcrumbs = React.forwardRef<HTMLElement, BreadcrumbsProps>(
  ({ items, separator, maxItems, className, ...props }, ref) => {
    const displayItems = React.useMemo(() => {
      if (!maxItems || items.length <= maxItems) {
        return items;
      }

      // Show first item, ellipsis, and last maxItems-1 items
      const firstItem = items[0];
      const lastItems = items.slice(-(maxItems - 1));
      return [firstItem, { label: "...", href: undefined }, ...lastItems];
    }, [items, maxItems]);

    return (
      <nav
        ref={ref}
        aria-label="Breadcrumb"
        className={cn("flex items-center", className)}
        {...props}
      >
        <Breadcrumb>
          <BreadcrumbList>
            {displayItems.map((item, index) => {
              const Icon = item.icon;
              const isLast = index === displayItems.length - 1;
              const isEllipsis = item.label === "...";

              return (
                <React.Fragment key={index}>
                  {index > 0 && !isEllipsis && (
                    <BreadcrumbSeparator>{separator}</BreadcrumbSeparator>
                  )}
                  <BreadcrumbItem>
                    {isLast ? (
                      <BreadcrumbPage className="flex items-center gap-1">
                        {Icon && <Icon className="h-4 w-4" />}
                        {item.label}
                      </BreadcrumbPage>
                    ) : isEllipsis ? (
                      <span className="text-muted-foreground">...</span>
                    ) : (
                      <BreadcrumbLink
                        href={item.href || "#"}
                        className="flex items-center gap-1"
                      >
                        {Icon && <Icon className="h-4 w-4" />}
                        {item.label}
                      </BreadcrumbLink>
                    )}
                  </BreadcrumbItem>
                </React.Fragment>
              );
            })}
          </BreadcrumbList>
        </Breadcrumb>
      </nav>
    );
  }
);

Breadcrumbs.displayName = "Breadcrumbs";

