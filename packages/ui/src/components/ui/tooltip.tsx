import * as React from "react";
import { useState, createContext, useContext } from "react";

import { cn } from "@/lib/utils";
import { Portal } from "@/hooks/use-portal";
import { usePosition } from "@/hooks/use-position";
import { useClickOutside } from "@/hooks/use-click-outside";

interface TooltipContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
  forceUpdate?: number;
}

const TooltipContext = createContext<TooltipContextValue | undefined>(undefined);

interface TooltipProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  delayDuration?: number;
}

const Tooltip = React.forwardRef<HTMLDivElement, TooltipProps>(
  ({ className, open, defaultOpen = false, onOpenChange, delayDuration = 700, ...props }, ref) => {
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const [forceUpdate, setForceUpdate] = useState(0);
    const triggerRef = React.useRef<HTMLElement>(null);
    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;

    const handleOpenChange = (newOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(newOpen);
      }
      onOpenChange?.(newOpen);
    };

    // Expose force update function via context
    React.useEffect(() => {
      if (isOpen) {
        const interval = setInterval(() => {
          setForceUpdate(Date.now());
        }, 16); // ~60fps
        return () => clearInterval(interval);
      }
    }, [isOpen]);

    return (
      <TooltipContext.Provider value={{ open: isOpen, onOpenChange: handleOpenChange, triggerRef, forceUpdate }}>
        <div ref={ref} className={cn("", className)} {...props} />
      </TooltipContext.Provider>
    );
  }
);
Tooltip.displayName = "Tooltip";

interface TooltipTriggerProps extends React.HTMLAttributes<HTMLElement> {
  asChild?: boolean;
}

const TooltipTrigger = React.forwardRef<HTMLElement, TooltipTriggerProps>(
  ({ className, asChild = false, children, ...props }, ref) => {
    const context = useContext(TooltipContext);
    if (!context) {
      throw new Error("TooltipTrigger must be used within a Tooltip");
    }

    const combinedRef = React.useMemo(() => {
      return (node: HTMLElement | null) => {
        context.triggerRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      };
    }, [ref, context.triggerRef]);

    const handleMouseEnter = () => {
      if (context.open !== undefined && !context.open) return; // Let controlled open prop handle it
      context.onOpenChange(true);
    };

    const handleMouseLeave = () => {
      if (context.open !== undefined && context.open) return; // Let controlled open prop handle it
      context.onOpenChange(false);
    };

    const handleFocus = () => {
      context.onOpenChange(true);
    };

    const handleBlur = () => {
      if (context.open !== undefined && context.open) return; // Let controlled open prop handle it
      context.onOpenChange(false);
    };

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children, {
        ref: combinedRef,
        ...children.props,
        ...props,
        onMouseEnter: (e: React.MouseEvent) => {
          children.props.onMouseEnter?.(e);
          handleMouseEnter();
        },
        onMouseLeave: (e: React.MouseEvent) => {
          children.props.onMouseLeave?.(e);
          handleMouseLeave();
        },
        onFocus: (e: React.FocusEvent) => {
          children.props.onFocus?.(e);
          handleFocus();
        },
        onBlur: (e: React.FocusEvent) => {
          children.props.onBlur?.(e);
          handleBlur();
        },
      } as any);
    }

    return (
      <div
        ref={combinedRef as React.Ref<HTMLDivElement>}
        className={cn("", className)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        {...props}
      >
        {children}
      </div>
    );
  }
);
TooltipTrigger.displayName = "TooltipTrigger";

interface TooltipContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  alignOffset?: number;
}

const TooltipContent = React.forwardRef<HTMLDivElement, TooltipContentProps>(
  ({ className, side = "top", align = "center", sideOffset = 4, alignOffset = 0, ...props }, ref) => {
    const context = useContext(TooltipContext);
    if (!context) {
      throw new Error("TooltipContent must be used within a Tooltip");
    }

    const contentRef = React.useRef<HTMLDivElement>(null);

    // Merge contentRef with forwarded ref
    const mergedContentRef = React.useCallback(
      (node: HTMLDivElement | null) => {
        contentRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      },
      [ref]
    );

    const position = usePosition(context.triggerRef, contentRef, {
      placement: `${side}${align !== "center" ? `-${align}` : ""}` as any,
      offset: sideOffset,
      enabled: context.open,
    });

    // Force position update when forceUpdate changes
    React.useEffect(() => {
      if (context.forceUpdate && context.open) {
        // Force a re-calculation by triggering a refocus on the trigger
        // This will cause usePosition to recalculate
        window.dispatchEvent(new Event('resize'));
      }
    }, [context.forceUpdate, context.open]);

    useClickOutside({
      ref: contentRef,
      handler: () => context.onOpenChange(false),
      enabled: context.open,
    });

    if (!context.open) return null;

    return (
      <Portal>
        <div
          ref={mergedContentRef}
          className={cn(
            "z-50 overflow-hidden rounded-md border border-border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95",
            className
          )}
          style={{
            position: 'fixed',
            top: position.top,
            left: position.left,
            transformOrigin: position.transformOrigin,
          }}
          {...props}
        />
      </Portal>
    );
  }
);
TooltipContent.displayName = "TooltipContent";

// TooltipProvider is not needed in our custom implementation since we handle context internally
const TooltipProvider = ({ children, delayDuration }: { children: React.ReactNode; delayDuration?: number }) => {
  return <>{children}</>;
};

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
