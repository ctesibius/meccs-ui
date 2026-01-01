import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { Dot } from "lucide-react";
import { cn } from "@/lib/utils";

// Input Floating Label Styles (component-specific)
const inputFloatingStyles = `
  .input-floating-container {
    position: relative;
  }

  .input-floating-label {
    /* Base state: label inside input, centered vertically */
    position: absolute;
    left: var(--spacing-3);
    top: 50%;
    transform: translateY(-50%);
    pointer-events: none;
    transition: all 0.2s ease-in-out;
    color: var(--muted-foreground);
    font-size: 0.875rem;
    background-color: var(--background);
    padding: 0 var(--spacing-1);
    z-index: 20;
    line-height: 1;
  }

  /* Floating state: when input has value (not showing placeholder) - match default input border */
  .input-floating-container .peer:not(:placeholder-shown):not(:focus):not(:focus-visible) ~ .input-floating-label {
    top: 0;
    left: var(--spacing-3);
    font-size: 0.75rem;
    color: var(--foreground);
    transform: translateY(-50%);
    background-color: var(--background);
    border: 1px solid var(--input);
    border-radius: calc(var(--radius) - 2px);
    padding: 0 calc((var(--spacing-1) + var(--spacing-2)) / 2);
  }

  /* Floating state when focused - match input's primary border color (border-primary/80) */
  .input-floating-container .peer:focus ~ .input-floating-label,
  .input-floating-container .peer:focus-visible ~ .input-floating-label,
  .input-floating-container .peer:not(:placeholder-shown):focus ~ .input-floating-label,
  .input-floating-container .peer:not(:placeholder-shown):focus-visible ~ .input-floating-label {
    top: 0;
    left: var(--spacing-3);
    font-size: 0.75rem;
    color: var(--foreground);
    transform: translateY(-50%);
    background-color: var(--background);
    border: 1px solid color-mix(in oklch, var(--primary) 80%, transparent);
    border-radius: calc(var(--radius) - 2px);
    padding: 0 calc((var(--spacing-1) + var(--spacing-2)) / 2);
  }

  /* Error state for floating label */
  .input-floating-container .peer[aria-invalid="true"] ~ .input-floating-label,
  .input-floating-label-error {
    color: var(--destructive);
  }

  .input-floating-container .peer:focus[aria-invalid="true"] ~ .input-floating-label,
  .input-floating-container .peer:not(:placeholder-shown)[aria-invalid="true"] ~ .input-floating-label {
    color: var(--destructive);
    border-color: var(--destructive);
  }

  /* Small size variant */
  .input-floating-label[data-size="sm"] {
    font-size: 0.75rem;
  }

  .input-floating-container .peer.text-xs:focus ~ .input-floating-label[data-size="sm"],
  .input-floating-container .peer.text-xs:not(:placeholder-shown) ~ .input-floating-label[data-size="sm"] {
    font-size: 0.625rem;
    border-radius: calc(var(--radius-sm) - 1px);
    padding: 0 var(--spacing-1);
  }

  /* Large size variant */
  .input-floating-label[data-size="lg"] {
    font-size: 1rem;
  }

  .input-floating-container .peer.text-base:focus ~ .input-floating-label[data-size="lg"],
  .input-floating-container .peer.text-base:not(:placeholder-shown) ~ .input-floating-label[data-size="lg"] {
    font-size: 0.875rem;
    border-radius: calc(var(--radius) - 2px);
    padding: 0 var(--spacing-2);
  }
`;

interface InputProps extends Omit<React.ComponentProps<"input">, "size"> {
  size?: "sm" | "default" | "lg";
  label?: string;
  required?: boolean;
  error?: boolean;
  helperText?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, size, label, required, error, helperText, id, placeholder, ...props }, ref) => {
    const inputSize = size ?? "default";
    const inputId = id || React.useId();

    // Use label as placeholder if no placeholder provided
    const inputPlaceholder = placeholder || label;

    // Generate unique ID for label association
    const labelId = `${inputId}-label`;
    const helperTextId = helperText ? `${inputId}-helper` : undefined;

    return (
      <div className="relative w-full">
        <style>{inputFloatingStyles}</style>
        <span
          data-slot="input-control"
          className={cn(
          "relative inline-flex w-full rounded-lg border border-input bg-background bg-clip-padding",
          // 3D Raised Effect: Enhanced outer shadow for raised container appearance
          "shadow-sm",
          "not-has-disabled:has-not-[:focus]:has-not-[:focus-visible]:not-has-aria-invalid:shadow-[0_2px_4px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.04)]",
          // Focus state: More raised with enhanced shadow and border glow (matching icon glow)
          // Use both :focus and :focus-visible to ensure it works when typing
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
          error && "has-[:focus]:has-aria-invalid:border-destructive/80 has-[:focus-visible]:has-aria-invalid:border-destructive/80",
          error && "has-[:focus]:has-aria-invalid:ring-destructive/30 has-[:focus-visible]:has-aria-invalid:ring-destructive/30",
          error && "has-[:focus]:has-aria-invalid:shadow-[0_0_0_3px_color-mix(in_oklch,var(--destructive)_40%,transparent),0_0_12px_color-mix(in_oklch,var(--destructive)_30%,transparent),0_4px_12px_color-mix(in_oklch,var(--destructive)_20%,transparent),0_2px_6px_rgba(0,0,0,0.12)]",
          error && "has-[:focus-visible]:has-aria-invalid:shadow-[0_0_0_3px_color-mix(in_oklch,var(--destructive)_40%,transparent),0_0_12px_color-mix(in_oklch,var(--destructive)_30%,transparent),0_4px_12px_color-mix(in_oklch,var(--destructive)_20%,transparent),0_2px_6px_rgba(0,0,0,0.12)]",
          error && "dark:has-aria-invalid:ring-destructive/24",
          // Disabled state
          "has-disabled:opacity-64",
          "has-disabled:shadow-none",
          // Transitions
          "transition-all duration-200 ease-in-out",
          "ring-ring/24",
          // Floating label container (always enabled)
          "input-floating-container",
          className
        )}
      >
        <input
          ref={ref}
          id={inputId}
          data-slot="input"
          aria-labelledby={label ? labelId : undefined}
          placeholder={inputPlaceholder}
          aria-invalid={error}
          aria-describedby={helperTextId}
          className={cn(
            "w-full min-w-0 rounded-[inherit] outline-none placeholder:text-muted-foreground/64 text-sm relative z-10",
            // Peer class for floating label state detection
            "peer",
            // Depth effect: Inset shadow on the typing area (matching shadow-sm subtlety)
            "bg-background/50",
            "shadow-[inset_0_1px_2px_rgba(0,0,0,0.05)]",
            "dark:shadow-[inset_0_1px_2px_rgba(0,0,0,0.15)]",
            // Focus state: Enhanced depth when active
            "focus-visible:shadow-[inset_0_2px_4px_rgba(0,0,0,0.08),inset_0_1px_2px_rgba(0,0,0,0.06),inset_0_0_8px_color-mix(in_oklch,var(--primary)_10%,transparent)]",
            // Padding adjustments for floating labels - reduce top padding when focused/has value to align cursor with floating label
            "pt-5 pb-1.5 pl-3",
            "focus:pt-2.5 focus:pb-1.5",
            "[&:not(:placeholder-shown)]:pt-2.5 [&:not(:placeholder-shown)]:pb-1.5",
            inputSize === "sm" && "pt-4 pb-1 text-xs pl-2.5",
            inputSize === "sm" && "focus:pt-2 focus:pb-1",
            inputSize === "sm" && "[&:not(:placeholder-shown)]:pt-2 [&:not(:placeholder-shown)]:pb-1",
            inputSize === "lg" && "pt-6 pb-2 pl-3",
            inputSize === "lg" && "focus:pt-3 focus:pb-2",
            inputSize === "lg" && "[&:not(:placeholder-shown)]:pt-3 [&:not(:placeholder-shown)]:pb-2",
            // Floating label: show placeholder only when input is empty and not focused
            "placeholder:opacity-0 peer-focus:placeholder:opacity-100",
            props.type === "search" &&
              "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none [&::-webkit-search-results-button]:appearance-none [&::-webkit-search-results-decoration]:appearance-none",
            props.type === "file" &&
              "text-muted-foreground file:me-3 file:rounded-md file:border file:border-input file:bg-background file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-foreground file:shadow-xs file:transition-colors file:hover:bg-accent file:cursor-pointer"
          )}
          {...props}
        />
        {label && (
          <label
            id={labelId}
            htmlFor={inputId}
            className={cn(
              "input-floating-label",
              "absolute left-3 pointer-events-none transition-all duration-200 ease-in-out",
              "text-sm text-muted-foreground",
              "z-20",
              // Size variants for base state
              inputSize === "sm" && "text-xs",
              inputSize === "lg" && "text-base",
              // Error state (will be handled by CSS)
              (error || props["aria-invalid"]) && "input-floating-label-error"
            )}
            data-size={inputSize}
          >
            {label}
            {required && (
              <span className="text-destructive ml-0.5" aria-label="required">
                *
              </span>
            )}
          </label>
        )}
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

Input.displayName = "Input";

// OTP Input Components (merged from input-otp.tsx)
const InputOTP = React.forwardRef<React.ElementRef<typeof OTPInput>, React.ComponentPropsWithoutRef<typeof OTPInput>>(
  ({ className, containerClassName, ...props }, ref) => (
    <OTPInput
      ref={ref}
      containerClassName={cn("flex items-center gap-2 has-[:disabled]:opacity-50", containerClassName)}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  ),
);
InputOTP.displayName = "InputOTP";

const InputOTPGroup = React.forwardRef<React.ElementRef<"div">, React.ComponentPropsWithoutRef<"div">>(
  ({ className, ...props }, ref) => <div ref={ref} className={cn("flex items-center", className)} {...props} />,
);
InputOTPGroup.displayName = "InputOTPGroup";

const InputOTPSlot = React.forwardRef<
  React.ElementRef<"div">,
  React.ComponentPropsWithoutRef<"div"> & { index: number }
>(({ index, className, ...props }, ref) => {
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext.slots[index];

  return (
    <div
      ref={ref}
      className={cn(
        "relative flex h-10 w-10 items-center justify-center border-y border-r border-input text-sm transition-all first:rounded-l-md first:border-l last:rounded-r-md",
        isActive && "z-10 ring-2 ring-ring ring-offset-background",
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="animate-caret-blink h-4 w-px bg-foreground duration-1000" />
        </div>
      )}
    </div>
  );
});
InputOTPSlot.displayName = "InputOTPSlot";

const InputOTPSeparator = React.forwardRef<React.ElementRef<"div">, React.ComponentPropsWithoutRef<"div">>(
  ({ ...props }, ref) => (
    <div ref={ref} role="separator" {...props}>
      <Dot />
    </div>
  ),
);
InputOTPSeparator.displayName = "InputOTPSeparator";

export { Input, InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
export type { InputProps };
