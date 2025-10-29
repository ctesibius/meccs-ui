import * as React from "react";
import { useState, createContext, useContext } from "react";

import { cn } from "@/lib/utils";
import { Portal } from "@/hooks/use-portal";
import { usePosition } from "@/hooks/use-position";
import { useClickOutside } from "@/hooks/use-click-outside";

interface PopoverContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
}

const PopoverContext = createContext<PopoverContextValue | undefined>(undefined);

interface PopoverProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const Popover = React.forwardRef<HTMLDivElement, PopoverProps>(
  ({ className, open, defaultOpen = false, onOpenChange, ...props }, ref) => {
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const triggerRef = React.useRef<HTMLElement>(null);
    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;

    const handleOpenChange = (newOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(newOpen);
      }
      onOpenChange?.(newOpen);
    };

    return (
      <PopoverContext.Provider value={{ open: isOpen, onOpenChange: handleOpenChange, triggerRef }}>
        <div ref={ref} className={cn("", className)} {...props} />
      </PopoverContext.Provider>
    );
  }
);
Popover.displayName = "Popover";

interface PopoverTriggerProps extends React.HTMLAttributes<HTMLElement> {
  asChild?: boolean;
}

const PopoverTrigger = React.forwardRef<HTMLElement, PopoverTriggerProps>(
  ({ className, asChild = false, children, ...props }, ref) => {
    const context = useContext(PopoverContext);
    if (!context) {
      throw new Error("PopoverTrigger must be used within a Popover");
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

    const handleClick = () => {
      context.onOpenChange(!context.open);
    };

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children, {
        ...children.props,
        ref: combinedRef,
        ...props,
        onClick: (e: React.MouseEvent) => {
          children.props.onClick?.(e);
          handleClick();
        },
      } as any);
    }

    return (
      <div
        ref={combinedRef as React.Ref<HTMLDivElement>}
        className={cn("", className)}
        onClick={handleClick}
        {...props}
      >
        {children}
      </div>
    );
  }
);
PopoverTrigger.displayName = "PopoverTrigger";

interface PopoverContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  alignOffset?: number;
  preferredPosition?: 'cursor' | 'trigger';
  showArrow?: boolean;
}

const PopoverContent = React.forwardRef<HTMLDivElement, PopoverContentProps>(
  ({ className, side = "bottom", align = "center", sideOffset = 4, alignOffset = 0, preferredPosition = 'trigger', showArrow = true, children, ...props }, ref) => {
    const context = useContext(PopoverContext);
    if (!context) {
      throw new Error("PopoverContent must be used within a Popover");
    }

    const contentRef = React.useRef<HTMLDivElement>(null);

    // Use appropriate placement based on preferredPosition
    const effectivePlacement = preferredPosition === 'cursor'
      ? 'bottom'
      : side;

    const position = usePosition(context.triggerRef, contentRef, {
      placement: effectivePlacement as any,
      offset: sideOffset,
      enabled: context.open,
    });

    useClickOutside({
      ref: contentRef,
      handler: () => context.onOpenChange(false),
      enabled: context.open,
    });

    if (!context.open) return null;

    // Determine arrow side based on placement
    const arrowSide = effectivePlacement.split('-')[0] as "top" | "bottom" | "left" | "right";

    return (
      <Portal>
        <div
          ref={contentRef}
          className={cn(
            "z-50 w-72 rounded-md border bg-popover text-popover-foreground shadow-md outline-none animate-in fade-in-0 zoom-in-95",
            "relative",
            className
          )}
          style={{
            position: 'fixed',
            top: position.top,
            left: position.left,
            transformOrigin: position.transformOrigin,
          }}
          {...props}
        >
          {children}
          {showArrow && (
            <div
              className="absolute w-3 h-3 bg-popover border-t border-l rotate-45 pointer-events-none"
              style={{
                [arrowSide === 'top' ? 'bottom' : arrowSide === 'bottom' ? 'top' : arrowSide === 'left' ? 'right' : 'left']: '-6px',
                [arrowSide === 'top' || arrowSide === 'bottom' ? 'left' : 'top']: '1rem',
              }}
            />
          )}
        </div>
      </Portal>
    );
  }
);
PopoverContent.displayName = "PopoverContent";

export { Popover, PopoverTrigger, PopoverContent };
