import * as React from "react";
import { Search as SearchIcon, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export interface SearchProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  /**
   * Show a clear button when input has a value
   * @default true
   */
  showClearButton?: boolean;
  /**
   * Callback when clear button is clicked
   */
  onClear?: () => void;
  /**
   * Custom search icon (optional, defaults to Search icon)
   */
  searchIcon?: React.ReactNode;
  /**
   * Variant: "default" or "expandable" (expand/collapse on click)
   * @default "default"
   */
  variant?: "default" | "expandable";
  /**
   * Controlled expanded state (only for expandable variant)
   */
  expanded?: boolean;
  /**
   * Callback when expanded state changes (only for expandable variant)
   */
  onExpandedChange?: (expanded: boolean) => void;
  /**
   * Default expanded state (only for expandable variant)
   * @default false
   */
  defaultExpanded?: boolean;
}

const Search = React.forwardRef<HTMLInputElement, SearchProps>(
  (
    {
      className,
      showClearButton = true,
      onClear,
      searchIcon,
      value,
      defaultValue,
      onChange,
      placeholder = "Search...",
      variant = "default",
      expanded: controlledExpanded,
      onExpandedChange,
      defaultExpanded = false,
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = React.useState(
      defaultValue?.toString() || ""
    );
    const [internalExpanded, setInternalExpanded] = React.useState(defaultExpanded);
    const isControlled = value !== undefined;
    const isExpandedControlled = controlledExpanded !== undefined;
    const currentValue = isControlled ? value?.toString() || "" : internalValue;
    const isExpanded = isExpandedControlled ? controlledExpanded : internalExpanded;
    const inputRef = React.useRef<HTMLInputElement>(null);
    const checkboxRef = React.useRef<HTMLInputElement>(null);
    const containerRef = React.useRef<HTMLDivElement>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setInternalValue(e.target.value);
      }
      onChange?.(e);
    };

    const handleClear = () => {
      // Update internal state if uncontrolled
      if (!isControlled) {
        setInternalValue("");
      }

      // Trigger onChange with empty value
      // This is critical for controlled components - parent must update value prop
      if (onChange && inputRef.current) {
        // Create a proper React change event
        const event = {
          target: inputRef.current,
          currentTarget: inputRef.current,
        } as React.ChangeEvent<HTMLInputElement>;

        // Set the value property on the target
        Object.defineProperty(event.target, "value", {
          value: "",
          writable: false,
          enumerable: true,
          configurable: true,
        });
        Object.defineProperty(event.currentTarget, "value", {
          value: "",
          writable: false,
          enumerable: true,
          configurable: true,
        });

        onChange(event);
      }

      // For uncontrolled, also clear the DOM directly
      if (!isControlled && inputRef.current) {
        inputRef.current.value = "";
      }

      onClear?.();
      inputRef.current?.focus();
    };

    const hasValue = currentValue.length > 0;

    const handleExpandedChange = (newExpanded: boolean) => {
      if (!isExpandedControlled) {
        setInternalExpanded(newExpanded);
      }
      onExpandedChange?.(newExpanded);
      if (newExpanded && inputRef.current) {
        // Focus input when expanded
        setTimeout(() => inputRef.current?.focus(), 100);
      }
    };

    // Expandable variant
    if (variant === "expandable") {
      return (
        <div
          ref={containerRef}
          className={cn("relative w-fit", className)}
        >
          {/* Main search box - clickable to expand/collapse */}
          <div
            onClick={() => handleExpandedChange(!isExpanded)}
            className={cn(
              "relative flex items-center justify-center cursor-pointer",
              "h-12 rounded-full bg-foreground transition-all duration-300 ease-in-out",
              isExpanded ? "w-[230px]" : "w-12"
            )}
          >
            {/* Icon Container - Left */}
            <div
              className={cn(
                "flex items-center justify-center transition-all duration-300 ease-in-out",
                isExpanded ? "pl-2" : "pl-0"
              )}
            >
              <div className="flex items-center justify-center w-10 h-10">
                {searchIcon || (
                  <SearchIcon className="h-5 w-5 text-background" />
                )}
              </div>
            </div>

          {/* Input */}
          <input
            ref={(el) => {
              if (typeof ref === "function") {
                ref(el);
              } else if (ref) {
                (ref as React.MutableRefObject<HTMLInputElement | null>).current =
                  el;
              }
              inputRef.current = el;
            }}
            type="search"
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            onClick={(e) => {
              // Prevent collapse when clicking on input
              e.stopPropagation();
            }}
            onKeyDown={props.onKeyDown}
            className={cn(
                "bg-transparent border-0 outline-none",
                "text-sm leading-normal text-background",
                "placeholder:text-background/80",
                "transition-all duration-300 ease-in-out",
                // Hide browser's default clear button
                "[&::-webkit-search-cancel-button]:appearance-none",
                "[&::-webkit-search-decoration]:appearance-none",
                "[&::-webkit-search-results-button]:appearance-none",
                "[&::-webkit-search-results-decoration]:appearance-none",
                isExpanded
                  ? "w-[170px] h-full pl-3 pr-2 opacity-100"
                  : "w-0 h-0 opacity-0 pointer-events-none"
              )}
              {...props}
            />

            {/* Clear Button (only when expanded and has value) - Right */}
            {isExpanded && showClearButton && hasValue && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className={cn(
                  "absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full",
                  "hover:bg-background/20 text-background",
                  "focus-visible:ring-0 focus-visible:ring-offset-0"
                )}
                onClick={(e) => {
                  e.stopPropagation();
                  handleClear();
                }}
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>
        </div>
      );
    }

    // Default variant
    return (
      <div className={cn("relative w-full", className)}>
        {/* Main search box */}
        <div
          className={cn(
            "relative flex items-center",
            "h-12 rounded-full bg-foreground transition-all duration-300 ease-in-out"
          )}
        >
          {/* Icon Container - Left */}
          <div className="flex items-center justify-center pl-2">
            <div className="flex items-center justify-center w-10 h-10">
              {searchIcon || (
                <SearchIcon className="h-5 w-5 text-background" />
              )}
            </div>
          </div>

          {/* Input */}
          <input
            ref={(el) => {
              if (typeof ref === "function") {
                ref(el);
              } else if (ref) {
                (ref as React.MutableRefObject<HTMLInputElement | null>).current =
                  el;
              }
              inputRef.current = el;
            }}
            type="search"
            placeholder={placeholder}
            value={value}
            defaultValue={defaultValue}
            onChange={handleChange}
            onKeyDown={props.onKeyDown}
            className={cn(
              "flex-1 bg-transparent border-0 outline-none",
              "text-sm leading-normal text-background",
              "placeholder:text-background/80",
              "h-full pl-3",
              // Hide browser's default clear button
              "[&::-webkit-search-cancel-button]:appearance-none",
              "[&::-webkit-search-decoration]:appearance-none",
              "[&::-webkit-search-results-button]:appearance-none",
              "[&::-webkit-search-results-decoration]:appearance-none",
              showClearButton && hasValue ? "pr-2" : "pr-3"
            )}
            {...props}
          />

          {/* Clear Button - Right */}
          {showClearButton && hasValue && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className={cn(
                "h-6 w-6 rounded-full mr-2",
                "hover:bg-background/20 text-background",
                "focus-visible:ring-0 focus-visible:ring-offset-0"
              )}
              onClick={handleClear}
              aria-label="Clear search"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </div>
    );
  }
);

Search.displayName = "Search";

export { Search };
