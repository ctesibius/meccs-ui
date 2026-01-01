import * as React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

export interface TabItem {
  label: string | React.ReactNode;
  value: string;
  content?: React.ReactNode;
}

export interface TabsBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Tab style variant
   * @default "default"
   */
  variant?: "default" | "underline" | "enclosed" | "soft" | "solid" | "line" | "boxed" | "segmented" | "bar-top" | "bar-bottom" | "bar-left" | "bar-right";

  /**
   * Array of tab items with label, value, and optional content
   */
  tabs: TabItem[];

  /**
   * Default active tab value
   */
  defaultValue?: string;

  /**
   * Callback when tab changes
   */
  onValueChange?: (value: string) => void;

  /**
   * Tab orientation
   * @default "horizontal"
   */
  orientation?: "horizontal" | "vertical";

  /**
   * Tab size
   * @default "default"
   */
  size?: "sm" | "default" | "lg";

  /**
   * Additional CSS classes
   */
  className?: string;
}

/**
 * TabsBlock - A reusable block component for displaying tabs with customizable variants.
 *
 * This component wraps the Tabs component and provides a simple API for configuring
 * tabs with different visual styles. It supports all 12 tab variants available in
 * the Tabs component.
 *
 * @example
 * ```tsx
 * <TabsBlock
 *   variant="underline"
 *   tabs={[
 *     { label: "Tab 1", value: "tab1", content: <div>Content 1</div> },
 *     { label: "Tab 2", value: "tab2", content: <div>Content 2</div> },
 *   ]}
 *   defaultValue="tab1"
 * />
 * ```
 */
export const TabsBlock = React.forwardRef<HTMLDivElement, TabsBlockProps>(
  (
    {
      variant = "default",
      tabs,
      defaultValue,
      onValueChange,
      orientation = "horizontal",
      size = "default",
      className,
      ...props
    },
    ref
  ) => {
    // Use first tab as default if no defaultValue provided
    const defaultTabValue = defaultValue || (tabs.length > 0 ? tabs[0].value : "");

    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <Tabs
          defaultValue={defaultTabValue}
          onValueChange={onValueChange}
          variant={variant}
          size={size}
          orientation={orientation}
          className="w-full"
        >
          <TabsList className={orientation === "vertical" ? "flex-col h-full" : ""}>
            {tabs.map((tab) => (
              <TabsTrigger key={tab.value} value={tab.value}>
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>
          {tabs.map((tab) => (
            tab.content && (
              <TabsContent key={tab.value} value={tab.value} className="mt-2">
                {tab.content}
              </TabsContent>
            )
          ))}
        </Tabs>
      </div>
    );
  }
);

TabsBlock.displayName = "TabsBlock";

