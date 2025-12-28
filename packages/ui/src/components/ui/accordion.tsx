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

interface AccordionItemContextValue {
  value: string;
  hasChildren?: boolean;
  hasAccordionContent?: boolean;
}

const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

interface TreeContextValue {
  level: number;
  parentValue?: string;
  isParentExpanded: boolean;
}

const TreeContext = createContext<TreeContextValue | undefined>(undefined);

const accordionVariants = {
  default: "hover:bg-muted/30",
  ghost: "hover:bg-transparent",
  contained: "bg-card hover:bg-accent/20",
  flat: "hover:bg-muted/30",
  divider: "border-l-4 border-l-primary hover:bg-accent/20",
  tree: "", // Hover background handled separately for tree variant to align with left border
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

// Helper function to check if children contain an Accordion component
// Must be defined after Accordion component
const hasNestedAccordion = (children: React.ReactNode): boolean => {
  if (!children) return false;

  const checkNode = (node: React.ReactNode): boolean => {
    if (!node) return false;

    if (React.isValidElement(node)) {
      // Check if it's the Accordion component by comparing the component itself
      if (node.type === Accordion) {
        return true;
      }

      // Check if it's an Accordion by displayName or name
      if (node.type && typeof node.type === 'function') {
        const componentName = (node.type as any).displayName || (node.type as any).name;
        if (componentName === 'Accordion') return true;
      }

      // Check children recursively
      if (node.props && node.props.children) {
        return checkNode(node.props.children);
      }
    }

    if (Array.isArray(node)) {
      return node.some(checkNode);
    }

    return false;
  };

  return checkNode(children);
};

interface AccordionItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  ({ className, value, children, ...props }, ref) => {
    const context = useContext(AccordionContext);
    const treeContext = useContext(TreeContext);

    const isTreeVariant = context?.variant === "tree";
    const isNested = treeContext !== undefined && treeContext.level > 0;

    // Check if this item has nested accordions by examining AccordionContent children
    // We'll set this in AccordionContent and update via context
    const [hasChildren, setHasChildren] = React.useState<boolean | undefined>(undefined);

    // Check if AccordionContent exists in children (to distinguish leaf nodes from items with content)
    const hasAccordionContent = React.Children.toArray(children).some(
      (child) => React.isValidElement(child) && child.type === AccordionContent
    );

    // No default borders - users can add borders via className if needed
    // For example: className="border-b border-border" for separators
    return (
      <AccordionItemContext.Provider value={{ value, hasChildren, hasAccordionContent }}>
        <div
          ref={ref}
          className={cn(
            className
          )}
          {...props}
        >
          {React.Children.map(children, (child) => {
            if (React.isValidElement(child) && child.type === AccordionContent) {
              // Clone AccordionContent and pass setHasChildren
              return React.cloneElement(child as React.ReactElement<any>, {
                onHasChildrenChange: setHasChildren,
              });
            }
            return child;
          })}
        </div>
      </AccordionItemContext.Provider>
    );
  }
);
AccordionItem.displayName = "AccordionItem";

interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value?: string;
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
    const itemContext = useContext(AccordionItemContext);
    const resolvedValue = value ?? itemContext?.value;

    if (resolvedValue === undefined) {
      throw new Error("AccordionTrigger must have a value or be used within an AccordionItem that provides one");
    }

    // Auto-hide indicator if item has no children (unless explicitly set)
    // Show indicator if AccordionContent exists (hasAccordionContent === true)
    // Hide indicator if:
    // 1. explicitly hidden via prop, OR
    // 2. no AccordionContent exists (hasAccordionContent === false = leaf node), OR
    // 3. AccordionContent exists but detected no nested accordions (hasChildren === false)
    const shouldHideIndicator = hideIndicator ||
      !itemContext?.hasAccordionContent ||
      (itemContext?.hasAccordionContent && itemContext?.hasChildren === false);

    const isOpen = context.type === "single"
      ? context.value === resolvedValue
      : Array.isArray(context.value) && context.value.includes(resolvedValue);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      let newValue: string | string[];

      if (context.type === "single") {
        // If it's open, close it (only if collapsible is true)
        if (isOpen) {
          newValue = context.collapsible ? "" : context.value; // Don't change if not collapsible
        } else {
          newValue = resolvedValue;
        }
      } else {
        const currentValues = Array.isArray(context.value) ? context.value : [];
        if (isOpen && !context.collapsible) {
          // In multiple mode, if not collapsible and it's open, don't do anything
          newValue = context.value;
        } else {
          newValue = isOpen
            ? currentValues.filter(v => v !== resolvedValue)
            : [...currentValues, resolvedValue];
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
    // Only apply indentation for tree variant or if explicitly nested
    // For default variant, nested accordions should have minimal/no indentation
    const paddingLeft = (isTreeVariant && currentLevel > 0)
      ? TREE_INDENT_BASE + (currentLevel - 1) * TREE_INDENT_INCREMENT
      : 0;

    // Calculate connector line position dynamically
    // Level 1: 16px (left-4), then +24px per level
    const connectorLeft = (isTreeVariant && currentLevel > 0)
      ? 16 + (currentLevel - 1) * TREE_INDENT_INCREMENT
      : 0;

    // Child items get dynamic indentation via inline style for infinite levels
    // Only apply indentation for tree variant
    const treeChildStyle = (isTreeVariant && isNestedItem)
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
            className="absolute inset-y-0 w-1 rounded-full bg-primary z-10"
            style={{ left: `${Math.max(connectorLeft - 2, 0)}px` }}
            aria-hidden="true"
          />
        )
      : null;

    // Hover state bar - removed (only background hover effect remains)
    const treeHoverBar = null;

    // Active state background - starts at the active bar position, not from the left edge
    const treeActiveBackground = isTreeVariant && isNestedItem && isOpen
      ? (
          <div
            className="absolute inset-y-0 bg-primary/10"
            style={{
              left: `${Math.max(connectorLeft, 0)}px`,
              right: 0
            }}
            aria-hidden="true"
          />
        )
      : null;

    // Hover state background for tree variant
    // For nested items: starts at the tree vertical line position (connectorLeft)
    // For parent items: starts from left edge (normal hover)
    const treeHoverBackground = isTreeVariant
      ? (
          <div
            className="absolute inset-y-0 bg-muted/30 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
            style={{
              left: isNestedItem ? `${Math.max(connectorLeft, 0)}px` : '0px',
              right: 0
            }}
            aria-hidden="true"
          />
        )
      : null;

    // Active state styling - child items get primary text color, parent items get accent background
    const treeActiveClass = isTreeVariant && isNestedItem && isOpen
      ? "text-primary"
      : isTreeVariant && !isNestedItem && isOpen
      ? "bg-muted"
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
          "flex flex-1 items-center gap-2 py-2 px-2 font-medium text-foreground transition-all w-full group",
          variantClass,
          treeChildClass,
          treeActiveClass,
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {/* Hover state background - starts at left border for tree variant */}
        {treeHoverBackground}

        {/* Active state background - starts at active bar position */}
        {treeActiveBackground}

        {/* Active state bar for nested items (tree variant) */}
        {treeActiveBar}

        {/* Hover state bar for nested items (tree variant) - muted color, same structure as active */}
        {treeHoverBar}

        {/* Left indicator */}
        {isLeft && !shouldHideIndicator && renderIndicator()}

        {/* Icon */}
        {iconComponent}

        {/* Content */}
        <div className="flex-1 text-left">
          <div>{children}</div>
          {subHeader && <div className="text-xs text-muted-foreground font-normal mt-0.5">{subHeader}</div>}
        </div>

        {/* Right indicator */}
        {!isLeft && !shouldHideIndicator && renderIndicator()}
      </button>
    );
  }
);
AccordionTrigger.displayName = "AccordionTrigger";

interface AccordionContentProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  onHasChildrenChange?: (hasChildren: boolean) => void;
}

const AccordionContent = React.forwardRef<HTMLDivElement, AccordionContentProps>(
  ({ className, children, value, onHasChildrenChange, ...props }, ref) => {
    const context = useContext(AccordionContext);
    const treeContext = useContext(TreeContext);
    const outerRef = React.useRef<HTMLDivElement>(null);
    const innerRef = React.useRef<HTMLDivElement>(null);
    const [maxHeight, setMaxHeight] = React.useState<string>("0px");

    if (!context) {
      throw new Error("AccordionContent must be used within an Accordion");
    }
    const itemContext = useContext(AccordionItemContext);
    const resolvedValue = value ?? itemContext?.value;

    if (resolvedValue === undefined) {
      throw new Error("AccordionContent must have a value or be used within an AccordionItem that provides one");
    }

    // Check if content has nested accordions and notify parent
    const [hasNested, setHasNested] = React.useState<boolean>(false);
    React.useEffect(() => {
      const hasNestedAccordions = hasNestedAccordion(children);
      setHasNested(hasNestedAccordions);
      if (onHasChildrenChange) {
        onHasChildrenChange(hasNestedAccordions);
      }
    }, [children, onHasChildrenChange]);

    const isOpen = context.type === "single"
      ? context.value === resolvedValue
      : Array.isArray(context.value) && context.value.includes(resolvedValue);

    // For tree variant, provide context to nested items
    const isTreeVariant = context.variant === "tree";
    const nextLevel = treeContext ? treeContext.level + 1 : 1;

    // Calculate indentation for content to match item level (same as trigger)
    // Only apply indentation for tree variant
    const currentLevel = treeContext?.level || 0;
    const contentPaddingLeft = (isTreeVariant && currentLevel > 0)
      ? TREE_INDENT_BASE + (currentLevel - 1) * TREE_INDENT_INCREMENT
      : 0;

    // Measure content height and update max-height for smooth animation
    React.useEffect(() => {
      if (innerRef.current) {
        if (isOpen) {
          // First, set a large max-height to allow content to expand and measure properly
          setMaxHeight("9999px");
          // Then measure and set the actual height after a frame
          requestAnimationFrame(() => {
            if (innerRef.current) {
              const height = innerRef.current.scrollHeight;
              setMaxHeight(`${height}px`);
            }
          });
        } else {
          // Set to 0 for smooth collapse
          setMaxHeight("0px");
        }
      }
    }, [isOpen, children]);

    // Combined ref for both internal use and external ref
    const combinedRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        outerRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          (ref as any).current = node;
        }
      },
      [ref]
    );

    return (
      <div
        ref={combinedRef}
        className={cn(
          "overflow-hidden text-sm transition-all duration-200 ease-in-out",
          isOpen
            ? "animate-in slide-in-from-top-2 fade-in"
            : "animate-out slide-out-to-top-2 fade-out"
        )}
        style={{
          paddingLeft: `${contentPaddingLeft}px`,
          maxHeight: maxHeight
        }}
        {...props}
      >
        <div
          ref={innerRef}
          className={cn(
            // Only apply padding when content doesn't contain nested accordions
            // This prevents double padding when nesting accordions (like in sidebar menus)
            !hasNested && "pb-2 pt-0 px-4 py-2",
            "text-muted-foreground",
            className
          )}
        >
              <TreeContext.Provider value={{ level: nextLevel, parentValue: resolvedValue, isParentExpanded: isOpen }}>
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
  }
);
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
