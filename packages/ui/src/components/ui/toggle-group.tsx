import * as React from "react";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { toggleVariants } from "@/components/ui/toggle";

interface ToggleGroupContextValue {
  type: "single" | "multiple";
  value: string | string[] | undefined;
  onValueChange: (value: string | string[] | undefined) => void;
  disabled?: boolean;
  variant?: VariantProps<typeof toggleVariants>["variant"];
  size?: VariantProps<typeof toggleVariants>["size"];
  showIndicator?: boolean;
}

const ToggleGroupContext = React.createContext<ToggleGroupContextValue | undefined>(undefined);

interface ToggleGroupProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof toggleVariants> {
  type?: "single" | "multiple";
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[] | undefined) => void;
  disabled?: boolean;
  showIndicator?: boolean;
}

const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  ({ className, type = "single", value, defaultValue, onValueChange, disabled, variant, size, showIndicator = false, ...props }, ref) => {
    const [internalValue, setInternalValue] = React.useState(defaultValue);
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;
    const groupRef = React.useRef<HTMLDivElement>(null);
    const [indicatorStyle, setIndicatorStyle] = React.useState<React.CSSProperties>({});
    const [showIndicatorElement, setShowIndicatorElement] = React.useState(false);

    // Combine refs
    const combinedRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
        }
        groupRef.current = node;
      },
      [ref]
    );

    // Calculate indicator position for single selection mode
    const updateIndicatorPosition = React.useCallback(() => {
      if (!showIndicator || type !== "single" || !groupRef.current || !currentValue || typeof currentValue !== "string") {
        setShowIndicatorElement(false);
        return;
      }

      const activeItem = groupRef.current.querySelector(`[data-state="on"]`) as HTMLElement;
      if (!activeItem) {
        setShowIndicatorElement(false);
        return;
      }

      setIndicatorStyle({
        left: `${activeItem.offsetLeft}px`,
        top: `${activeItem.offsetTop}px`,
        width: `${activeItem.offsetWidth}px`,
        height: `${activeItem.offsetHeight}px`,
      });

      setShowIndicatorElement(true);
    }, [showIndicator, type, currentValue]);

    React.useEffect(() => {
      if (!showIndicator) return;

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

      if (groupRef.current) {
        resizeObserver.observe(groupRef.current);
        mutationObserver.observe(groupRef.current, {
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
    }, [showIndicator, updateIndicatorPosition]);

    const handleValueChange = (newValue: string | string[] | undefined) => {
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onValueChange?.(newValue);
    };

    return (
      <ToggleGroupContext.Provider value={{ type, value: currentValue, onValueChange: handleValueChange, disabled, variant, size, showIndicator }}>
        <div
          ref={combinedRef}
          role="group"
          className={cn(
            "inline-flex rounded-md",
            showIndicator && "sliding-indicator-container",
            className
          )}
          {...props}
        >
          {showIndicator && showIndicatorElement && type === "single" && (
            <div
              className="sliding-indicator bg-accent rounded-md"
              style={indicatorStyle}
        />
          )}
          {props.children}
        </div>
      </ToggleGroupContext.Provider>
    );
  }
);

ToggleGroup.displayName = "ToggleGroup";

interface ToggleGroupItemProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof toggleVariants> {
  value: string;
}

const ToggleGroupItem = React.forwardRef<HTMLButtonElement, ToggleGroupItemProps>(
  ({ className, variant, size, value, onClick, ...props }, ref) => {
    const context = React.useContext(ToggleGroupContext);
    if (!context) {
      throw new Error("ToggleGroupItem must be used within a ToggleGroup");
    }

    const isSelected = context.type === "single"
      ? context.value === value
      : Array.isArray(context.value) && context.value.includes(value);

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (context.disabled) return;

      let newValue: string | string[] | undefined;

      if (context.type === "single") {
        newValue = isSelected ? undefined : value;
      } else {
        const currentValues = Array.isArray(context.value) ? context.value : [];
        newValue = isSelected
          ? currentValues.filter(v => v !== value)
          : [...currentValues, value];
      }

      context.onValueChange(newValue);
      onClick?.(event);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={isSelected}
        data-state={isSelected ? "on" : "off"}
        disabled={context.disabled}
        className={cn(
          toggleVariants({
            variant: context.variant || variant,
            size: context.size || size,
          }),
          "min-w-0 shrink-0 rounded-none shadow-none first:rounded-l-md last:rounded-r-md focus:z-10 data-[variant=outline]:border-l-0 data-[variant=outline]:first:border-l",
          context.showIndicator && "sliding-indicator-target",
          className
        )}
        onClick={handleClick}
        {...props}
      />
    );
  }
);

ToggleGroupItem.displayName = "ToggleGroupItem";

export { ToggleGroup, ToggleGroupItem };