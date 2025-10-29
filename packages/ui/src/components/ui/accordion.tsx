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
  ({ className, value, ...props }, ref) => (
    <div ref={ref} className={cn("border-b border-border", className)} {...props} />
  )
);
AccordionItem.displayName = "AccordionItem";

    const accordionVariants = {
  default: "hover:bg-accent/20",
  ghost: "hover:bg-transparent",
  contained: "bg-card hover:bg-accent/20",
  flat: "hover:bg-muted/30",
  divider: "border-l-4 border-l-primary hover:bg-accent/20",
};

interface AccordionTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  icon?: LucideIcon;
  subHeader?: string;
}

const AccordionTrigger = React.forwardRef<HTMLButtonElement, AccordionTriggerProps>(
  ({ className, children, value, icon: Icon, subHeader, onClick, ...props }, ref) => {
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
        className={cn(
          "flex flex-1 items-center gap-2 py-3 px-2 font-medium text-foreground transition-all w-full",
          variantClass,
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {/* Left indicator */}
        {isLeft && renderIndicator()}

        {/* Icon */}
        {iconComponent}

        {/* Content */}
        <div className="flex-1 text-left">
          <div>{children}</div>
          {subHeader && <div className="text-xs text-muted-foreground font-normal mt-0.5">{subHeader}</div>}
        </div>

        {/* Right indicator */}
        {!isLeft && renderIndicator()}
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
    if (!context) {
      throw new Error("AccordionContent must be used within an Accordion");
    }

    const isOpen = context.type === "single"
      ? context.value === value
      : Array.isArray(context.value) && context.value.includes(value);

    if (!isOpen) return null;

    return (
      <div
        ref={ref}
        className="overflow-hidden text-sm text-foreground transition-all animate-in slide-in-from-top-2"
        {...props}
      >
        <div className={cn("pb-4 pt-0", className)}>{children}</div>
      </div>
    );
  }
);
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };