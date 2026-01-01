import * as React from "react";
import { useState, createContext, useContext, useEffect, useRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

interface TabsContextValue {
  value: string;
  onValueChange: (value: string) => void;
  variant?: "default" | "underline" | "enclosed" | "soft" | "solid" | "line" | "boxed" | "segmented" | "bar-top" | "bar-bottom" | "bar-left" | "bar-right";
  size?: "sm" | "default" | "lg";
  orientation?: "horizontal" | "vertical";
}

const TabsContext = createContext<TabsContextValue | undefined>(undefined);

// Variant system for TabsList
const tabsListVariants = cva(
  "inline-flex items-center justify-center",
  {
    variants: {
      variant: {
        default: "p-1 rounded-lg",
        underline: "border-b border-border gap-4 data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-r data-[orientation=vertical]:gap-0",
        enclosed: "gap-2",
        soft: "gap-1 p-1",
        solid: "p-1 rounded-lg gap-1",
        line: "border-b border-border gap-4 data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-r data-[orientation=vertical]:gap-0",
        boxed: "gap-2 p-2 rounded-lg",
        segmented: "p-0.5 rounded-lg gap-0.5",
        "bar-top": "gap-4",
        "bar-bottom": "gap-4",
        "bar-left": "gap-0",
        "bar-right": "gap-0"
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
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium ring-offset-background transition-all duration-200 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "data-[state=active]:bg-muted data-[state=active]:text-foreground data-[state=active]:shadow-sm",
        underline: "data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none pb-3 data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-r-2 data-[orientation=vertical]:pb-0 data-[orientation=vertical]:pr-3 data-[orientation=vertical]:mr-3",
        enclosed: "border border-transparent data-[state=active]:border-border data-[state=active]:bg-muted rounded-md",
        soft: "data-[state=active]:bg-muted/50 data-[state=active]:text-foreground rounded-md",
        solid: [
          "border border-transparent rounded-md",
          "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary",
          "data-[state=active]:bg-gradient-to-b data-[state=active]:from-white/15 data-[state=active]:to-transparent",
          "data-[state=active]:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
        ],
        line: "border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:text-primary rounded-none data-[orientation=vertical]:border-b-0 data-[orientation=vertical]:border-r-2 data-[orientation=vertical]:pb-0 data-[orientation=vertical]:pr-3 data-[orientation=vertical]:mr-3",
        boxed: [
          "border border-border rounded-md",
          "data-[state=active]:bg-primary data-[state=active]:text-primary-foreground data-[state=active]:border-primary",
          "data-[state=active]:bg-gradient-to-b data-[state=active]:from-white/15 data-[state=active]:to-transparent",
          "data-[state=active]:shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_1px_1px_0_rgba(0,0,0,0.075)]",
        ],
        segmented: "data-[state=active]:bg-muted data-[state=active]:shadow-sm rounded-md",
        "bar-top": "data-[state=active]:text-primary",
        "bar-bottom": "data-[state=active]:text-primary",
        "bar-left": "data-[state=active]:text-primary",
        "bar-right": "data-[state=active]:text-primary"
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
  variant?: "default" | "underline" | "enclosed" | "soft" | "solid" | "line" | "boxed" | "segmented" | "bar-top" | "bar-bottom" | "bar-left" | "bar-right";
  size?: "sm" | "default" | "lg";
  orientation?: "horizontal" | "vertical";
}

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(
  ({ className, value, defaultValue, onValueChange, variant = "default", size = "default", orientation = "horizontal", ...props }, ref) => {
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
      <TabsContext.Provider value={{ value: currentValue, onValueChange: handleValueChange, variant, size, orientation }}>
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
  ({ className, variant, size, orientation, children, ...props }, ref) => {
    const context = useContext(TabsContext);
    const appliedVariant = variant || context?.variant || "default";
    const appliedSize = size || context?.size || "default";
    const appliedOrientation = orientation || context?.orientation || "horizontal";
    const listRef = useRef<HTMLDivElement>(null);
    const [indicatorStyle, setIndicatorStyle] = useState<React.CSSProperties>({});
    const [showIndicator, setShowIndicator] = useState(false);

    // Variants that support sliding indicator animation
    const animatedVariants: Array<typeof appliedVariant> = ["default", "solid", "segmented", "soft", "underline", "enclosed", "bar-top", "bar-bottom", "bar-left", "bar-right"];

    // Calculate indicator position
    const updateIndicatorPosition = React.useCallback(() => {
      if (!listRef.current || !context?.value || !animatedVariants.includes(appliedVariant)) {
        setShowIndicator(false);
        return;
      }

      const activeTab = listRef.current.querySelector(`[data-state="active"]`) as HTMLElement;
      if (!activeTab) {
        setShowIndicator(false);
        return;
      }

      // Use offsetLeft/offsetTop for relative positioning within the container
      // This accounts for padding and other layout properties
      if (appliedOrientation === "horizontal") {
        // For underline variant, indicator should be at the bottom
        if (appliedVariant === "underline") {
          setIndicatorStyle({
            left: `${activeTab.offsetLeft}px`,
            top: `${activeTab.offsetTop + activeTab.offsetHeight}px`,
            width: `${activeTab.offsetWidth}px`,
            height: `2px`,
            marginTop: `-2px`,
          });
        } else if (appliedVariant === "bar-top") {
        setIndicatorStyle({
          left: `${activeTab.offsetLeft}px`,
          top: `${activeTab.offsetTop}px`,
          width: `${activeTab.offsetWidth}px`,
            height: `3px`,
          });
        } else if (appliedVariant === "bar-bottom") {
          setIndicatorStyle({
            left: `${activeTab.offsetLeft}px`,
            top: `${activeTab.offsetTop + activeTab.offsetHeight}px`,
            width: `${activeTab.offsetWidth}px`,
            height: `3px`,
            marginTop: `-3px`,
        });
      } else {
        setIndicatorStyle({
          left: `${activeTab.offsetLeft}px`,
          top: `${activeTab.offsetTop}px`,
          width: `${activeTab.offsetWidth}px`,
          height: `${activeTab.offsetHeight}px`,
        });
        }
      } else {
        // For vertical orientation
        if (appliedVariant === "bar-left") {
          setIndicatorStyle({
            left: `${activeTab.offsetLeft}px`,
            top: `${activeTab.offsetTop}px`,
            width: `3px`,
            height: `${activeTab.offsetHeight}px`,
          });
        } else if (appliedVariant === "bar-right") {
          setIndicatorStyle({
            left: `${activeTab.offsetLeft + activeTab.offsetWidth}px`,
            top: `${activeTab.offsetTop}px`,
            width: `3px`,
            height: `${activeTab.offsetHeight}px`,
            marginLeft: `-3px`,
          });
        } else {
          setIndicatorStyle({
            left: `${activeTab.offsetLeft}px`,
            top: `${activeTab.offsetTop}px`,
            width: `${activeTab.offsetWidth}px`,
            height: `${activeTab.offsetHeight}px`,
          });
        }
      }

      setShowIndicator(true);
    }, [context?.value, appliedVariant, appliedOrientation]);

    useEffect(() => {
      // Use double requestAnimationFrame to ensure DOM is fully updated
      const rafId = requestAnimationFrame(() => {
        requestAnimationFrame(updateIndicatorPosition);
      });

      // Handle window resize and mutations
      const resizeObserver = new ResizeObserver(() => {
        requestAnimationFrame(() => {
          requestAnimationFrame(updateIndicatorPosition);
        });
      });

      const mutationObserver = new MutationObserver(() => {
        requestAnimationFrame(() => {
          requestAnimationFrame(updateIndicatorPosition);
        });
      });

      if (listRef.current) {
        resizeObserver.observe(listRef.current);
        mutationObserver.observe(listRef.current, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['data-state', 'class'],
        });
      }

      return () => {
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        mutationObserver.disconnect();
      };
    }, [updateIndicatorPosition]);

    // Combine refs
    const combinedRef = React.useCallback(
      (node: HTMLDivElement) => {
        listRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref]
    );

    return (
      <div
        ref={combinedRef}
        role="tablist"
        data-orientation={appliedOrientation}
        data-has-indicator={showIndicator ? "true" : "false"}
        data-variant={appliedVariant}
        className={cn(
          tabsListVariants({ variant: appliedVariant, size: appliedSize, orientation: appliedOrientation }),
          "sliding-indicator-container",
          className
        )}
        {...props}
      >
        {showIndicator && (
          <div
            className={cn(
              "sliding-indicator rounded-md",
              appliedVariant === "default" && "bg-muted shadow-sm",
              appliedVariant === "solid" && "bg-primary",
              appliedVariant === "segmented" && "bg-muted shadow-sm",
              appliedVariant === "soft" && "bg-muted/50",
              appliedVariant === "underline" && "bg-transparent border-b-2 border-primary rounded-none h-[2px]",
              appliedVariant === "enclosed" && "bg-muted border border-border shadow-sm rounded-md",
              appliedVariant === "bar-top" && "bg-primary h-[3px] rounded-none",
              appliedVariant === "bar-bottom" && "bg-primary h-[3px] rounded-none",
              appliedVariant === "bar-left" && "bg-primary w-[3px] rounded-none",
              appliedVariant === "bar-right" && "bg-primary w-[3px] rounded-none"
            )}
            style={indicatorStyle}
            aria-hidden="true"
          />
        )}
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child)) {
            return React.cloneElement(child, {
              ...child.props,
              className: cn(child.props.className, "sliding-indicator-target"),
            } as any);
          }
          return child;
        })}
      </div>
    );
  }
);
TabsList.displayName = "TabsList";

interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  icon?: React.ReactNode;
  badge?: number | string;
  variant?: "default" | "underline" | "enclosed" | "soft" | "solid" | "line" | "boxed" | "segmented" | "bar-top" | "bar-bottom" | "bar-left" | "bar-right";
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
    const orientation = context?.orientation || "horizontal";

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
        data-orientation={orientation}
        data-variant={appliedVariant}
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

    const orientation = context?.orientation || "horizontal";

    return (
      <div
        ref={ref}
        role="tabpanel"
        tabIndex={0}
        data-orientation={orientation}
        className={cn(
          "ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          "transition-all duration-200 ease-in-out",
          orientation === "vertical" ? "ml-4" : "mt-2",
          className
        )}
        {...props}
      />
    );
  }
);
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };
