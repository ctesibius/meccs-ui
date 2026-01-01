import * as React from "react";
import { useState, createContext, useContext, useMemo } from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, ChevronUp, Search, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Badge } from "./badge";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  value: string | string[];
  onValueChange: (value: string | string[]) => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
  searchable?: boolean;
  multiple?: boolean;
  searchValue: string;
  onSearchChange: (value: string) => void;
  options?: SelectOption[];
  filteredOptions?: SelectOption[];
  maxDisplay?: number;
}

const SelectContext = createContext<SelectContextValue | undefined>(undefined);

interface SelectProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string | string[]) => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  /**
   * Enable search functionality
   */
  searchable?: boolean;
  /**
   * Enable multiple selection
   */
  multiple?: boolean;
  /**
   * Array of options for declarative API (alternative to composable SelectItem)
   */
  options?: SelectOption[];
  /**
   * Placeholder text for the search input (only when searchable is true)
   */
  searchPlaceholder?: string;
  /**
   * Text to display when no results are found (only when searchable is true)
   */
  emptyText?: string;
  /**
   * Maximum number of items to display as badges (only when multiple is true)
   */
  maxDisplay?: number;
}

const Select = React.forwardRef<HTMLDivElement, SelectProps>(
  ({ className, value, defaultValue, onValueChange, open, defaultOpen = false, onOpenChange, disabled = false, searchable = false, multiple = false, options, searchPlaceholder = "Search...", emptyText = "No option found.", maxDisplay = 3, ...props }, ref) => {
    const [internalValue, setInternalValue] = useState<string | string[]>(multiple ? (defaultValue as string[] || []) : (defaultValue || ""));
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const [searchValue, setSearchValue] = useState("");
    const triggerRef = React.useRef<HTMLElement>(null);

    const isControlled = value !== undefined;
    const isOpenControlled = open !== undefined;

    const currentValue = isControlled ? value : internalValue;
    const isOpen = isOpenControlled ? open : internalOpen;

    const handleValueChange = (newValue: string | string[]) => {
      if (!isControlled) {
        setInternalValue(newValue);
      }
      onValueChange?.(newValue);
      // Only close dropdown for single select
      if (!multiple) {
        setInternalOpen(false);
        setSearchValue(""); // Clear search when value changes
      }
    };

    const handleOpenChange = (newOpen: boolean) => {
      if (!isOpenControlled) {
        setInternalOpen(newOpen);
      }
      onOpenChange?.(newOpen);
      if (!newOpen) {
        setSearchValue(""); // Clear search when closed
      }
    };

    // Filter options when searchable
    const filteredOptions = useMemo(() => {
      if (!searchable || !options || !searchValue) {
        return options;
      }
      const searchLower = searchValue.toLowerCase();
      return options.filter(option =>
        option.label.toLowerCase().includes(searchLower) ||
        option.value.toLowerCase().includes(searchLower)
      );
    }, [searchable, options, searchValue]);

    // For single selection without search/multiple/options, use Radix Select for better accessibility
    // But we still need to provide context for SelectValue to work
    const useRadix = !multiple && !searchable && !options;

    if (useRadix) {
      return (
        <SelectPrimitive.Root
          value={currentValue as string}
          defaultValue={defaultValue as string}
          onValueChange={(val) => {
            if (!isControlled) {
              setInternalValue(val);
            }
            onValueChange?.(val);
          }}
          open={isOpen}
          onOpenChange={handleOpenChange}
          disabled={disabled}
        >
          <div ref={ref} className={cn("relative", className)} {...props} />
        </SelectPrimitive.Root>
      );
    }

    // For multiple selection or searchable, use custom Popover-based implementation
    return (
      <Popover open={isOpen} onOpenChange={handleOpenChange}>
        <SelectContext.Provider value={{
          open: isOpen,
          onOpenChange: handleOpenChange,
          value: currentValue,
          onValueChange: handleValueChange,
          triggerRef,
          searchable,
          multiple,
          searchValue,
          onSearchChange: setSearchValue,
          options,
          filteredOptions,
          maxDisplay
        }}>
          <div ref={ref} className={cn("relative", className)} {...props} />
        </SelectContext.Provider>
      </Popover>
    );
  }
);
Select.displayName = "Select";

interface SelectTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  size?: "sm" | "default";
}

const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  ({ className, children, asChild = false, disabled, size = "default", ...props }, ref) => {
    const context = useContext(SelectContext);

    // If using Radix Select (single, no search, no options prop)
    if (!context) {
      return (
        <SelectPrimitive.Trigger
          ref={ref as any}
          className={cn(
            "flex h-auto min-h-9 w-full items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none transition-all duration-200",
            "ring-offset-background data-[placeholder]:text-muted-foreground",
            "focus:border-ring focus:ring-2 focus:ring-ring/50 focus:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "[&>span]:line-clamp-1",
            size === "sm" && "min-h-8 px-2 py-1.5 text-xs",
            className
          )}
          disabled={disabled}
          {...(props as any)}
        >
          {children}
          <SelectPrimitive.Icon asChild>
            <ChevronDown className="h-4 w-4 shrink-0 opacity-50 transition-transform duration-200 group-data-[state=open]:rotate-180" />
          </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
      );
    }

    // Custom Popover-based implementation
    const combinedRef = React.useMemo(() => {
      return (node: HTMLButtonElement | null) => {
        context.triggerRef.current = node as HTMLElement;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      };
    }, [ref, context.triggerRef]);

    const isOpen = context.open;

    return (
      <PopoverTrigger asChild>
        <button
          ref={combinedRef}
          type="button"
          className={cn(
            "flex h-auto min-h-9 w-full items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground shadow-sm outline-none transition-all duration-200",
            "ring-offset-background placeholder:text-muted-foreground",
            "focus:border-ring focus:ring-2 focus:ring-ring/50 focus:ring-offset-2",
            "disabled:cursor-not-allowed disabled:opacity-50",
            "[&>span]:line-clamp-1",
            size === "sm" && "min-h-8 px-2 py-1.5 text-xs",
            context.multiple && "py-1.5",
            className
          )}
          disabled={disabled}
          {...props}
        >
          <div className="flex-1 min-w-0 overflow-hidden">
            {children}
          </div>
          <ChevronDown
            size={16}
            className={cn(
              "shrink-0 transition-transform duration-200 opacity-50",
              isOpen && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>
      </PopoverTrigger>
    );
  }
);
SelectTrigger.displayName = "SelectTrigger";

interface SelectValueProps extends React.HTMLAttributes<HTMLSpanElement> {
  placeholder?: string;
}

const SelectValue = React.forwardRef<HTMLSpanElement, SelectValueProps>(
  ({ className, placeholder, ...props }, ref) => {
    const context = useContext(SelectContext);

    // If using Radix Select
    if (!context) {
      return (
        <SelectPrimitive.Value
          ref={ref as any}
          className={cn(
            "flex items-center gap-2 truncate",
            "data-[placeholder]:text-muted-foreground",
            className
          )}
          placeholder={placeholder}
          {...(props as any)}
        />
      );
    }

    // Handle multiple mode
    if (context.multiple && Array.isArray(context.value)) {
      const selectedValues = context.value;
      if (selectedValues.length === 0) {
        return (
          <span
            ref={ref}
            className={cn(
              "flex items-center gap-2 truncate text-muted-foreground",
              className
            )}
            {...props}
          >
            {placeholder}
          </span>
        );
      }

      const selectedOptions = context.options?.filter(opt => selectedValues.includes(opt.value)) || [];
      const maxDisplay = context.maxDisplay || 3;

      if (selectedOptions.length <= maxDisplay) {
        return (
          <div ref={ref as any} className={cn("flex flex-wrap gap-1 flex-1 min-w-0 overflow-hidden", className)} {...props}>
            {selectedOptions.map((option) => (
              <Badge
                key={option.value}
                variant="secondary"
                className="shrink-0"
              >
                {option.label}
                <button
                  className="ml-1 rounded-full outline-none ring-offset-background focus:ring-2 focus:ring-ring focus:ring-offset-2 shrink-0"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      e.stopPropagation();
                      const newValue = (context.value as string[]).filter(v => v !== option.value);
                      context.onValueChange(newValue);
                    }
                  }}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    const newValue = (context.value as string[]).filter(v => v !== option.value);
                    context.onValueChange(newValue);
                  }}
                >
                  <X className="h-3 w-3 text-muted-foreground hover:text-foreground" />
                </button>
              </Badge>
            ))}
          </div>
        );
      }

      // Show count with truncated list of selected items
      const displayedLabels = selectedOptions.slice(0, 2).map(opt => opt.label);
      const remainingCount = selectedOptions.length - displayedLabels.length;
      const displayText = displayedLabels.length > 0
        ? `${selectedOptions.length} selected (${displayedLabels.join(", ")}${remainingCount > 0 ? `, +${remainingCount} more` : ""})`
        : `${selectedOptions.length} selected`;

      return (
        <span
          ref={ref}
          className={cn(
            "flex items-center gap-2 truncate",
            className
          )}
          {...props}
        >
          {displayText}
        </span>
      );
    }

    // Single select mode
    let displayValue = (context.value as string) || placeholder;
    if (context.value && context.options) {
      const selectedOption = context.options.find(opt => opt.value === context.value);
      if (selectedOption) {
        displayValue = selectedOption.label;
      }
    }
    // Check if children are provided (for composable API)
    const finalDisplayValue = props.children ? props.children : displayValue;

    return (
      <span
        ref={ref}
        className={cn(
          "flex items-center gap-2 truncate",
          !context.value && "text-muted-foreground",
          className,
          context.value && "font-semibold"
        )}
        {...props}
      >
        {finalDisplayValue}
      </span>
    );
  }
);
SelectValue.displayName = "SelectValue";

interface SelectContentProps extends React.HTMLAttributes<HTMLDivElement> {
  searchPlaceholder?: string;
  emptyText?: string;
  /**
   * Whether to automatically match the trigger width. Defaults to true.
   */
  matchTriggerWidth?: boolean;
  position?: "popper" | "item-aligned";
}

const SelectContent = React.forwardRef<HTMLDivElement, SelectContentProps>(
  ({ className, children, searchPlaceholder, emptyText, style, matchTriggerWidth = true, position = "popper", ...props }, ref) => {
    const context = useContext(SelectContext);

    // If using Radix Select
    if (!context) {
      return (
        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            ref={ref as any}
            position={position}
        className={cn(
          "relative z-50 max-h-[--radix-select-content-available-height] min-w-[8rem] overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-md",
          "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
          position === "popper" &&
            "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
          "origin-[--radix-select-content-transform-origin]",
          className
        )}
            {...(props as any)}
          >
            <SelectScrollUpButton />
            <SelectPrimitive.Viewport
              className={cn(
                "p-1",
                position === "popper" &&
                  "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"
              )}
            >
              {children}
            </SelectPrimitive.Viewport>
            <SelectScrollDownButton />
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      );
    }

    // Custom Popover-based implementation
    const [triggerWidth, setTriggerWidth] = React.useState<number | undefined>(undefined);

    React.useEffect(() => {
      if (matchTriggerWidth && context.open && context.triggerRef.current) {
        const triggerElement = context.triggerRef.current;
        const width = triggerElement.offsetWidth;
        if (width > 0) {
          setTriggerWidth(width);
        }
      } else {
        setTriggerWidth(undefined);
      }
    }, [context.open, context.triggerRef, matchTriggerWidth]);

    const mergedStyle = React.useMemo(() => {
      const hasCustomWidth = style?.width !== undefined;
      return {
        ...style,
        ...(matchTriggerWidth && !hasCustomWidth && triggerWidth !== undefined && { width: `${triggerWidth}px` }),
      };
    }, [style, triggerWidth, matchTriggerWidth]);

    return (
      <PopoverContent
        ref={ref}
        side="bottom"
        align="start"
        sideOffset={4}
        className={cn(
          "z-50 max-h-96 min-w-[8rem] overflow-auto p-1",
          className
        )}
        style={mergedStyle}
        {...props}
      >
        <SelectScrollUpButton />
        {context.searchable && (
          <div className="flex items-center border-b border-border px-3 py-2">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <input
              type="text"
              value={context.searchValue}
              onChange={(e) => context.onSearchChange(e.target.value)}
              placeholder={searchPlaceholder || "Search..."}
              className="flex h-8 w-full rounded-md bg-transparent py-1 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50"
              autoFocus
              onKeyDown={(e) => {
                if (e.key !== "Escape") {
                  e.stopPropagation();
                }
              }}
            />
          </div>
        )}
        {children}
        {context.searchable && context.filteredOptions && context.filteredOptions.length === 0 && (
          <div className="py-6 text-center text-sm text-muted-foreground">
            {emptyText || "No option found."}
          </div>
        )}
        <SelectScrollDownButton />
      </PopoverContent>
    );
  }
);
SelectContent.displayName = "SelectContent";

interface SelectItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>(
  ({ className, children, value, ...props }, ref) => {
    const context = useContext(SelectContext);

    // If using Radix Select
    if (!context) {
      return (
        <SelectPrimitive.Item
          ref={ref as any}
          value={value}
          className={cn(
            "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pr-8 pl-2 text-sm outline-none transition-colors menu-item-hover",
            "focus:bg-accent focus:text-accent-foreground",
            "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
            className
          )}
          {...(props as any)}
        >
          <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
            <SelectPrimitive.ItemIndicator>
              <Check className="h-4 w-4 transition-all duration-200" />
            </SelectPrimitive.ItemIndicator>
          </span>
          <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
        </SelectPrimitive.Item>
      );
    }

    // Custom implementation
    const isSelected = context.multiple
      ? Array.isArray(context.value) && context.value.includes(value)
      : context.value === value;

    const itemRef = React.useRef<HTMLDivElement>(null);
    const [itemIndex, setItemIndex] = React.useState(0);

    React.useEffect(() => {
      if (itemRef.current && context.open) {
        const parent = itemRef.current.parentElement;
        if (parent) {
          const items = Array.from(parent.children);
          const index = items.indexOf(itemRef.current);
          setItemIndex(index);
        }
      }
    }, [context.open]);

    const combinedRef = React.useCallback((node: HTMLDivElement | null) => {
      itemRef.current = node;
      if (typeof ref === 'function') {
        ref(node);
      } else if (ref) {
        (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }
    }, [ref]);

    const handleClick = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (context.multiple) {
        const currentValues = Array.isArray(context.value) ? context.value : [];
        const newValue = currentValues.includes(value)
          ? currentValues.filter(v => v !== value)
          : [...currentValues, value];
        context.onValueChange(newValue);
      } else {
        context.onValueChange(value);
      }
    };

    return (
      <div
        ref={combinedRef}
        className={cn(
          "relative flex cursor-default select-none items-center rounded-sm py-1.5 pr-2 text-sm outline-none transition-all duration-200 menu-item-hover",
          context.multiple ? "pl-2" : "pl-8",
          isSelected && "font-medium",
          className
        )}
        data-selected={isSelected ? "true" : undefined}
        onClick={handleClick}
        style={{
          animation: context.open ? `select-item-slide 0.2s ease forwards` : undefined,
          animationDelay: context.open ? `${itemIndex * 0.05}s` : undefined,
        }}
        {...props}
      >
        {context.multiple ? (
          <div
            className={cn(
              "mr-2 flex h-4 w-4 items-center justify-center rounded-sm border border-primary",
              isSelected
                ? "bg-primary text-primary-foreground"
                : "opacity-50 [&_svg]:invisible"
            )}
          >
            <Check className="h-4 w-4" />
          </div>
        ) : (
          <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
            {isSelected && (
              <Check
                className="h-4 w-4 transition-all duration-200"
              />
            )}
          </span>
        )}
        <span className="relative block">{children}</span>
      </div>
    );
  }
);
SelectItem.displayName = "SelectItem";

interface SelectLabelProps extends React.HTMLAttributes<HTMLDivElement> {}

const SelectLabel = React.forwardRef<HTMLDivElement, SelectLabelProps>(
  ({ className, ...props }, ref) => {
    const context = useContext(SelectContext);

    // If using Radix Select
    if (!context) {
      return (
        <SelectPrimitive.Label
          ref={ref as any}
          className={cn(
            "py-1.5 px-2 text-xs font-medium text-muted-foreground",
            className
          )}
          {...(props as any)}
        />
      );
    }

    // Custom implementation
    return (
      <div
        ref={ref}
        className={cn(
          "py-1.5 px-2 text-xs font-medium text-muted-foreground",
          className
        )}
        {...props}
      />
    );
  }
);
SelectLabel.displayName = "SelectLabel";

interface SelectGroupProps extends React.HTMLAttributes<HTMLDivElement> {}

const SelectGroup = React.forwardRef<HTMLDivElement, SelectGroupProps>(
  ({ className, ...props }, ref) => {
    const context = useContext(SelectContext);

    // If using Radix Select
    if (!context) {
      return (
        <SelectPrimitive.Group
          ref={ref as any}
          className={cn("py-1", className)}
          {...(props as any)}
        />
      );
    }

    // Custom implementation
    return (
      <div ref={ref} className={cn("py-1", className)} {...props} />
    );
  }
);
SelectGroup.displayName = "SelectGroup";

interface SelectSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {}

const SelectSeparator = React.forwardRef<HTMLDivElement, SelectSeparatorProps>(
  ({ className, ...props }, ref) => {
    const context = useContext(SelectContext);

    // If using Radix Select
    if (!context) {
      return (
        <SelectPrimitive.Separator
          ref={ref as any}
          className={cn("-mx-1 my-1 h-px bg-border", className)}
          {...(props as any)}
        />
      );
    }

    // Custom implementation
    return (
      <div
        ref={ref}
        className={cn("-mx-1 my-1 h-px bg-border", className)}
        {...props}
      />
    );
  }
);
SelectSeparator.displayName = "SelectSeparator";

const SelectScrollUpButton = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const context = useContext(SelectContext);

  // If using Radix Select
  if (!context) {
    return (
      <SelectPrimitive.ScrollUpButton
        ref={ref as any}
        className={cn(
          "flex cursor-default items-center justify-center py-1",
          className
        )}
        {...(props as any)}
      >
        <ChevronUp className="h-4 w-4" />
      </SelectPrimitive.ScrollUpButton>
    );
  }

  // Custom implementation - show only when scrollable
  return (
    <div
      ref={ref}
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )}
      {...props}
    >
      <ChevronUp className="h-4 w-4" />
    </div>
  );
});
SelectScrollUpButton.displayName = "SelectScrollUpButton";

const SelectScrollDownButton = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const context = useContext(SelectContext);

  // If using Radix Select
  if (!context) {
    return (
      <SelectPrimitive.ScrollDownButton
        ref={ref as any}
        className={cn(
          "flex cursor-default items-center justify-center py-1",
          className
        )}
        {...(props as any)}
      >
        <ChevronDown className="h-4 w-4" />
      </SelectPrimitive.ScrollDownButton>
    );
  }

  // Custom implementation - show only when scrollable
  return (
    <div
      ref={ref}
      className={cn(
        "flex cursor-default items-center justify-center py-1",
        className
      )}
      {...props}
    >
      <ChevronDown className="h-4 w-4" />
    </div>
  );
});
SelectScrollDownButton.displayName = "SelectScrollDownButton";

// Helper component to render options array when using declarative API
const SelectOptions = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  (props, ref) => {
    const context = useContext(SelectContext);
    if (!context) {
      throw new Error("SelectOptions must be used within a Select");
    }

    if (!context.filteredOptions) {
      return null;
    }

    return (
      <>
        {context.filteredOptions.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </SelectItem>
        ))}
      </>
    );
  }
);
SelectOptions.displayName = "SelectOptions";

export {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectOptions,
  SelectScrollDownButton,
  SelectScrollUpButton,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
};

export type { SelectOption };
