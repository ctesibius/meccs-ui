import * as React from "react";
import { Circle, Star } from "lucide-react";
import { createContext, useContext } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

interface RadioGroupContextValue {
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
  variant?: "animated" | "sliding" | "bordered" | "rating-star" | "bar-left" | "bar-right";
  allowHalf?: boolean;
}

const RadioGroupContext = createContext<RadioGroupContextValue | undefined>(undefined);

interface RadioGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  disabled?: boolean;
  variant?: "animated" | "sliding" | "bordered" | "rating-star" | "bar-left" | "bar-right";
  maxRating?: number; // For rating-star variant, default is 5
  allowHalf?: boolean; // For rating-star variant, allow half-star ratings (e.g., 4.5)
}

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  ({ className, value, defaultValue, onValueChange, disabled, variant = "animated", maxRating = 5, allowHalf = false, children, ...props }, ref) => {
    const [internalValue, setInternalValue] = React.useState(defaultValue || "");
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;
    const groupRef = React.useRef<HTMLDivElement>(null);
    const [indicatorStyle, setIndicatorStyle] = React.useState<React.CSSProperties>({});
    const [showIndicatorElement, setShowIndicatorElement] = React.useState(false);
    const [selectedIndex, setSelectedIndex] = React.useState(0);
    const [totalItems, setTotalItems] = React.useState(0);
    const [itemHeight, setItemHeight] = React.useState<number>(0);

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

    // Calculate indicator position for sliding and bar variants
    const updateIndicatorPosition = React.useCallback(() => {
      const barVariants = ["sliding", "bar-left", "bar-right"];
      if (!barVariants.includes(variant) || !groupRef.current) {
        setShowIndicatorElement(false);
        return;
      }

      // Always calculate totalItems and itemHeight for bar variants (even without currentValue)
      if (variant === "bar-left" || variant === "bar-right") {
        const allInputs = Array.from(groupRef.current.querySelectorAll('input[type="radio"]'));
        const newTotalItems = allInputs.length;
        if (newTotalItems > 0) {
          // Measure actual item height (use first item as reference)
          const firstInput = allInputs[0] as HTMLElement;
          const firstLabel = firstInput.closest('label') as HTMLElement;
          const newItemHeight = firstLabel?.offsetHeight || 0;

          if (newTotalItems !== totalItems || newItemHeight !== itemHeight) {
            setTotalItems(newTotalItems);
            setItemHeight(newItemHeight);
          }
        }
      }

      // For sliding variant, need currentValue
      if (variant === "sliding" && !currentValue) {
        setShowIndicatorElement(false);
        return;
      }

      // For bar variants, calculate selected index if currentValue exists
      if ((variant === "bar-left" || variant === "bar-right")) {
        if (!currentValue) {
          // No selection yet, but we've set totalItems above
          setSelectedIndex(0);
          setShowIndicatorElement(true);
          return;
        }

        const activeItem = groupRef.current.querySelector(`input[value="${currentValue}"]`)?.closest('label') as HTMLElement;
        if (!activeItem) {
          setSelectedIndex(0);
          setShowIndicatorElement(true);
          return;
        }

        const allInputs = Array.from(groupRef.current.querySelectorAll('input[type="radio"]'));
        const index = allInputs.findIndex(input => (input as HTMLInputElement).value === currentValue);
        if (index !== -1) {
          setSelectedIndex(index);
        }
        setShowIndicatorElement(true);
        return;
      }

      // Sliding variant logic (unchanged)
      if (!currentValue) {
        setShowIndicatorElement(false);
        return;
      }

      const activeItem = groupRef.current.querySelector(`input[value="${currentValue}"]`)?.closest('label') as HTMLElement;
      if (!activeItem) {
        setShowIndicatorElement(false);
        return;
      }

      // Sliding variant only (bar variants already handled above)
      setIndicatorStyle({
        left: `${activeItem.offsetLeft}px`,
        top: `${activeItem.offsetTop}px`,
        width: `${activeItem.offsetWidth}px`,
        height: `${activeItem.offsetHeight}px`,
      });

      setShowIndicatorElement(true);
    }, [variant, currentValue, totalItems, itemHeight]);

    // Separate effect to calculate totalItems and itemHeight when children change
    React.useEffect(() => {
      if ((variant === "bar-left" || variant === "bar-right") && groupRef.current) {
        // Use triple requestAnimationFrame to ensure all children are rendered
        const rafId = requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              if (groupRef.current) {
                const allInputs = Array.from(groupRef.current.querySelectorAll('input[type="radio"]'));
                const newTotalItems = allInputs.length;
                if (newTotalItems > 0) {
                  // Measure actual item height (use first item as reference)
                  const firstInput = allInputs[0] as HTMLElement;
                  const firstLabel = firstInput.closest('label') as HTMLElement;
                  const newItemHeight = firstLabel?.offsetHeight || 0;

                  if (newTotalItems !== totalItems || newItemHeight !== itemHeight) {
                    setTotalItems(newTotalItems);
                    setItemHeight(newItemHeight);
                  }
                }
              }
            });
          });
        });
        return () => cancelAnimationFrame(rafId);
      }
    }, [variant, children, totalItems, itemHeight]);

    React.useEffect(() => {
      const barVariants = ["sliding", "bar-left", "bar-right"];
      if (!barVariants.includes(variant)) return;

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
          attributeFilter: ['data-state', 'class', 'checked'],
        });
      }

      return () => {
        cancelAnimationFrame(rafId);
        resizeObserver.disconnect();
        mutationObserver.disconnect();
      };
    }, [variant, updateIndicatorPosition]);

    const handleValueChange = (newValue: string) => {
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onValueChange?.(newValue);
    };

    return (
      <RadioGroupContext.Provider value={{ value: currentValue, onValueChange: handleValueChange, disabled, variant, allowHalf }}>
        <div
          ref={combinedRef}
          role="radiogroup"
          className={cn(
            // Spacing: Uses design tokens
            // gap-2.5 = 0.625rem (spacing-2.5), gap-3 = 0.75rem (spacing-3), gap-0 = 0 (spacing-0)
            variant === "sliding" ? "flex flex-col gap-2.5 w-fit sliding-indicator-container" :
            variant === "bar-left" || variant === "bar-right" ? "relative flex flex-col gap-0 w-fit radio-bar-container" :
            variant === "bordered" ? "flex flex-col gap-3 w-fit" :
            variant === "rating-star" ? "radio-wrapper-rating" : "flex flex-col gap-2.5 w-fit",
            className
          )}
          style={
            variant === "bar-left" || variant === "bar-right"
              ? ({
                  "--total-radio": totalItems,
                  "--item-height": itemHeight > 0 ? `${itemHeight}px` : undefined,
                } as React.CSSProperties)
              : undefined
          }
          data-variant={variant === "bar-left" || variant === "bar-right" ? variant : undefined}
          {...props}
        >
          {/* Flowing glider container for bar variants */}
          {(variant === "bar-left" || variant === "bar-right") && totalItems > 0 && itemHeight > 0 && (
            <div className="radio-bar-glider-container">
              <div
                className="radio-bar-glider"
                style={{
                  height: `${itemHeight}px`,
                  transform: `translateY(${selectedIndex * itemHeight}px)`,
                }}
              />
            </div>
          )}
          {/* Sliding indicator for sliding variant */}
          {variant === "sliding" && showIndicatorElement && (
            <div
              className="sliding-indicator bg-primary rounded-md"
              style={indicatorStyle}
            />
          )}
          {variant === "rating-star" ? (
            // Render stars in reverse order (5 to 1, or with half-stars if allowHalf)
            allowHalf
              ? Array.from({ length: maxRating * 2 }, (_, i) => {
                  const starValue = ((maxRating * 2 - i) / 2).toString();
                  return (
                    <RadioGroupItem key={starValue} value={starValue} data-half={i % 2 === 1}>
                      <Star className="h-6 w-6" />
                    </RadioGroupItem>
                  );
                })
              : Array.from({ length: maxRating }, (_, i) => {
                  const starValue = (maxRating - i).toString();
                  return (
                    <RadioGroupItem key={starValue} value={starValue}>
                      <Star className="h-6 w-6" />
                    </RadioGroupItem>
                  );
                })
          ) : (
            children
          )}
        </div>
      </RadioGroupContext.Provider>
    );
  }
);
RadioGroup.displayName = "RadioGroup";

interface RadioGroupItemProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  value: string;
  children?: React.ReactNode;
}

const RadioGroupItem = React.forwardRef<HTMLInputElement, RadioGroupItemProps>(
  ({ className, value, children, ...props }, ref) => {
    const context = useContext(RadioGroupContext);
    if (!context) {
      throw new Error("RadioGroupItem must be used within a RadioGroup");
    }

    const isSelected = context.value === value;
    const isDisabled = context.disabled || props.disabled;
    const variant = context.variant || "animated";

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (!isDisabled) {
        context.onValueChange(value);
      }
      props.onChange?.(event);
    };

    // Rating-star variant - star rating with hover effects
    if (variant === "rating-star") {
      const inputId = props.id || `radio-rating-${value}-${Math.random().toString(36).substr(2, 9)}`;
      const allowHalf = context.allowHalf || false;
      const numericValue = parseFloat(value || '0');
      const isHalf = allowHalf && numericValue % 1 !== 0;

      // Use SVG star path from example if no children provided
      const starSvg = children || (
        <svg viewBox="0 0 576 512" height="1em" xmlns="http://www.w3.org/2000/svg" className="radio-rating-star-svg">
          <path d="M316.9 18C311.6 7 300.4 0 288.1 0s-23.4 7-28.8 18L195 150.3 51.4 171.5c-12 1.8-22 10.2-25.7 21.7s-.7 24.2 7.9 32.7L137.8 329 113.2 474.7c-2 12 3 24.2 12.9 31.3s23 8 33.8 2.3l128.3-68.5 128.3 68.5c10.8 5.7 23.9 4.9 33.8-2.3s14.9-19.3 12.9-31.3L438.5 329 542.7 225.9c8.6-8.5 11.7-21.2 7.9-32.7s-13.7-19.9-25.7-21.7L381.2 150.3 316.9 18z"></path>
        </svg>
      );

      return (
        <>
          <input
            ref={ref}
            id={inputId}
            type="radio"
            value={value}
            checked={isSelected}
            onChange={handleChange}
            disabled={isDisabled}
            className="radio-rating-input"
            data-half={isHalf}
            {...props}
          />
          <label htmlFor={inputId} className={cn("radio-rating-label", isHalf && "radio-rating-label-half")} title={props.title || value}>
            {starSvg}
          </label>
        </>
      );
    }

    // Bordered variant - radio with bordered container
    if (variant === "bordered") {
      const inputId = props.id || `radio-bordered-${value}-${Math.random().toString(36).substr(2, 9)}`;

      return (
        <div className="radio-wrapper-bordered">
          <label htmlFor={inputId} className="radio-bordered-label">
            <div className="radio-bordered-content">
              <input
                ref={ref}
                id={inputId}
                type="radio"
                value={value}
                checked={isSelected}
                onChange={handleChange}
                disabled={isDisabled}
                className="radio-bordered-input"
                {...props}
              />
              {children && (
                <div className="radio-bordered-text">
                  {children}
                </div>
              )}
            </div>
          </label>
        </div>
      );
    }

    // Bar-left and bar-right variants with label wrapper
    if (variant === "bar-left" || variant === "bar-right") {
      // Check if children are icons (React elements with className containing icon classes)
      const hasIcons = React.Children.toArray(children).some(
        (child) => React.isValidElement(child) &&
        (child.props?.className?.includes('h-') || child.props?.className?.includes('w-'))
      );

      return (
        <label
          className={cn(
            "flex items-center justify-center",
            // Typography: Uses design tokens via Tailwind classes
            "text-sm font-normal leading-normal",
            // Spacing: Uses design tokens (spacing-0 = 0, spacing-4 = 1rem, spacing-5 = 1.25rem)
            hasIcons ? "h-14 w-full p-0 m-0" : "gap-4 px-5 py-0 w-full min-h-[3.125rem]",
            "cursor-pointer rounded-none",
            "transition-colors duration-200",
            isSelected && "text-primary",
            isDisabled && "cursor-not-allowed opacity-50"
          )}
        >
          <input
            ref={ref}
            type="radio"
            value={value}
            checked={isSelected}
            onChange={handleChange}
            disabled={isDisabled}
            className="sr-only"
            {...props}
          />
          {children && (
            <span className={cn(hasIcons ? "flex items-center justify-center" : "text-foreground")}>
              {children}
            </span>
          )}
        </label>
      );
    }

    // Sliding variant with label wrapper
    if (variant === "sliding") {
      // Check if children are icons (React elements with className containing icon classes)
      const hasIcons = React.Children.toArray(children).some(
        (child) => React.isValidElement(child) &&
        (child.props?.className?.includes('h-') || child.props?.className?.includes('w-'))
      );

      return (
        <label
          className={cn(
            "flex items-center justify-center",
            // Typography: Uses design tokens via Tailwind classes
            "text-sm font-normal leading-normal",
            // Spacing: Uses design tokens (spacing-0 = 0, spacing-4 = 1rem, spacing-5 = 1.25rem, spacing-8 = 2rem)
            hasIcons ? "h-8 w-8 p-0" : "gap-4 px-5 py-0 w-full min-h-[3.125rem]",
            "cursor-pointer rounded-md",
            "sliding-indicator-target",
            "transition-colors duration-200",
            "hover:bg-primary/30",
            isDisabled && "cursor-not-allowed opacity-50"
          )}
        >
          <input
            ref={ref}
            type="radio"
            value={value}
            checked={isSelected}
            onChange={handleChange}
            disabled={isDisabled}
            className="sr-only"
            {...props}
          />
          {children && (
            <span className={cn(hasIcons ? "" : "text-foreground")}>
              {children}
            </span>
          )}
        </label>
      );
    }

    // Animated variant (default) with label wrapper
    const isGroupDisabled = context.disabled;

    return (
      <label
        className={cn(
          "radio-animated-label",
          "flex items-center",
          // Spacing: Uses design tokens (spacing-3 = 0.75rem, spacing-4 = 1rem)
          "gap-3",
          "px-4",
          // min-h uses spacing-10 (2.5rem = 40px) via design token
          "w-full min-h-10",
          "cursor-pointer",
          "relative",
          isDisabled && "cursor-not-allowed opacity-50"
        )}
        data-disabled={isGroupDisabled || isDisabled}
      >
        <input
          ref={ref}
          type="radio"
          value={value}
          checked={isSelected}
          onChange={handleChange}
          disabled={isDisabled}
          className="radio-animated-input"
          {...props}
        />
        {children && (
          <span className="radio-animated-text text-sm font-medium leading-normal text-foreground">
            {children}
          </span>
        )}
      </label>
    );
  }
);
RadioGroupItem.displayName = "RadioGroupItem";

export { RadioGroup, RadioGroupItem };
