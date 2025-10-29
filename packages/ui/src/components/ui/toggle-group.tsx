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
}

const ToggleGroup = React.forwardRef<HTMLDivElement, ToggleGroupProps>(
  ({ className, type = "single", value, defaultValue, onValueChange, disabled, variant, size, ...props }, ref) => {
    const [internalValue, setInternalValue] = React.useState(defaultValue);
    const isControlled = value !== undefined;
    const currentValue = isControlled ? value : internalValue;

    const handleValueChange = (newValue: string | string[] | undefined) => {
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onValueChange?.(newValue);
    };

    return (
      <ToggleGroupContext.Provider value={{ type, value: currentValue, onValueChange: handleValueChange, disabled, variant, size }}>
        <div
          ref={ref}
          role="group"
          className={cn("inline-flex rounded-md", className)}
          {...props}
        />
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