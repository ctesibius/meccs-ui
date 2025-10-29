import * as React from "react";
import { useState, createContext, useContext } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

interface TabsContextValue {
  value: string;
  onValueChange: (value: string) => void;
  variant?: "default" | "underline" | "enclosed" | "soft" | "solid" | "line" | "boxed" | "segmented";
  size?: "sm" | "default" | "lg";
}

const TabsContext = createContext<TabsContextValue | undefined>(undefined);

// Variant system for TabsList
const tabsListVariants = cva(
  "inline-flex items-center justify-center",
  {
    variants: {
      variant: {
        default: "bg-muted p-1 text-muted-foreground rounded-lg",
        underline: "border-b border-border gap-4",
        enclosed: "gap-2",
        soft: "gap-1 p-1",
        solid: "bg-muted/50 p-1 rounded-lg gap-1",
        line: "border-b border-border gap-4",
        boxed: "gap-2 p-2 bg-card border border-border rounded-lg",
        segmented: "bg-muted p-0.5 rounded-lg gap-0.5"
      },
      size: {
        sm: "text-xs h-8",
        default: "text-sm h-10",
        lg: "text-base h-12"
      },
      orientation: {
        horizontal: "flex-row w-full",
        vertical: "flex-col h-full"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      orientation: "horizontal"
    }
  }
);

// Variant system for TabsTrigger
const tabsTriggerVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
        underline: "data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none pb-3",
        enclosed: "border border-transparent data-[state=active]:border-border data-[state=active]:bg-background rounded-md",
        soft: "data-[state=active]:bg-muted/50 data-[state=active]:text-foreground rounded-md",
        solid: "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground rounded-md",
        line: "border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none",
        boxed: "border border-border data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary rounded-md",
        segmented: "data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md"
      },
      size: {
        sm: "text-xs px-2",
        default: "text-sm px-3",
        lg: "text-base px-4"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);

interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  variant?: "default" | "underline" | "enclosed" | "soft" | "solid" | "line" | "boxed" | "segmented";
  size?: "sm" | "default" | "lg";
}

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ className, value, defaultValue, onValueChange, variant = "default", size = "default", ...props }, ref) => {
    const [internalValue, setInternalValue] = useState(defaultValue || "");
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const handleValueChange = (newValue: string) => {
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onValueChange?.(newValue);
    };

    return (
      <TabsContext.Provider value={{ value: currentValue, onValueChange: handleValueChange, variant, size }}>
        <div ref={ref} className={cn("", className)} {...props} />
      </TabsContext.Provider>
    );
  }
);
Tabs.displayName = "Tabs";

interface TabsListProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof tabsListVariants> {
  orientation?: "horizontal" | "vertical";
}

const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  ({ className, variant, size, orientation = "horizontal", ...props }, ref) => {
    const context = useContext(TabsContext);
    const appliedVariant = variant || context?.variant || "default";
    const appliedSize = size || context?.size || "default";

    return (
      <div
        ref={ref}
        role="tablist"
        className={cn(
          tabsListVariants({ variant: appliedVariant, size: appliedSize, orientation }),
          className
        )}
        {...props}
      />
    );
  }
);
TabsList.displayName = "TabsList";

interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  icon?: React.ReactNode;
  badge?: number | string;
  variant?: "default" | "underline" | "enclosed" | "soft" | "solid" | "line" | "boxed" | "segmented";
  size?: "sm" | "default" | "lg";
}

const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  ({ className, value, onClick, icon, badge, variant, size, ...props }, ref) => {
    const context = useContext(TabsContext);
    if (!context) {
      throw new Error("TabsTrigger must be used within a Tabs");
    }

    const isActive = context.value === value;
    const appliedVariant = variant || context?.variant || "default";
    const appliedSize = size || context?.size || "default";

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      context.onValueChange(value);
      onClick?.(event);
    };

    return (
      <button
        ref={ref}
        type="button"
        role="tab"
        aria-selected={isActive}
        data-state={isActive ? "active" : "inactive"}
        className={cn(
          tabsTriggerVariants({ variant: appliedVariant, size: appliedSize }),
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {icon && <span className="flex-shrink-0">{icon}</span>}
        <span>{props.children}</span>
        {badge && (
          <span className="ml-1 px-1.5 py-0.5 text-xs font-medium bg-primary text-primary-foreground rounded-full">
            {badge}
          </span>
        )}
      </button>
    );
  }
);
TabsTrigger.displayName = "TabsTrigger";

interface TabsContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  ({ className, value, ...props }, ref) => {
    const context = useContext(TabsContext);
    if (!context) {
      throw new Error("TabsContent must be used within a Tabs");
    }

    if (context.value !== value) return null;

    return (
      <div
        ref={ref}
        role="tabpanel"
        tabIndex={0}
        className={cn(
          "mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className
        )}
        {...props}
      />
    );
  }
);
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };
