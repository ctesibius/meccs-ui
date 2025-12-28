import * as React from "react";
import { useState, createContext, useContext, useRef } from "react";
import { Check, ChevronRight, Circle, MoreHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";
import { Portal } from "@/hooks/use-portal";
import { usePosition } from "@/hooks/use-position";
import { useClickOutside } from "@/hooks/use-click-outside";
import { useKeyboard } from "@/hooks/use-keyboard";

interface DropdownMenuContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
  closeSiblingSubmenus?: (exceptId?: string) => void;
  registerSubmenu?: (id: string, closeFn: () => void) => void;
  unregisterSubmenu?: (id: string) => void;
}

const DropdownMenuContext = createContext<DropdownMenuContextValue | undefined>(undefined);

interface DropdownMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const DropdownMenu = React.forwardRef<HTMLDivElement, DropdownMenuProps>(
  ({ className, open, defaultOpen = false, onOpenChange, ...props }, ref) => {
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const triggerRef = React.useRef<HTMLElement>(null);
    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;
    const submenusRef = React.useRef<Map<string, () => void>>(new Map());

    const handleOpenChange = (newOpen: boolean) => {
      if (!isControlled) {
        setInternalOpen(newOpen);
      }
      onOpenChange?.(newOpen);
    };

    const registerSubmenu = React.useCallback((id: string, closeFn: () => void) => {
      submenusRef.current.set(id, closeFn);
    }, []);

    const unregisterSubmenu = React.useCallback((id: string) => {
      submenusRef.current.delete(id);
    }, []);

    const closeSiblingSubmenus = React.useCallback((exceptId?: string) => {
      submenusRef.current.forEach((closeFn, id) => {
        if (id !== exceptId) {
          closeFn();
        }
      });
    }, []);

    return (
      <DropdownMenuContext.Provider value={{
        open: isOpen,
        onOpenChange: handleOpenChange,
        triggerRef,
        registerSubmenu,
        unregisterSubmenu,
        closeSiblingSubmenus,
      }}>
        <div ref={ref} className={cn("", className)} {...props} />
      </DropdownMenuContext.Provider>
    );
  }
);
DropdownMenu.displayName = "DropdownMenu";

interface DropdownMenuTriggerProps extends React.HTMLAttributes<HTMLElement> {
  asChild?: boolean;
}

const DropdownMenuTrigger = React.forwardRef<HTMLElement, DropdownMenuTriggerProps>(
  ({ className, asChild = false, children, ...props }, ref) => {
    const context = useContext(DropdownMenuContext);
    if (!context) {
      throw new Error("DropdownMenuTrigger must be used within a DropdownMenu");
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
DropdownMenuTrigger.displayName = "DropdownMenuTrigger";

interface DropdownMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  alignOffset?: number;
}

const DropdownMenuContent = React.forwardRef<HTMLDivElement, DropdownMenuContentProps>(
  ({ className, side = "bottom", align = "end", sideOffset = 4, alignOffset = 0, ...props }, ref) => {
    const context = useContext(DropdownMenuContext);
    if (!context) {
      throw new Error("DropdownMenuContent must be used within a DropdownMenu");
    }

    const contentRef = React.useRef<HTMLDivElement>(null);

    // Check if we have a trigger - if not, render inline (for use inside Popover, etc.)
    const hasTrigger = !!context.triggerRef.current;

    const placement = `${side}${align !== "center" ? `-${align}` : ""}` as any;
    const position = usePosition(context.triggerRef, contentRef, {
      placement,
      offset: sideOffset,
      enabled: context.open && hasTrigger,
      autoFlip: true, // Enable automatic overflow detection and direction switching
    });

    useClickOutside({
      ref: contentRef,
      handler: () => context.onOpenChange(false),
      enabled: context.open,
    });

    useKeyboard({
      Escape: () => context.onOpenChange(false),
    }, { enabled: context.open });

    if (!context.open) return null;

    // If no trigger, render inline (relative positioning)
    if (!hasTrigger) {
      return (
        <div
          ref={(node) => {
            contentRef.current = node;
            if (typeof ref === 'function') {
              ref(node);
            } else if (ref) {
              ref.current = node;
            }
          }}
          className={cn(
            "min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md",
            className
          )}
          {...props}
        />
      );
    }

    // With trigger, use Portal and fixed positioning
    return (
      <Portal>
        <div
          ref={(node) => {
            contentRef.current = node;
            if (typeof ref === 'function') {
              ref(node);
            } else if (ref) {
              ref.current = node;
            }
          }}
          className={cn(
            "z-50 min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md",
            className
          )}
          style={{
            position: 'fixed',
            top: `${position.top}px`,
            left: `${position.left}px`,
            zIndex: 9998,
            transformOrigin: position.transformOrigin,
          }}
          {...props}
        />
      </Portal>
    );
  }
);
DropdownMenuContent.displayName = "DropdownMenuContent";

interface DropdownMenuItemProps extends React.HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
  inset?: boolean;
  variant?: "default" | "destructive";
}

const DropdownMenuItem = React.forwardRef<HTMLDivElement, DropdownMenuItemProps>(
  ({ className, disabled = false, inset = false, variant = "default", ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none menu-item-hover",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        disabled && "pointer-events-none opacity-50",
        inset && "pl-8",
        variant === "destructive" && "text-destructive",
        className
      )}
      data-disabled={disabled ? "true" : undefined}
      tabIndex={disabled ? -1 : 0}
      {...props}
    />
  )
);
DropdownMenuItem.displayName = "DropdownMenuItem";

interface DropdownMenuCheckboxItemProps extends React.HTMLAttributes<HTMLDivElement> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const DropdownMenuCheckboxItem = React.forwardRef<HTMLDivElement, DropdownMenuCheckboxItemProps>(
  ({ className, children, checked, onCheckedChange, ...props }, ref) => {
    const handleClick = () => {
      onCheckedChange?.(!checked);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex cursor-default select-none items-center rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none menu-item-hover",
          className
        )}
        data-selected={checked ? "true" : undefined}
        onClick={handleClick}
        {...props}
      >
        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
          {checked && <Check className="h-4 w-4" />}
        </span>
        {children}
      </div>
    );
  }
);
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";

interface DropdownMenuRadioItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

const DropdownMenuRadioItem = React.forwardRef<HTMLDivElement, DropdownMenuRadioItemProps>(
  ({ className, children, value, ...props }, ref) => {
    // Check if this item is selected (you may need to pass this from parent context)
    // For now, we'll rely on data-selected attribute if provided
    return (
      <div
        ref={ref}
        className={cn(
          "relative flex cursor-default select-none items-center rounded-sm py-1.5 pr-2 pl-8 text-sm outline-none menu-item-hover",
          className
        )}
        {...props}
      >
        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
          <Circle className="h-2 w-2 fill-current" />
        </span>
        {children}
      </div>
    );
  }
);
DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";

interface DropdownMenuLabelProps extends React.HTMLAttributes<HTMLDivElement> {
  inset?: boolean;
}

const DropdownMenuLabel = React.forwardRef<HTMLDivElement, DropdownMenuLabelProps>(
  ({ className, inset = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("px-2 py-1.5 text-sm font-semibold", inset && "pl-8", className)}
      {...props}
    />
  )
);
DropdownMenuLabel.displayName = "DropdownMenuLabel";

interface DropdownMenuSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {}

const DropdownMenuSeparator = React.forwardRef<HTMLDivElement, DropdownMenuSeparatorProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
);
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";

interface DropdownMenuShortcutProps extends React.HTMLAttributes<HTMLSpanElement> {}

const DropdownMenuShortcut = React.forwardRef<HTMLSpanElement, DropdownMenuShortcutProps>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      className={cn("ml-auto text-xs tracking-widest opacity-60", className)}
      {...props}
    />
  )
);
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";

interface DropdownMenuSubProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const DropdownMenuSub = React.forwardRef<HTMLDivElement, DropdownMenuSubProps>(
  ({ className, open, defaultOpen = false, onOpenChange, ...props }, ref) => {
    const [internalOpen, setInternalOpen] = useState(defaultOpen);
    const triggerRef = React.useRef<HTMLElement>(null);
    const isControlled = open !== undefined;
    const isOpen = isControlled ? open : internalOpen;
    const parentContext = useContext(DropdownMenuContext);
    const submenuId = React.useId();
    const stateRef = React.useRef({ isControlled, onOpenChange });

    React.useEffect(() => {
      stateRef.current = { isControlled, onOpenChange };
    }, [isControlled, onOpenChange]);

    const closeThisSubmenu = React.useCallback(() => {
      const state = stateRef.current;
      if (!state.isControlled) {
        setInternalOpen(false);
      }
      state.onOpenChange?.(false);
    }, []);

    const handleOpenChange = (newOpen: boolean) => {
      // Close sibling submenus when this one opens (before opening this one)
      if (newOpen && parentContext?.closeSiblingSubmenus) {
        parentContext.closeSiblingSubmenus(submenuId);
      }

      if (!isControlled) {
        setInternalOpen(newOpen);
      }
      onOpenChange?.(newOpen);
    };

    React.useEffect(() => {
      if (parentContext?.registerSubmenu) {
        parentContext.registerSubmenu(submenuId, closeThisSubmenu);
      }
      return () => {
        if (parentContext?.unregisterSubmenu) {
          parentContext.unregisterSubmenu(submenuId);
        }
      };
    }, [submenuId, closeThisSubmenu, parentContext]);

    return (
      <DropdownMenuContext.Provider value={{ open: isOpen, onOpenChange: handleOpenChange, triggerRef }}>
        <div ref={ref} className={cn("", className)} {...props} />
      </DropdownMenuContext.Provider>
    );
  }
);
DropdownMenuSub.displayName = "DropdownMenuSub";

interface DropdownMenuSubTriggerProps extends React.HTMLAttributes<HTMLDivElement> {}

const DropdownMenuSubTrigger = React.forwardRef<HTMLDivElement, DropdownMenuSubTriggerProps>(
  ({ className, children, ...props }, ref) => {
    const context = useContext(DropdownMenuContext);
    if (!context) {
      throw new Error("DropdownMenuSubTrigger must be used within a DropdownMenuSub");
    }

    const combinedRef = React.useMemo(() => {
      return (node: HTMLDivElement | null) => {
        if (node) {
          context.triggerRef.current = node;
        }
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

    const handleMouseEnter = () => {
      if (!context.open) {
        context.onOpenChange(true);
      }
    };

    return (
      <div
        ref={combinedRef}
        className={cn(
          "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none menu-item-hover",
          className
        )}
        data-selected={context.open ? "true" : undefined}
        onClick={handleClick}
        onMouseEnter={handleMouseEnter}
        {...props}
      >
        {children}
        <ChevronRight className="ml-auto h-4 w-4" />
      </div>
    );
  }
);
DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";

interface DropdownMenuSubContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  alignOffset?: number;
}

const DropdownMenuSubContent = React.forwardRef<HTMLDivElement, DropdownMenuSubContentProps>(
  ({ className, side = "right", align = "start", sideOffset = 8, alignOffset = 0, ...props }, ref) => {
    const context = useContext(DropdownMenuContext);
    if (!context) {
      throw new Error("DropdownMenuSubContent must be used within a DropdownMenuSub");
    }

    const contentRef = React.useRef<HTMLDivElement>(null);

    const placement = `${side}${align !== "center" ? `-${align}` : ""}` as any;
    const position = usePosition(context.triggerRef, contentRef, {
      placement,
      offset: sideOffset,
      enabled: context.open && !!context.triggerRef.current,
      autoFlip: true, // Enable automatic overflow detection and direction switching
    });

    useClickOutside({
      ref: contentRef,
      handler: () => context.onOpenChange(false),
      enabled: context.open,
    });

    if (!context.open) return null;

    // Ensure we have valid position values
    const top = position.top > 0 ? position.top : 0;
    const left = position.left > 0 ? position.left : 0;

    return (
      <Portal>
      <div
          ref={(node) => {
            contentRef.current = node;
            if (typeof ref === 'function') {
              ref(node);
            } else if (ref) {
              ref.current = node;
            }
          }}
        className={cn(
            "min-w-[8rem] overflow-hidden rounded-md border border-border bg-popover p-1 text-popover-foreground shadow-md",
          className
        )}
          style={{
            position: 'fixed',
            top: `${top}px`,
            left: `${left}px`,
            zIndex: 9999,
            transformOrigin: position.transformOrigin,
          }}
        {...props}
      />
      </Portal>
    );
  }
);
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";

// Additional components for compatibility
const DropdownMenuGroup = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const DropdownMenuRadioGroup = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const DropdownMenuPortal = Portal;

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
};
