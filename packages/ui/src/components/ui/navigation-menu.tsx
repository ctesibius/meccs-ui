import * as React from "react";
import { useState, createContext, useContext } from "react";
import { ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { Portal } from "@/hooks/use-portal";
import { usePosition } from "@/hooks/use-position";
import { useClickOutside } from "@/hooks/use-click-outside";
import { useKeyboard } from "@/hooks/use-keyboard";

interface NavigationMenuContextValue {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const NavigationMenuContext = createContext<NavigationMenuContextValue | undefined>(undefined);

interface NavigationMenuProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

const NavigationMenu = React.forwardRef<HTMLDivElement, NavigationMenuProps>(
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
      <NavigationMenuContext.Provider value={{ open: isOpen, onOpenChange: handleOpenChange }}>
        <div ref={ref} className={cn("relative z-10 flex max-w-max flex-1 items-center justify-center", className)} {...props} />
      </NavigationMenuContext.Provider>
    );
  }
);
NavigationMenu.displayName = "NavigationMenu";

interface NavigationMenuListProps extends React.HTMLAttributes<HTMLUListElement> {}

const NavigationMenuList = React.forwardRef<HTMLUListElement, NavigationMenuListProps>(
  ({ className, ...props }, ref) => (
    <ul
      ref={ref}
      className={cn("group flex flex-1 list-none items-center justify-center space-x-1", className)}
      {...props}
    />
  )
);
NavigationMenuList.displayName = "NavigationMenuList";

interface NavigationMenuItemProps extends React.HTMLAttributes<HTMLLIElement> {}

const NavigationMenuItem = React.forwardRef<HTMLLIElement, NavigationMenuItemProps>(
  ({ className, ...props }, ref) => (
    <li ref={ref} className={cn("", className)} {...props} />
  )
);
NavigationMenuItem.displayName = "NavigationMenuItem";

interface NavigationMenuTriggerProps extends React.HTMLAttributes<HTMLButtonElement> {}

const NavigationMenuTrigger = React.forwardRef<HTMLButtonElement, NavigationMenuTriggerProps>(
  ({ className, children, ...props }, ref) => {
    const context = useContext(NavigationMenuContext);
    if (!context) {
      throw new Error("NavigationMenuTrigger must be used within a NavigationMenu");
    }

    const handleClick = () => {
      context.onOpenChange(!context.open);
    };

    return (
      <button
        ref={ref}
        className={cn(
          "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50",
          className
        )}
        onClick={handleClick}
        {...props}
      >
        {children}{" "}
        <ChevronDown className="relative top-[1px] ml-1 h-3 w-3 transition duration-200 group-data-[state=open]:rotate-180" aria-hidden="true" />
      </button>
    );
  }
);
NavigationMenuTrigger.displayName = "NavigationMenuTrigger";

interface NavigationMenuContentProps extends React.HTMLAttributes<HTMLDivElement> {}

const NavigationMenuContent = React.forwardRef<HTMLDivElement, NavigationMenuContentProps>(
  ({ className, ...props }, ref) => {
    const context = useContext(NavigationMenuContext);
    if (!context) {
      throw new Error("NavigationMenuContent must be used within a NavigationMenu");
    }

    const triggerRef = React.useRef<HTMLElement>(null);
    const contentRef = React.useRef<HTMLDivElement>(null);

    const position = usePosition(triggerRef, contentRef, {
      placement: "bottom-start",
      offset: 4,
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
            "left-0 top-full flex w-full animate-in fade-in-0 zoom-in-95",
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
NavigationMenuContent.displayName = "NavigationMenuContent";

interface NavigationMenuLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {}

const NavigationMenuLink = React.forwardRef<HTMLAnchorElement, NavigationMenuLinkProps>(
  ({ className, ...props }, ref) => (
    <a
      ref={ref}
      className={cn(
        "group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50",
        className
      )}
      {...props}
    />
  )
);
NavigationMenuLink.displayName = "NavigationMenuLink";

interface NavigationMenuIndicatorProps extends React.HTMLAttributes<HTMLDivElement> {}

const NavigationMenuIndicator = React.forwardRef<HTMLDivElement, NavigationMenuIndicatorProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in data-[state=hidden]:zoom-out-95 data-[state=visible]:zoom-in-90",
        className
      )}
      {...props}
    >
      <div className="relative top-[60%] h-2 w-2 rotate-45 rounded-tl-sm bg-border shadow-md" />
    </div>
  )
);
NavigationMenuIndicator.displayName = "NavigationMenuIndicator";

interface NavigationMenuViewportProps extends React.HTMLAttributes<HTMLDivElement> {}

const NavigationMenuViewport = React.forwardRef<HTMLDivElement, NavigationMenuViewportProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "origin-top-center relative mt-1.5 h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-md border bg-popover text-popover-foreground shadow-lg data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-90 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 md:w-[var(--radix-navigation-menu-viewport-width)]",
        className
      )}
      {...props}
    />
  )
);
NavigationMenuViewport.displayName = "NavigationMenuViewport";

// Additional components for compatibility
const NavigationMenuSub = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const NavigationMenuSubList = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const NavigationMenuSubItem = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const NavigationMenuSubTrigger = ({ children }: { children: React.ReactNode }) => <>{children}</>;
const NavigationMenuSubContent = ({ children }: { children: React.ReactNode }) => <>{children}</>;

export {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuContent,
  NavigationMenuTrigger,
  NavigationMenuLink,
  NavigationMenuIndicator,
  NavigationMenuViewport,
  NavigationMenuSub,
  NavigationMenuSubList,
  NavigationMenuSubItem,
  NavigationMenuSubTrigger,
  NavigationMenuSubContent,
};