import * as React from "react";
import { useState, createContext, useContext } from "react";
import { ChevronDown, ChevronRight, Plus, Minus, LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface AccordionContextValue {
  type: "single" | "multiple";
  value: string | string[];
  onValueChange: (value: string | string[]) => void;
  collapsible: boolean;
  variant?: keyof typeof accordionVariants;
  indicatorType?: "chevron" | "plus-minus";
  indicatorPosition?: "left" | "right";
  showIcon?: boolean;
  multiLayer?: boolean;
}

const AccordionContext = createContext<AccordionContextValue | undefined>(undefined);

interface TreeContextValue {
  level: number;
  parentValue?: string;
  isParentExpanded: boolean;
}

const TreeContext = createContext<TreeContextValue | undefined>(undefined);

const accordionVariants = {
  default: "hover:bg-accent/20",
  ghost: "hover:bg-transparent",
  contained: "bg-card hover:bg-accent/20",
  flat: "hover:bg-muted/30",
  divider: "border-l-4 border-l-primary hover:bg-accent/20",
  tree: "hover:bg-accent/20",
} as const;

const TREE_INDENT_BASE = 36; // px padding for level 1 children
const TREE_INDENT_INCREMENT = 24; // additional padding per nested level

interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  type?: "single" | "multiple";
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  collapsible?: boolean;
  variant?: keyof typeof accordionVariants;
  indicatorType?: "chevron" | "plus-minus";
  indicatorPosition?: "left" | "right";
  showIcon?: boolean;
  multiLayer?: boolean;
}

const Accordion = React.forwardRef<HTMLDivElement, AccordionProps>(
  ({ className, type = "single", value, defaultValue, onValueChange, collapsible = true, variant = "default", indicatorType = "chevron", indicatorPosition = "right", showIcon = false, multiLayer = false, ...props }, ref) => {
    const [internalValue, setInternalValue] = useState(defaultValue || (type === "single" ? "" : []));
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const handleValueChange = (newValue: string | string[]) => {
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onValueChange?.(newValue);
    };

    return (
      <AccordionContext.Provider value={{ type, value: currentValue, onValueChange: handleValueChange, collapsible, variant, indicatorType, indicatorPosition, showIcon, multiLayer }}>
        <div ref={ref} className={cn("", className)} {...props} />
      </AccordionContext.Provider>
    );
  }
);
Accordion.displayName = "Accordion";

interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, value, ...props }, ref) => {
    const context = useContext(AccordionContext);
    const treeContext = useContext(TreeContext);

    const isTreeVariant = context?.variant === "tree";
    const isNested = treeContext !== undefined && treeContext.level > 0;

    // No default borders - users can add borders via className if needed
    // For example: className="border-b border-border" for separators
    return (
      <div
        ref={ref}
        className={cn(
          className
        )}
        {...props}
      />
    );
  }
);
AccordionItem.displayName = "AccordionItem";

interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  icon?: LucideIcon;
  subHeader?: string;
  hideIndicator?: boolean;
}

const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ className, children, value, icon: Icon, subHeader, hideIndicator = false, onClick, ...props }, ref) => {
    const context = useContext(AccordionContext);
    if (!context) {
      throw new Error("AccordionTrigger must be used within an Accordion");
    }

    const isOpen = context.type === "single"
      ? context.value === value
      : Array.isArray(context.value) && context.value.includes(value);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      let newValue: string | string[];

      if (context.type === "single") {
        // If it's open, close it (only if collapsible is true)
        if (isOpen) {
          newValue = context.collapsible ? "" : context.value; // Don't change if not collapsible
        } else {
          newValue = value;
        }
      } else {
        const currentValues = Array.isArray(context.value) ? context.value : [];
        if (isOpen && !context.collapsible) {
          // In multiple mode, if not collapsible and it's open, don't do anything
          newValue = context.value;
        } else {
          newValue = isOpen
            ? currentValues.filter(v => v !== value)
            : [...currentValues, value];
        }
      }

      // Only call onValueChange if the value actually changed
      const valuesEqual = context.type === "single"
        ? newValue === context.value
        : Array.isArray(newValue) && Array.isArray(context.value)
          ? newValue.length === context.value.length && newValue.every(v => context.value.includes(v))
          : false;

      if (!valuesEqual) {
        context.onValueChange(newValue);
      }
      onClick?.(event);
    };

    const variantClass = accordionVariants[context.variant || "default"];
    const showIcon = context.showIcon || false;
    const iconComponent = showIcon && Icon ? <Icon className="h-4 w-4 text-muted-foreground" /> : null;

    // For tree variant, add styling for nested items (like template planner pattern)
    const isTreeVariant = context.variant === "tree";
    const treeContext = useContext(TreeContext);
    const isNestedItem = treeContext !== undefined && treeContext.level > 0;

    // Calculate indentation dynamically for infinite levels
    // Base: 36px (pl-9) for level 1, then +24px per additional level
    const currentLevel = treeContext?.level || 0;
    // Ensure all levels > 0 get proper indentation
    const paddingLeft = currentLevel > 0
      ? TREE_INDENT_BASE + (currentLevel - 1) * TREE_INDENT_INCREMENT
      : 0;

    // Calculate connector line position dynamically
    // Level 1: 16px (left-4), then +24px per level
    const connectorLeft = currentLevel > 0
      ? 16 + (currentLevel - 1) * TREE_INDENT_INCREMENT
      : 0;

    // Child items get dynamic indentation via inline style for infinite levels
    // Apply to all nested items regardless of variant
    const treeChildStyle = isNestedItem
      ? { paddingLeft: `${paddingLeft}px` }
      : {};

    const treeChildClass = isTreeVariant && isNestedItem
      ? "relative"
      : "";

    // Active state - prominent left bar for active child items (like template planner)
    // Position calculated dynamically for infinite levels
    const treeActiveBar = isTreeVariant && isNestedItem && isOpen
      ? (
          <div
            className="absolute inset-y-0 w-1 rounded-full bg-primary"
            style={{ left: `${Math.max(connectorLeft - 4, 0)}px` }}
            aria-hidden="true"
          />
        )
      : null;

    // Active state styling - child items get blue background, parent items get accent
    const treeActiveClass = isTreeVariant && isNestedItem && isOpen
      ? "bg-primary/10 text-primary"
      : isTreeVariant && !isNestedItem && isOpen
      ? "bg-accent/20"
      : "";

    // Determine indicator component and position
    const renderIndicator = () => {
      const indicatorClass = "h-4 w-4 shrink-0 transition-transform duration-200 text-muted-foreground";

      if (context.indicatorType === "plus-minus") {
        return isOpen ? (
          <Minus className={indicatorClass} />
        ) : (
          <Plus className={indicatorClass} />
        );
      } else {
        // Default chevron
        if (context.indicatorPosition === "left") {
          return <ChevronRight className={indicatorClass} />;
        } else {
          return <ChevronDown className={cn(indicatorClass, isOpen && "rotate-180")} />;
        }
      }
    };

    const isLeft = context.indicatorPosition === "left";

    return (
      <button
        ref={ref}
        type="button"
        aria-expanded={isOpen}
        style={treeChildStyle}
        className={cn(
          "flex flex-1 items-center gap-2 py-2 px-2 font-medium text-foreground transition-all w-full",
          variantClass,
          treeChildClass,
          treeActiveClass,
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {/* Active state bar for nested items (tree variant) */}
        {treeActiveBar}

        {/* Left indicator */}
        {isLeft && !hideIndicator && renderIndicator()}

        {/* Icon */}
        {iconComponent}

        {/* Content */}
        <div className="flex-1 text-left">
          <div>{children}</div>
          {subHeader && <div className="text-xs text-muted-foreground font-normal mt-0.5">{subHeader}</div>}
        </div>

        {/* Right indicator */}
        {!isLeft && !hideIndicator && renderIndicator()}
      </button>
    );
  }
);
AccordionTrigger.displayName = "AccordionTrigger";

interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

const AccordionContent = React.forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, children, value, ...props }, ref) => {
    const context = useContext(AccordionContext);
    const treeContext = useContext(TreeContext);
    if (!context) {
      throw new Error("AccordionContent must be used within an Accordion");
    }

    const isOpen = context.type === "single"
      ? context.value === value
      : Array.isArray(context.value) && context.value.includes(value);

    // For tree variant, provide context to nested items
    const isTreeVariant = context.variant === "tree";
    const nextLevel = treeContext ? treeContext.level + 1 : 1;

    // Calculate indentation for content to match item level (same as trigger)
    const currentLevel = treeContext?.level || 0;
    const contentPaddingLeft = currentLevel > 0
      ? TREE_INDENT_BASE + (currentLevel - 1) * TREE_INDENT_INCREMENT
      : 0;

    const content = (
      <div
        ref={ref}
        className={cn(
          "overflow-hidden text-sm transition-all",
          isOpen && "animate-in slide-in-from-top-2"
        )}
        style={{ paddingLeft: `${contentPaddingLeft}px` }}
        {...props}
      >
        <div className={cn("pb-2 pt-0 px-4 py-2 text-muted-foreground", className)}>
            <TreeContext.Provider value={{ level: nextLevel, parentValue: value, isParentExpanded: isOpen }}>
            {/* Vertical connector line for tree variant only - positioned absolutely to span all children */}
              {/* Position adjusts dynamically for infinite levels */}
            {isTreeVariant && isOpen ? (
                <div className="relative">
                  {(() => {
                    // Calculate connector line position dynamically for infinite levels
                    // Parent's level: 0 = level 1 children (16px), 1 = level 2 children (40px), etc.
                    const parentLevel = treeContext?.level || 0;
                    const connectorLeft = 16 + parentLevel * TREE_INDENT_INCREMENT;
                    return (
                      <div
                        className="absolute inset-y-0 w-px bg-border"
                        style={{ left: `${connectorLeft}px` }}
                        aria-hidden="true"
                      />
                    );
                  })()}
                  <div className="relative">
                    {children}
                  </div>
                </div>
          ) : (
            children
          )}
          </TreeContext.Provider>
        </div>
      </div>
    );

    if (!isOpen) return null;

    return content;
  }
);
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
