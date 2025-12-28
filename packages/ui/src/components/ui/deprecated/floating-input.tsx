/**
 * @deprecated This component has been merged into Input component.
 * Use Input component with error and helperText props instead.
 * This file is kept for reference only and will be removed in a future version.
 */

import * as React from "react";
import { cn } from "@/lib/utils";

export interface FloatingInputProps extends Omit<React.ComponentProps<"input">, "placeholder" | "id"> {
  label: string;
  placeholder?: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
  size?: "sm" | "default" | "lg";
  id?: string;
}

const FloatingInput = React.forwardRef<HTMLInputElement, FloatingInputProps>(
  (
    {
      className,
      label,
      placeholder,
      required = false,
      error = false,
      helperText,
      size = "default",
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const labelId = `${inputId}-label`;
    const helperTextId = helperText ? `${inputId}-helper` : undefined;
    const [isFocused, setIsFocused] = React.useState(false);
    const [hasValue, setHasValue] = React.useState(false);
    const inputRef = React.useRef<HTMLInputElement>(null);
    const combinedRef = React.useCallback(
      (node: HTMLInputElement | null) => {
        inputRef.current = node;
        if (typeof ref === "function") {
          ref(node);
        } else if (ref) {
          (ref as React.MutableRefObject<HTMLInputElement | null>).current = node;
        }
      },
      [ref]
    );

    // Check if input has value (for autofill and programmatic changes)
    React.useEffect(() => {
      const input = inputRef.current;
      if (!input) return;

      const checkValue = () => {
        setHasValue(input.value.length > 0);
      };

      const handleFocus = () => setIsFocused(true);
      const handleBlur = () => setIsFocused(false);

      // Initial check
      checkValue();

      // Listen for input changes
      input.addEventListener("input", checkValue);
      input.addEventListener("change", checkValue);
      input.addEventListener("focus", handleFocus);
      input.addEventListener("blur", handleBlur);

      // Check for autofill
      const checkAutofill = setInterval(() => {
        if (input.value.length > 0 && !hasValue) {
          checkValue();
        }
      }, 100);

      return () => {
        input.removeEventListener("input", checkValue);
        input.removeEventListener("change", checkValue);
        input.removeEventListener("focus", handleFocus);
        input.removeEventListener("blur", handleBlur);
        clearInterval(checkAutofill);
      };
    }, [hasValue]);

    const inputPlaceholder = placeholder ?? label;
    const inputSize = size ?? "default";

    // Size-based label font sizes (when floating)
    const labelSizeClasses = {
      sm: "text-xs",
      default: "text-sm",
      lg: "text-base",
    };

    // Size-based padding adjustments for floating label space
    const paddingTopClasses = {
      sm: "pt-4",
      default: "pt-5",
      lg: "pt-6",
    };

    return (
      <div className="relative w-full">
        <span
          data-slot="input-control"
          className={cn(
            "relative inline-flex w-full rounded-lg border border-input bg-background bg-clip-padding",
            // 3D Raised Effect: Enhanced outer shadow for raised container appearance
            "shadow-sm",
            "not-has-disabled:has-not-[:focus]:has-not-[:focus-visible]:not-has-aria-invalid:shadow-[0_2px_4px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)]",
            // Focus state: More raised with enhanced shadow and border glow (matching icon glow)
            "has-[:focus]:shadow-lg has-[:focus-visible]:shadow-lg",
            "has-[:focus]:border-primary/80 has-[:focus-visible]:border-primary/80",
            // Enhanced border glow matching icon glow effect (40% opacity like icons)
            "has-[:focus]:shadow-[0_0_0_3px_color-mix(in_oklch,var(--primary)_40%,transparent),0_0_12px_color-mix(in_oklch,var(--primary)_30%,transparent),0_4px_12px_color-mix(in_oklch,var(--primary)_20%,transparent),0_2px_6px_rgba(0,0,0,0.12)]",
            "has-[:focus-visible]:shadow-[0_0_0_3px_color-mix(in_oklch,var(--primary)_40%,transparent),0_0_12px_color-mix(in_oklch,var(--primary)_30%,transparent),0_4px_12px_color-mix(in_oklch,var(--primary)_20%,transparent),0_2px_6px_rgba(0,0,0,0.12)]",
            "has-[:focus]:ring-[4px] has-[:focus]:ring-primary/30 has-[:focus-visible]:ring-[4px] has-[:focus-visible]:ring-primary/30",
            // Dark mode adjustments
            "dark:bg-input/32 dark:not-in-data-[slot=group]:bg-clip-border",
            "dark:not-has-disabled:has-not-[:focus]:has-not-[:focus-visible]:not-has-aria-invalid:shadow-[0_2px_4px_rgba(0,0,0,0.3),0_1px_2px_rgba(0,0,0,0.2)]",
            // Error states with glow (matching icon glow intensity)
            error && "has-aria-invalid:border-destructive/36",
            error &&
              "has-[:focus]:has-aria-invalid:border-destructive/80 has-[:focus-visible]:has-aria-invalid:border-destructive/80",
            error &&
              "has-[:focus]:has-aria-invalid:ring-destructive/30 has-[:focus-visible]:has-aria-invalid:ring-destructive/30",
            error &&
              "has-[:focus]:has-aria-invalid:shadow-[0_0_0_3px_color-mix(in_oklch,var(--destructive)_40%,transparent),0_0_12px_color-mix(in_oklch,var(--destructive)_30%,transparent),0_4px_12px_color-mix(in_oklch,var(--destructive)_20%,transparent),0_2px_6px_rgba(0,0,0,0.12)]",
            error &&
              "has-[:focus-visible]:has-aria-invalid:shadow-[0_0_0_3px_color-mix(in_oklch,var(--destructive)_40%,transparent),0_0_12px_color-mix(in_oklch,var(--destructive)_30%,transparent),0_4px_12px_color-mix(in_oklch,var(--destructive)_20%,transparent),0_2px_6px_rgba(0,0,0,0.12)]",
            error && "dark:has-aria-invalid:ring-destructive/24",
            // Disabled state
            "has-disabled:opacity-64",
            "has-disabled:shadow-none",
            // Transitions
            "transition-all duration-200 ease-in-out",
            "ring-ring/24",
            className
          )}
        >
          <input
            ref={combinedRef}
            id={inputId}
            data-slot="input"
            className={cn(
              "w-full min-w-0 rounded-[inherit] outline-none text-sm relative z-10",
              // Remove placeholder text color when floating (label acts as placeholder)
              "placeholder:text-transparent",
              // Depth effect: Inset shadow on the typing area (matching shadow-sm subtlety)
              "bg-background/50",
              "shadow-[inset_0_1px_2px_rgba(0,0,0,0.05)]",
              "dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.15)]",
              // Focus state: Enhanced depth when active
              "focus-visible:shadow-[inset_0_2px_4px_rgba(0,0,0,0.08),inset_0_1px_2px_rgba(0,0,0,0.06),inset_0_0_8px_color-mix(in_oklch,var(--primary)_10%,transparent)]",
              // Padding adjustments for floating label space
              paddingTopClasses[inputSize],
              inputSize === "sm" && "px-2.5 pb-1 text-xs",
              inputSize === "default" && "px-3 pb-1.5",
              inputSize === "lg" && "px-3 pb-2",
              props.type === "search" &&
                "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none",
              props.type === "file" &&
                "text-muted-foreground file:me-3 file:rounded-md file:border file:border-input file:bg-background file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-foreground file:shadow-xs file:transition-colors file:hover:bg-accent file:cursor-pointer disabled:file:cursor-not-allowed"
            )}
            placeholder={inputPlaceholder}
            aria-invalid={error}
            aria-required={required}
            aria-describedby={helperTextId}
            disabled={disabled}
            {...props}
          />
          <label
            id={labelId}
            htmlFor={inputId}
            className={cn(
              "absolute left-0 pointer-events-none transition-all duration-200 ease-in-out",
              "origin-left",
              // Size-based font sizes
              labelSizeClasses[inputSize],
              // Default position: centered in input
              !isFocused && !hasValue && "top-1/2 -translate-y-1/2 translate-x-3",
              // Floating position: top border of input (when focused or has value)
              // Position at top (0) then move up by half the label height to center on border
              (isFocused || hasValue) && "top-0 -translate-y-1/2 translate-x-3 scale-90",
              // Default color
              !isFocused && !hasValue && "text-muted-foreground",
              // Floating state color
              (isFocused || hasValue) && !error && "text-foreground",
              // Error state color
              error && (isFocused || hasValue) && "text-destructive",
              // Background for label (to cover input border)
              "bg-background px-1 z-20",
              // Required indicator
              required && "after:content-['*'] after:text-destructive after:ml-0.5"
            )}
          >
            {label}
          </label>
        </span>
        {helperText && (
          <p
            id={helperTextId}
            className={cn(
              "mt-1 text-xs",
              error ? "text-destructive" : "text-muted-foreground"
            )}
          >
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

FloatingInput.displayName = "FloatingInput";

export { FloatingInput };

