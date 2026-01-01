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
const TooltipDelayContext = createContext<number | undefined>(undefined);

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
    const autoCloseTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;

    const handleOpenChange = (newOpen: boolean) => {
      // #region agent log
      fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'tooltip.tsx:handleOpenChange',message:'Tooltip open state changed',data:{newOpen,isControlled,previousOpen:isOpen,delayDuration},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'E'})}).catch(()=>{});
      // #endregion
      if (!isControlled) {
        setInternalOpen(newOpen);
      }
      onOpenChange?.(newOpen);
    };

    // Expose force update function via context and auto-close
    React.useEffect(() => {
      if (isOpen) {
        const interval = setInterval(() => {
          setForceUpdate(Date.now());
        }, 16); // ~60fps

        // Auto-close after 3 seconds
        autoCloseTimeoutRef.current = setTimeout(() => {
          // #region agent log
          fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'tooltip.tsx:autoClose',message:'Auto-closing tooltip after 3 seconds',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'I'})}).catch(()=>{});
          // #endregion
          if (!isControlled) {
            setInternalOpen(false);
          }
          onOpenChange?.(false);
        }, 3000);

        return () => {
          clearInterval(interval);
          if (autoCloseTimeoutRef.current) {
            clearTimeout(autoCloseTimeoutRef.current);
            autoCloseTimeoutRef.current = null;
          }
        };
      } else {
        // Clear auto-close timeout if tooltip closes before 3 seconds
        if (autoCloseTimeoutRef.current) {
          clearTimeout(autoCloseTimeoutRef.current);
          autoCloseTimeoutRef.current = null;
        }
      }
    }, [isOpen, isControlled, onOpenChange]);

    return (
      <TooltipDelayContext.Provider value={delayDuration}>
        <TooltipContext.Provider value={{ open: isOpen, onOpenChange: handleOpenChange, triggerRef, forceUpdate }}>
          <div ref={ref} className={cn("", className)} {...props} />
        </TooltipContext.Provider>
      </TooltipDelayContext.Provider>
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

    const delayTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
    const tooltipDelay = React.useContext(TooltipDelayContext) || 700;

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
      // #region agent log
      fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'tooltip.tsx:handleMouseEnter',message:'Mouse entered tooltip trigger',data:{tooltipDelay,hasExistingTimeout:!!delayTimeoutRef.current,currentOpen:context.open},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
      // #endregion
      // Clear any existing timeout
      if (delayTimeoutRef.current) {
        clearTimeout(delayTimeoutRef.current);
      }
      // Set delay before showing tooltip
      delayTimeoutRef.current = setTimeout(() => {
        // #region agent log
        fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'tooltip.tsx:delayTimeout',message:'Delay timeout completed, opening tooltip',data:{tooltipDelay},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
        // #endregion
        context.onOpenChange(true);
      }, tooltipDelay);
    };

    const handleMouseLeave = () => {
      // #region agent log
      fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'tooltip.tsx:handleMouseLeave',message:'Mouse left tooltip trigger',data:{hasTimeout:!!delayTimeoutRef.current,currentOpen:context.open},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'C'})}).catch(()=>{});
      // #endregion
      // Clear delay timeout if mouse leaves before delay completes
      if (delayTimeoutRef.current) {
        clearTimeout(delayTimeoutRef.current);
        delayTimeoutRef.current = null;
      }
      context.onOpenChange(false);
    };

    const handleClick = () => {
      // #region agent log
      fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'tooltip.tsx:handleClick',message:'Tooltip trigger clicked',data:{hasTimeout:!!delayTimeoutRef.current,currentOpen:context.open},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'D'})}).catch(()=>{});
      // #endregion
      // Clear delay timeout
      if (delayTimeoutRef.current) {
        clearTimeout(delayTimeoutRef.current);
        delayTimeoutRef.current = null;
      }
      // Close tooltip on click
      context.onOpenChange(false);
    };

    const handleFocus = () => {
      // Clear any existing timeout
      if (delayTimeoutRef.current) {
        clearTimeout(delayTimeoutRef.current);
      }
      delayTimeoutRef.current = setTimeout(() => {
        context.onOpenChange(true);
      }, tooltipDelay);
    };

    const handleBlur = () => {
      // Clear delay timeout
      if (delayTimeoutRef.current) {
        clearTimeout(delayTimeoutRef.current);
        delayTimeoutRef.current = null;
      }
      if (context.open !== undefined && context.open) return; // Let controlled open prop handle it
      context.onOpenChange(false);
    };

    // Cleanup timeout on unmount
    React.useEffect(() => {
      return () => {
        if (delayTimeoutRef.current) {
          clearTimeout(delayTimeoutRef.current);
        }
      };
    }, []);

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
        onClick: (e: React.MouseEvent) => {
          // #region agent log
          fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'tooltip.tsx:TooltipTrigger onClick',message:'TooltipTrigger onClick handler called',data:{hasChildOnClick:!!children.props.onClick,eventType:e?.type,isDefaultPrevented:e?.defaultPrevented,isPropagationStopped:e?.isPropagationStopped()},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'})}).catch(()=>{});
          // #endregion
          children.props.onClick?.(e);
          // #region agent log
          fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'tooltip.tsx:TooltipTrigger onClick',message:'After calling child onClick',data:{},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'})}).catch(()=>{});
          // #endregion
          handleClick();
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
        onClick={handleClick}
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

type TooltipVariant =
  | "default"
  | "classic-1"
  | "classic-2"
  | "classic-3"
  | "classic-4"
  | "classic-5"
  | "round"
  | "round-2"
  | "round-3"
  | "round-4"
  | "round-5"
  | "curved";

interface TooltipContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  alignOffset?: number;
  variant?: TooltipVariant;
}

const TooltipContent = React.forwardRef<HTMLDivElement, TooltipContentProps>(
  ({ className, side = "top", align = "center", sideOffset = 4, alignOffset = 0, variant = "default", ...props }, ref) => {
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

    // Adjust sideOffset for variants that need more spacing for their pointers
    const adjustedSideOffset = variant?.startsWith("round")
      ? Math.max(sideOffset, 10) // Round variants need space for pointer
      : sideOffset;

    const position = usePosition(context.triggerRef, contentRef, {
      placement: `${side}${align !== "center" ? `-${align}` : ""}` as any,
      offset: adjustedSideOffset,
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

    // Handle mouse enter/leave on tooltip content to keep it open when hovering over it
    const handleContentMouseEnter = () => {
      // Keep tooltip open when hovering over content
    };

    const handleContentMouseLeave = () => {
      context.onOpenChange(false);
    };

    // Note: useClickOutside is disabled for hover-based tooltips
    // Only use it if you want click-to-dismiss behavior

    // #region agent log
    React.useEffect(() => {
      fetch('http://127.0.0.1:7250/ingest/6e8406b5-320d-458b-ae89-824b381f96f0',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'tooltip.tsx:TooltipContent-render',message:'TooltipContent render check',data:{isOpen:context.open,side,align,sideOffset,alignOffset},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'F'})}).catch(()=>{});
    }, [context.open, side, align, sideOffset, alignOffset]);
    // #endregion

    if (!context.open) return null;

    // Base classes - only apply default animation if variant is default
    const getBaseClasses = () => {
      if (variant === "default") {
        return "z-50 overflow-hidden rounded-md border border-border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95";
      }
      return "z-50 overflow-visible border border-border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md";
    };

    const baseClasses = getBaseClasses();

    // Render pointer based on variant
    const renderPointer = () => {
      const isOpen = context.open;

      // Helper to get pointer classes for rotated square approach
      const getPointerClasses = () => {
        const pointerClasses = {
          top: "bottom-0 left-1/2 -translate-x-1/2 w-2.5 translate-y-full",
          bottom: "top-0 left-1/2 -translate-x-1/2 w-2.5 -translate-y-full",
          left: "right-0 top-1/2 -translate-y-1/2 h-2.5 -mr-px translate-x-full",
          right: "left-0 top-1/2 -translate-y-1/2 h-2.5 -ml-px -translate-x-full",
        };

        const rotateClasses = {
          top: "origin-top-left -rotate-45",
          bottom: "origin-bottom-left rotate-45",
          left: "origin-top-left rotate-45",
          right: "origin-top-right -rotate-45",
        };

        return {
          container: pointerClasses[side],
          rotate: rotateClasses[side],
        };
      };

      const getAnimationTransform = () => {
        if (!isOpen) {
          return side === "top"
            ? "translateY(-5px)"
            : side === "bottom"
            ? "translateY(5px)"
            : side === "left"
            ? "translateX(-5px)"
            : "translateX(5px)";
        }
        return undefined;
      };

      // Classic, Round, and Curved variants - all use rotated square pointer
      if (
        variant?.startsWith("classic-") ||
        variant?.startsWith("round") ||
        variant === "curved"
      ) {
        const pointer = getPointerClasses();

        return (
          <div
            className={`absolute pointer-events-none transition-all duration-300 overflow-hidden inline-flex justify-center items-center ${pointer.container}`}
            style={{
              opacity: isOpen ? 1 : 0,
              transform: getAnimationTransform(),
            }}
          >
            <div
              className={`w-1.5 h-1.5 transform bg-popover border border-border ${pointer.rotate}`}
            />
          </div>
        );
      }


      return null;
    };

    return (
      <Portal>
        <div
          ref={mergedContentRef}
          className={cn(baseClasses, className)}
          data-tooltip-variant={variant !== "default" ? variant : undefined}
          data-state={context.open ? "open" : "closed"}
          data-side={side}
          style={{
            position: 'fixed',
            top: position.top,
            left: position.left,
            transformOrigin: position.transformOrigin,
          }}
          onMouseEnter={handleContentMouseEnter}
          onMouseLeave={handleContentMouseLeave}
          {...props}
        >
          {props.children}
          {renderPointer()}
        </div>
      </Portal>
    );
  }
);
TooltipContent.displayName = "TooltipContent";

// TooltipProvider is not needed in our custom implementation since we handle context internally
const TooltipProvider = ({ children, delayDuration }: { children: React.ReactNode; delayDuration?: number }) => {
  return <>{children}</>;
};

export type { TooltipVariant };
export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
