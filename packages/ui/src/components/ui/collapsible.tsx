import * as React from "react";
import { useState, createContext, useContext } from "react";
import { Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";

interface CollapsibleContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const CollapsibleContext = createContext<CollapsibleContextValue | undefined>(undefined);

interface CollapsibleProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const Collapsible = React.forwardRef<HTMLDivElement, CollapsibleProps>(
  ({ className, open, defaultOpen = false, onOpenChange, ...props }, ref) => {
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;

    const handleOpenChange = (newOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(newOpen);
      }
      onOpenChange?.(newOpen);
    };

    return (
      <CollapsibleContext.Provider value={{ open: isOpen, onOpenChange: handleOpenChange }}>
        <div ref={ref} className={cn("", className)} {...props} />
      </CollapsibleContext.Provider>
    );
  }
);
Collapsible.displayName = "Collapsible";

const CollapsibleTrigger = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ className, onClick, ...props }, ref) => {
    const context = useContext(CollapsibleContext);
    if (!context) {
      throw new Error("CollapsibleTrigger must be used within a Collapsible");
    }

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      context.onOpenChange(!context.open);
      onClick?.(event);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-expanded={context.open}
        className={cn("", className)}
        onClick={handleClick}
        {...props}
      />
    );
  }
);
CollapsibleTrigger.displayName = "CollapsibleTrigger";

const CollapsibleContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => {
    const context = useContext(CollapsibleContext);
    if (!context) {
      throw new Error("CollapsibleContent must be used within a Collapsible");
    }

    if (!context.open) return null;

    return (
      <div
        ref={ref}
        className={cn(
          "overflow-hidden transition-all duration-200 ease-in-out",
          context.open ? "animate-in slide-in-from-top-2" : "animate-out slide-out-to-top-2",
          className
        )}
        {...props}
      />
    );
  }
);
CollapsibleContent.displayName = "CollapsibleContent";

interface CollapsibleIconProps extends React.HTMLAttributes<HTMLDivElement> {
  className?: string;
  size?: number;
}

const CollapsibleIcon = React.forwardRef<HTMLDivElement, CollapsibleIconProps>(
  ({ className, size = 20, ...props }, ref) => {
    const context = useContext(CollapsibleContext);
    if (!context) {
      throw new Error("CollapsibleIcon must be used within a Collapsible");
    }

    return (
      <div
        ref={ref}
        className={cn("relative inline-flex items-center justify-center", className)}
        {...props}
      >
        {/* Animated burger icon that transforms to X */}
        <div className="relative w-5 h-5">
          {/* Top line */}
          <span
            className={cn(
              "absolute top-0 left-0 w-full h-0.5 bg-current transition-all duration-300 ease-in-out",
              context.open && "top-1/2 -translate-y-1/2 rotate-45"
            )}
          />
          {/* Middle line */}
          <span
            className={cn(
              "absolute top-1/2 left-0 w-full h-0.5 -translate-y-1/2 bg-current transition-all duration-300 ease-in-out",
              context.open && "opacity-0"
            )}
          />
          {/* Bottom line */}
          <span
            className={cn(
              "absolute bottom-0 left-0 w-full h-0.5 bg-current transition-all duration-300 ease-in-out",
              context.open && "bottom-1/2 translate-y-1/2 -rotate-45"
            )}
          />
        </div>
      </div>
    );
  }
);
CollapsibleIcon.displayName = "CollapsibleIcon";

export { Collapsible, CollapsibleTrigger, CollapsibleContent, CollapsibleIcon };
