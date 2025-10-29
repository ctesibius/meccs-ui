import * as React from "react";
import { useState, createContext, useContext } from "react";
import { Check, ChevronRight, Circle } from "lucide-react";

import { cn } from "@/lib/utils";
import { Portal } from "@/hooks/use-portal";
import { usePosition } from "@/hooks/use-position";
import { useClickOutside } from "@/hooks/use-click-outside";
import { useKeyboard } from "@/hooks/use-keyboard";

interface MenubarContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const MenubarContext = createContext<MenubarContextValue | undefined>(undefined);

interface MenubarProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const Menubar = React.forwardRef<HTMLDivElement, MenubarProps>(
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
      <MenubarContext.Provider value={{ open: isOpen, onOpenChange: handleOpenChange }}>
        <div ref={ref} className={cn("flex h-10 items-center space-x-1 rounded-md border bg-background p-1", className)} {...props} />
      </MenubarContext.Provider>
    );
  }
);
Menubar.displayName = "Menubar";

interface MenubarMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const MenubarMenu = React.forwardRef<HTMLDivElement, MenubarMenuProps>(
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
      <MenubarContext.Provider value={{ open: isOpen, onOpenChange: handleOpenChange }}>
        <div ref={ref} className={cn("", className)} {...props} />
      </MenubarContext.Provider>
    );
  }
);
MenubarMenu.displayName = "MenubarMenu";

interface MenubarTriggerProps extends React.HTMLAttributes<HTMLElement> {
  asChild?: boolean;
}

const MenubarTrigger = React.forwardRef<HTMLElement, MenubarTriggerProps>(
  ({ className, asChild = false, children, ...props }, ref) => {
    const context = useContext(MenubarContext);
    if (!context) {
      throw new Error("MenubarTrigger must be used within a MenubarMenu");
    }

    const handleClick = () => {
      context.onOpenChange(!context.open);
    };

    if (asChild && React.isValidElement(children)) {
      return React.cloneElement(children, {
        ...children.props,
        ...props,
        onClick: handleClick,
      } as any);
    }

    return (
      <div
        ref={ref as React.Ref<HTMLDivElement>}
        className={cn(
          "flex cursor-default select-none items-center rounded-sm px-3 py-1.5 text-sm font-medium outline-none focus:bg-accent focus:text-accent-foreground data-[state=open]:bg-accent data-[state=open]:text-accent-foreground",
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {children}
      </div>
    );
  }
);
MenubarTrigger.displayName = "MenubarTrigger";

interface MenubarContentProps extends React.HTMLAttributes<HTMLDivElement> {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
  sideOffset?: number;
  alignOffset?: number;
}

const MenubarContent = React.forwardRef<HTMLDivElement, MenubarContentProps>(
  ({ className, side = "bottom", align = "start", sideOffset = 4, alignOffset = 0, ...props }, ref) => {
    const context = useContext(MenubarContext);
    if (!context) {
      throw new Error("MenubarContent must be used within a MenubarMenu");
    }

    const triggerRef = React.useRef<HTMLElement>(null);
    const contentRef = React.useRef<HTMLDivElement>(null);

    const position = usePosition(triggerRef, contentRef, {
      placement: `${side}${align !== "center" ? `-${align}` : ""}` as any,
      offset: sideOffset,
      enabled: context.open,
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

    return (
      <Portal>
        <div
          ref={contentRef}
          className={cn(
            "z-50 min-w-[12rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95",
            className
          )}
          style={{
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
MenubarContent.displayName = "MenubarContent";

interface MenubarItemProps extends React.HTMLAttributes<HTMLDivElement> {
  disabled?: boolean;
}

const MenubarItem = React.forwardRef<HTMLDivElement, MenubarItemProps>(
  ({ className, disabled = false, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
        "focus:bg-accent focus:text-accent-foreground",
        "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        disabled && "pointer-events-none opacity-50",
        className
      )}
      tabIndex={disabled ? -1 : 0}
      {...props}
    />
  )
);
MenubarItem.displayName = "MenubarItem";

interface MenubarCheckboxItemProps extends React.HTMLAttributes<HTMLDivElement> {
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

const MenubarCheckboxItem = React.forwardRef<HTMLDivElement, MenubarCheckboxItemProps>(
  ({ className, children, checked, onCheckedChange, ...props }, ref) => {
    const handleClick = () => {
      onCheckedChange?.(!checked);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
          "focus:bg-accent focus:text-accent-foreground",
          className
        )}
        onClick={handleClick}
        {...props}
      >
        <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
          {checked && <Check className="h-4 w-4" />}
        </span>
        <span className="pl-8">{children}</span>
      </div>
    );
  }
);
MenubarCheckboxItem.displayName = "MenubarCheckboxItem";

interface MenubarRadioItemProps extends React.HTMLAttributes<HTMLDivElement> {
  value: string;
}

const MenubarRadioItem = React.forwardRef<HTMLDivElement, MenubarRadioItemProps>(
  ({ className, children, value, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors",
        "focus:bg-accent focus:text-accent-foreground",
        className
      )}
      {...props}
    >
      <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
        <Circle className="h-2 w-2 fill-current" />
      </span>
      <span className="pl-8">{children}</span>
    </div>
  )
);
MenubarRadioItem.displayName = "MenubarRadioItem";

interface MenubarLabelProps extends React.HTMLAttributes<HTMLDivElement> {}

const MenubarLabel = React.forwardRef<HTMLDivElement, MenubarLabelProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("px-2 py-1.5 text-sm font-semibold", className)}
      {...props}
    />
  )
);
MenubarLabel.displayName = "MenubarLabel";

interface MenubarSeparatorProps extends React.HTMLAttributes<HTMLDivElement> {}

const MenubarSeparator = React.forwardRef<HTMLDivElement, MenubarSeparatorProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn("-mx-1 my-1 h-px bg-muted", className)}
      {...props}
    />
  )
);
MenubarSeparator.displayName = "MenubarSeparator";

interface MenubarShortcutProps extends React.HTMLAttributes<HTMLSpanElement> {}

const MenubarShortcut = React.forwardRef<HTMLSpanElement, MenubarShortcutProps>(
  ({ className, ...props }, ref) => (
    <span
      ref={ref}
      className={cn("ml-auto text-xs tracking-widest opacity-60", className)}
      {...props}
    />
  )
);
MenubarShortcut.displayName = "MenubarShortcut";

interface MenubarSubProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const MenubarSub = React.forwardRef<HTMLDivElement, MenubarSubProps>(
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
      <MenubarContext.Provider value={{ open: isOpen, onOpenChange: handleOpenChange }}>
        <div ref={ref} className={cn("", className)} {...props} />
      </MenubarContext.Provider>
    );
  }
);
MenubarSub.displayName = "MenubarSub";

interface MenubarSubTriggerProps extends React.HTMLAttributes<HTMLDivElement> {}

const MenubarSubTrigger = React.forwardRef<HTMLDivElement, MenubarSubTriggerProps>(
  ({ className, children, ...props }, ref) => {
    const context = useContext(MenubarContext);
    if (!context) {
      throw new Error("MenubarSubTrigger must be used within a MenubarSub");
    }

    const handleClick = () => {
      context.onOpenChange(!context.open);
    };

    return (
      <div
        ref={ref}
        className={cn(
          "flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none",
          "focus:bg-accent",
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {children}
        <ChevronRight className="ml-auto h-4 w-4" />
      </div>
    );
  }
);
MenubarSubTrigger.displayName = "MenubarSubTrigger";

interface MenubarSubContentProps extends React.HTMLAttributes<HTMLDivElement> {}

const MenubarSubContent = React.forwardRef<HTMLDivElement, MenubarSubContentProps>(
  ({ className, ...props }, ref) => {
    const context = useContext(MenubarContext);
    if (!context) {
      throw new Error("MenubarSubContent must be used within a MenubarSub");
    }

    if (!context.open) return null;

    return (
      <div
        ref={ref}
        className={cn(
          "z-50 min-w-[8rem] overflow-hidden rounded-md border bg-popover p-1 text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95",
          className
        )}
        {...props}
      />
    );
  }
);
MenubarSubContent.displayName = "MenubarSubContent";

// Additional components for compatibility
const MenubarGroup = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const MenubarPortal = Portal;
const MenubarRadioGroup = ({ children }: { children: React.ReactNode }) => <>{children}</>;

export {
  Menubar,
  MenubarMenu,
  MenubarTrigger,
  MenubarContent,
  MenubarItem,
  MenubarCheckboxItem,
  MenubarRadioItem,
  MenubarLabel,
  MenubarSeparator,
  MenubarShortcut,
  MenubarGroup,
  MenubarPortal,
  MenubarSub,
  MenubarSubContent,
  MenubarSubTrigger,
  MenubarRadioGroup,
};