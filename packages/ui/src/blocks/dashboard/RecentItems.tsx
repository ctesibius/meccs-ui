import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export interface RecentItem {
  id: string;
  title: string;
  description?: string;
  metadata?: Record<string, unknown>;
  timestamp?: Date | string;
  [key: string]: unknown;
}

export interface RecentItemsProps extends React.HTMLAttributes<HTMLDivElement> {
  items: RecentItem[];
  title?: string;
  itemRenderer?: (item: RecentItem) => React.ReactNode;
  onItemClick?: (item: RecentItem) => void;
  onViewAll?: () => void;
  emptyMessage?: string;
  maxItems?: number;
  showActions?: boolean;
  className?: string;
}

const DefaultItemRenderer = ({ item, onClick }: { item: RecentItem; onClick?: () => void }) => {
  const formatTimestamp = (timestamp?: Date | string): string => {
    if (!timestamp) return "";
    const date = typeof timestamp === "string" ? new Date(timestamp) : timestamp;
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 8640000);

    if (diffMins < 1) return "Just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div
      className={cn(
        "flex items-center justify-between p-3 rounded-md hover:bg-accent transition-colors",
        onClick && "cursor-pointer"
      )}
      onClick={onClick}
    >
      <div className="flex-1 min-w-0">
        <div className="text-sm font-medium truncate">{item.title}</div>
        {item.description && (
          <div className="text-xs text-muted-foreground truncate mt-1">{item.description}</div>
        )}
        {item.timestamp && (
          <div className="text-xs text-muted-foreground mt-1">{formatTimestamp(item.timestamp)}</div>
        )}
      </div>
      <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
        <MoreHorizontal className="h-4 w-4" />
      </Button>
    </div>
  );
};

export const RecentItems = React.forwardRef<HTMLDivElement, RecentItemsProps>(
  (
    {
      items,
      title = "Recent Items",
      itemRenderer,
      onItemClick,
      onViewAll,
      emptyMessage = "No recent items",
      maxItems = 5,
      showActions = true,
      className,
      ...props
    },
    ref
  ) => {
    const displayItems = React.useMemo(() => {
      return items.slice(0, maxItems);
    }, [items, maxItems]);

    return (
      <Card ref={ref} className={cn("flex flex-col", className)} {...props}>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-base font-semibold">{title}</CardTitle>
          {onViewAll && (
            <Button variant="ghost" size="sm" onClick={onViewAll} className="h-8">
              View All
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </CardHeader>
        <CardContent className="flex-1">
          {displayItems.length === 0 ? (
            <div className="text-center py-8 text-sm text-muted-foreground">{emptyMessage}</div>
          ) : (
            <div className="space-y-1">
              {displayItems.map((item) => (
                <div key={item.id}>
                  {itemRenderer ? (
                    <div onClick={onItemClick ? () => onItemClick(item) : undefined}>
                      {itemRenderer(item)}
                    </div>
                  ) : (
                    <DefaultItemRenderer
                      item={item}
                      onClick={onItemClick ? () => onItemClick(item) : undefined}
                    />
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    );
  }
);

RecentItems.displayName = "RecentItems";

