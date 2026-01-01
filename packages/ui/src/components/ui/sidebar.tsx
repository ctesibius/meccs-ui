import * as React from "react";
import { VariantProps, cva } from "class-variance-authority";
import { PanelLeft } from "lucide-react";

import { useIsMobile } from "@/hooks/use-mobile";
import { Portal } from "@/hooks/use-portal";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import { Slot } from "@/components/ui/slot";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const SIDEBAR_COOKIE_NAME = "sidebar:state";
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;
const SIDEBAR_KEYBOARD_SHORTCUT = "b";


type SidebarContext = {
  state: "expanded" | "collapsed";
  open: boolean;
  setOpen: (open: boolean) => void;
  openMobile: boolean;
  setOpenMobile: (open: boolean) => void;
  isMobile: boolean;
  toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContext | null>(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }

  return context;
}

const SidebarProvider = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
  }
>(({ defaultOpen = true, open: openProp, onOpenChange: setOpenProp, className, style, children, ...props }, ref) => {
  const isMobile = useIsMobile();
  // Mobile-first: start collapsed on mobile
  const [openMobile, setOpenMobile] = React.useState(false);


  // This is the internal state of the sidebar.
  // We use openProp and setOpenProp for control from outside the component.
  const [_open, _setOpen] = React.useState(() => {
    // Mobile-first: default to collapsed on mobile
    return isMobile ? false : defaultOpen;
  });
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;
      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }

      // This sets the cookie to keep the sidebar state.
      document.cookie = `${SIDEBAR_COOKIE_NAME}=${openState}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}`;
    },
    [setOpenProp, open],
  );

  // Track previous isMobile value to detect transitions
  const prevIsMobileRef = React.useRef(isMobile);
  // Store desktop sidebar state before transitioning to mobile
  const desktopStateBeforeMobileRef = React.useRef<boolean | null>(null);

  // Handle mobile/desktop transitions
  React.useEffect(() => {
    const wasMobile = prevIsMobileRef.current;
    const isTransitioningToMobile = isMobile && !wasMobile;
    const isTransitioningToDesktop = !isMobile && wasMobile;

    // Transitioning TO mobile: save desktop state and collapse
    if (isTransitioningToMobile) {
      // Save current desktop state before collapsing
      desktopStateBeforeMobileRef.current = open;
      // Collapse on mobile
      setOpenMobile(false);
      // Also collapse desktop state if not controlled
      if (openProp === undefined) {
        setOpen(false);
      }
    }

    // Transitioning TO desktop: restore desktop state
    if (isTransitioningToDesktop) {
      // Close mobile sheet
      setOpenMobile(false);
      // Restore desktop state if we have a stored state and not controlled
      if (desktopStateBeforeMobileRef.current !== null && openProp === undefined) {
        setOpen(desktopStateBeforeMobileRef.current);
        desktopStateBeforeMobileRef.current = null; // Clear after restore
      }
    }

    // Update ref for next comparison
    prevIsMobileRef.current = isMobile;
  }, [isMobile, openProp, setOpen, openMobile, open]);

  // Helper to toggle the sidebar.
  const toggleSidebar = React.useCallback(() => {
    return isMobile ? setOpenMobile((open) => !open) : setOpen((open) => !open);
  }, [isMobile, setOpen, setOpenMobile]);

  // Adds a keyboard shortcut to toggle the sidebar.
  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === SIDEBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleSidebar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleSidebar]);

  // We add a state so that we can do data-state="expanded" or "collapsed".
  // This makes it easier to style the sidebar with Tailwind classes.
  const state = open ? "expanded" : "collapsed";

  const contextValue = React.useMemo<SidebarContext>(
    () => ({
      state,
      open,
      setOpen,
      isMobile,
      openMobile,
      setOpenMobile,
      toggleSidebar,
    }),
    [state, open, setOpen, isMobile, openMobile, setOpenMobile, toggleSidebar],
  );

  return (
    <SidebarContext.Provider value={contextValue}>
      <TooltipProvider delayDuration={0}>
        <div
          style={
            {
              // Use CSS variables from index.css (with defaults), allow override via style prop
              "--sidebar-width": "var(--sidebar-width, 16rem)",
              "--sidebar-width-icon": "var(--sidebar-width-icon, 3rem)",
              ...style,
            } as React.CSSProperties
          }
          className={cn("group/sidebar-wrapper flex min-h-svh w-full has-[[data-variant=inset]]:bg-sidebar", className)}
          ref={ref}
          {...props}
        >
          {children}
        </div>
      </TooltipProvider>
    </SidebarContext.Provider>
  );
});
SidebarProvider.displayName = "SidebarProvider";

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    side?: "left" | "right";
    variant?: "sidebar" | "floating" | "inset";
    collapsible?: "offcanvas" | "icon" | "none";
  }
>(({ side = "left", variant = "sidebar", collapsible = "offcanvas", className, children, ...props }, ref) => {
  const { isMobile, state, openMobile, setOpenMobile } = useSidebar();
  const sidebarContainerRef = React.useRef<HTMLDivElement>(null);
  const gapDivRef = React.useRef<HTMLDivElement>(null);

  // Apply inline styles for reliable offcanvas positioning and icon mode width
  React.useEffect(() => {
    if (!sidebarContainerRef.current) return;

    // Get CSS variables from parent (SidebarProvider) or root
    const parent = sidebarContainerRef.current.closest('.group\\/sidebar-wrapper') as HTMLElement;
    const root = document.documentElement;
    const sidebarWidth = parent
      ? getComputedStyle(parent).getPropertyValue('--sidebar-width').trim() || '16rem'
      : getComputedStyle(root).getPropertyValue('--sidebar-width').trim() || '16rem';
    const sidebarWidthIcon = parent
      ? getComputedStyle(parent).getPropertyValue('--sidebar-width-icon').trim() || '3rem'
      : getComputedStyle(root).getPropertyValue('--sidebar-width-icon').trim() || '3rem';

    // Handle offcanvas positioning
    if (collapsible === "offcanvas") {
      const shouldBeOffscreen = state === "collapsed";
      // Force sidebar width to match CSS variable for offcanvas
      sidebarContainerRef.current.style.width = sidebarWidth;
      // Get the actual computed width after setting it
      const computedWidth = window.getComputedStyle(sidebarContainerRef.current).width;
      const widthValue = parseFloat(computedWidth) || 0;

      if (side === "left") {
        if (shouldBeOffscreen) {
          sidebarContainerRef.current.style.transform = `translateX(-${widthValue}px)`;
          sidebarContainerRef.current.style.left = "0";
          // Slight opacity fade when offscreen for smoother transition
          sidebarContainerRef.current.style.opacity = "0.95";
        } else {
          sidebarContainerRef.current.style.transform = "translateX(0)";
          sidebarContainerRef.current.style.left = "0";
          sidebarContainerRef.current.style.opacity = "1";
        }
        sidebarContainerRef.current.style.right = "";
      } else {
        if (shouldBeOffscreen) {
          sidebarContainerRef.current.style.transform = `translateX(${widthValue}px)`;
          sidebarContainerRef.current.style.right = "0";
          // Slight opacity fade when offscreen for smoother transition
          sidebarContainerRef.current.style.opacity = "0.95";
        } else {
          sidebarContainerRef.current.style.transform = "translateX(0)";
          sidebarContainerRef.current.style.right = "0";
          sidebarContainerRef.current.style.opacity = "1";
        }
        sidebarContainerRef.current.style.left = "";
      }

      // Update gap div width
      if (gapDivRef.current) {
        if (shouldBeOffscreen) {
          gapDivRef.current.style.width = "0";
        } else {
          gapDivRef.current.style.width = sidebarWidth;
        }
      }
    }
    // Handle icon mode width
    else if (collapsible === "icon") {
      if (state === "collapsed") {
        if (variant === "floating" || variant === "inset") {
          // For floating/inset: icon width + padding (1rem = 16px, so spacing.4 = 1rem = 16px, + 2px = 18px total)
          sidebarContainerRef.current.style.width = `calc(${sidebarWidthIcon} + 1rem + 2px)`;
        } else {
          sidebarContainerRef.current.style.width = sidebarWidthIcon;
        }
      } else {
        sidebarContainerRef.current.style.width = sidebarWidth;
      }
      // Reset transform for icon mode
      sidebarContainerRef.current.style.transform = "";
    } else {
      // Reset for other modes
      sidebarContainerRef.current.style.width = "";
      sidebarContainerRef.current.style.transform = "";
    }

    // Handle gap div width
    if (gapDivRef.current) {
      let gapWidth = "";
      if (collapsible === "offcanvas") {
        // Offcanvas mode: gap pushes content when expanded, 0 when collapsed
        gapWidth = state === "collapsed" ? "0" : sidebarWidth;
      } else if (collapsible === "icon") {
        if (state === "collapsed") {
          if (variant === "floating" || variant === "inset") {
            gapWidth = `calc(${sidebarWidthIcon} + 1rem)`;
          } else {
            gapWidth = sidebarWidthIcon;
          }
        } else {
          gapWidth = sidebarWidth;
        }
      } else {
        gapWidth = sidebarWidth;
      }
      gapDivRef.current.style.width = gapWidth;
    }

  }, [state, collapsible, side, variant]);

  if (collapsible === "none") {
    // For collapsible="none", use the className width if provided, otherwise use --sidebar-width
    // This allows nested sidebars to have fixed widths via className (e.g., !w-[calc(var(--sidebar-width-icon)+1px)])
    return (
      <div
        data-sidebar="sidebar"
        className={cn(
          "flex h-full flex-col bg-sidebar text-sidebar-foreground",
          // Only apply default width if className doesn't already specify width
          !className?.includes("w-") && "w-[--sidebar-width]",
          className
        )}
        ref={ref}
        {...props}
      >
        {children}
      </div>
    );
  }

  if (isMobile) {
    const handleSheetOpenChange = (newOpen: boolean) => {
      setOpenMobile(newOpen);
    };

    const handleSheetContentMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
      // Stop propagation to prevent Sheet's click-outside from firing
      e.stopPropagation();
    };

    return (
      <Sheet open={openMobile} onOpenChange={handleSheetOpenChange} {...props}>
        <SheetContent
          data-sidebar="sidebar"
          data-mobile="true"
          className="w-[--sidebar-width] bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden"
          style={
            {
              "--sidebar-width": "var(--sidebar-width-mobile, var(--sidebar-width, 18rem))",
            } as React.CSSProperties
          }
          side={side}
          showOverlay={false}
          onMouseDown={handleSheetContentMouseDown}
        >
          <div className="flex h-full w-full flex-col">{children}</div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <div
      ref={ref}
      className="group peer hidden text-sidebar-foreground md:block shrink-0"
      data-state={state}
      data-collapsible={state === "collapsed" ? collapsible : ""}
      data-variant={variant}
      data-side={side}
      style={{
        // Constrain wrapper width to match gap div width
        width: collapsible === "offcanvas" && state === "expanded"
          ? "var(--sidebar-width, 16rem)"
          : collapsible === "offcanvas" && state === "collapsed"
            ? "0"
            : collapsible === "icon" && state === "expanded"
              ? "var(--sidebar-width, 16rem)"
              : collapsible === "icon" && state === "collapsed"
                ? variant === "floating" || variant === "inset"
                  ? "calc(var(--sidebar-width-icon, 3rem) + 1rem)"
                  : "var(--sidebar-width-icon, 3rem)"
                : "var(--sidebar-width, 16rem)",
      }}
    >
      {/* This is what handles the sidebar gap on desktop */}
      <div
        ref={gapDivRef}
        className={cn(
          "relative h-svh bg-transparent transition-[width] duration-300 ease-in-out shrink-0",
          "group-data-[side=right]:rotate-180",
        )}
        style={
          // Initial width to prevent content overlap on first render
          collapsible === "offcanvas" && state === "expanded"
            ? { width: "var(--sidebar-width, 16rem)" }
            : collapsible === "icon" && state === "expanded"
              ? { width: "var(--sidebar-width, 16rem)" }
              : collapsible === "icon" && state === "collapsed"
                ? { width: "var(--sidebar-width-icon, 3rem)" }
                : undefined
        }
      />
      <div
        ref={sidebarContainerRef}
        className={cn(
          "fixed inset-y-0 z-10 hidden h-svh transition-[transform,width,opacity] duration-300 ease-in-out md:flex",
          // Base width - will be overridden by inline styles for icon mode
          collapsible === "offcanvas" ? "w-[var(--sidebar-width)]" : "w-[var(--sidebar-width)]",
          // Positioning
          side === "left" ? "left-0" : "right-0",
          // Adjust the padding for floating and inset variants.
          variant === "floating" || variant === "inset"
            ? "p-2"
            : "group-data-[side=left]:border-r group-data-[side=right]:border-l",
          className,
        )}
        style={{
          ...(props.style as React.CSSProperties),
        }}
        {...props}
      >
        <div
          data-sidebar="sidebar"
          className="flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow"
        >
          {children}
        </div>
      </div>
    </div>
  );
});
Sidebar.displayName = "Sidebar";

const SidebarTrigger = React.forwardRef<React.ElementRef<typeof Button>, React.ComponentProps<typeof Button>>(
  ({ className, onClick, ...props }, ref) => {
    const { toggleSidebar, isMobile, openMobile } = useSidebar();

    return (
      <Button
        ref={ref}
        data-sidebar="trigger"
        variant="ghost"
        size="icon"
        className={cn("h-7 w-7", className)}
        onClick={(event) => {
          onClick?.(event);
          // SidebarTrigger just activates the edge click - same as SidebarRail
          toggleSidebar();
        }}
        title="Click sidebar edge to toggle"
        {...props}
      >
        <PanelLeft />
        <span className="sr-only">Toggle Sidebar</span>
      </Button>
    );
  },
);
SidebarTrigger.displayName = "SidebarTrigger";

const SidebarRail = React.forwardRef<HTMLButtonElement, React.ComponentProps<"button">>(
  ({ className, ...props }, ref) => {
    const { toggleSidebar, state } = useSidebar();
    const railRef = React.useRef<HTMLButtonElement>(null);
    const floatingButtonRef = React.useRef<HTMLButtonElement>(null);
    const [railStyle, setRailStyle] = React.useState<React.CSSProperties>({});
    const [isOffcanvas, setIsOffcanvas] = React.useState(false);
    const [side, setSide] = React.useState<"left" | "right">("left");
    const [showHoverRail, setShowHoverRail] = React.useState(false);

    // Determine if we're in offcanvas mode by checking the DOM
    React.useEffect(() => {
      if (railRef.current) {
        const wrapper = railRef.current.closest('.group.peer') as HTMLElement;
        const offcanvas = wrapper?.getAttribute('data-collapsible') === 'offcanvas';
        const sidebarSide = (wrapper?.getAttribute('data-side') || 'left') as "left" | "right";
        setIsOffcanvas(offcanvas);
        setSide(sidebarSide);

        if (offcanvas) {
          // For offcanvas, position flush with the edge
          setRailStyle({
            right: sidebarSide === 'left' ? '0' : 'auto',
            left: sidebarSide === 'right' ? '0' : 'auto',
            transform: 'translateX(0)',
          });
        } else {
          // For icon mode, use default centered positioning
          setRailStyle({});
        }
      }
    }, [state]);

    const shouldShowFloating = isOffcanvas && state === "collapsed" && side === "left";

    // When collapsed in offcanvas mode, show floating button at top-left AND hover area on left edge
    if (shouldShowFloating) {

      return (
        <>
          {/* Hover area on left edge - reveals rail on hover */}
          <Portal>
            <div
              className="fixed left-0 top-0 bottom-0 w-4 z-[9998] sm:block hidden"
              style={{ zIndex: 9998 }}
              onMouseEnter={() => {
                setShowHoverRail(true);
              }}
              onMouseLeave={() => {
                setShowHoverRail(false);
              }}
            >
              <button
                data-sidebar="rail-hover"
                aria-label="Expand Sidebar"
                onClick={() => {
                  toggleSidebar();
                }}
                title="Expand Sidebar"
                className={cn(
                  "absolute inset-y-0 right-0 w-4 transition-all ease-linear after:absolute after:inset-y-0 after:w-[2px] after:bg-sidebar-border hover:after:bg-sidebar-border",
                  showHoverRail ? "opacity-100" : "opacity-0",
                )}
              />
            </div>
          </Portal>
        </>
      );
    }

    return (
      <button
        ref={(el) => {
          if (typeof ref === 'function') ref(el);
          else if (ref) ref.current = el;
          railRef.current = el;
        }}
        data-sidebar="rail"
        aria-label="Toggle Sidebar"
        tabIndex={-1}
        onClick={(e) => {
          e.stopPropagation();
          toggleSidebar();
        }}
        title="Toggle Sidebar"
        style={railStyle}
        className={cn(
          "absolute inset-y-0 z-20 hidden w-4 transition-all ease-linear after:absolute after:inset-y-0 after:w-[2px] hover:after:bg-sidebar-border sm:flex",
          // Default positioning (for icon mode): centered on edge with translate
          Object.keys(railStyle).length === 0 && "-translate-x-1/2 after:left-1/2 group-data-[side=left]:-right-4 group-data-[side=right]:left-0",
          // Offcanvas mode: positioned at the edge, no translate (handled by inline style)
          Object.keys(railStyle).length > 0 && "after:left-full hover:bg-sidebar",
          // Cursor styles
          "[[data-side=left]_&]:cursor-w-resize [[data-side=right]_&]:cursor-e-resize",
          "[[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize",
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarRail.displayName = "SidebarRail";

const SidebarInset = React.forwardRef<HTMLDivElement, React.ComponentProps<"main">>(({ className, ...props }, ref) => {
  return (
    <main
      ref={ref}
      className={cn(
        "relative flex min-h-svh flex-1 flex-col bg-background",
        "peer-data-[variant=inset]:min-h-[calc(100svh-theme(spacing.4))] md:peer-data-[variant=inset]:m-2 md:peer-data-[state=collapsed]:peer-data-[variant=inset]:ml-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow",
        className,
      )}
      {...props}
    />
  );
});
SidebarInset.displayName = "SidebarInset";

const SidebarInput = React.forwardRef<React.ElementRef<typeof Input>, React.ComponentProps<typeof Input>>(
  ({ className, ...props }, ref) => {
    return (
      <Input
        ref={ref}
        data-sidebar="input"
        className={cn(
          "h-8 w-full bg-background shadow-none focus-visible:ring-2 focus-visible:ring-sidebar-ring",
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarInput.displayName = "SidebarInput";

const SidebarHeader = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(({ className, ...props }, ref) => {
  return <div ref={ref} data-sidebar="header" className={cn("flex flex-col gap-2 p-2", className)} {...props} />;
});
SidebarHeader.displayName = "SidebarHeader";

type SidebarBrandProps = React.ComponentProps<"div"> & {
  logo?: string | React.ReactNode;
  appName?: string;
  companyName?: string;
  logoFallback?: string; // Text fallback if logo is not provided (e.g., "UI", "M")
  showLogo?: boolean;
  showAppName?: boolean;
  showCompanyName?: boolean;
  logoClassName?: string;
  appNameClassName?: string;
  companyNameClassName?: string;
};

const SidebarBrand = React.forwardRef<HTMLDivElement, SidebarBrandProps>(
  (
    {
      logo,
      appName,
      companyName,
      logoFallback,
      showLogo = true,
      showAppName = true,
      showCompanyName = true,
      logoClassName,
      appNameClassName,
      companyNameClassName,
      className,
      ...props
    },
    ref,
  ) => {
    const { state } = useSidebar();
    const isCollapsed = state === "collapsed";

    // Determine what to show based on state
    const shouldShowLogo = showLogo;
    const shouldShowAppName = showAppName && !isCollapsed;
    const shouldShowCompanyName = showCompanyName && !isCollapsed;

    return (
      <div
        ref={ref}
        data-sidebar="brand"
        className={cn(
          "flex items-center gap-2 py-1.5",
          isCollapsed ? "justify-center px-0" : "px-2",
          className,
        )}
        {...props}
      >
        {/* Logo */}
        {shouldShowLogo && (
          <div
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground",
              logoClassName,
            )}
          >
            {typeof logo === "string" ? (
              <img src={logo} alt={appName || "Logo"} className="h-full w-full rounded-lg object-cover" />
            ) : logo ? (
              logo
            ) : logoFallback ? (
              <span className="text-sm font-semibold">{logoFallback}</span>
            ) : (
              <span className="text-sm font-semibold">{appName?.[0]?.toUpperCase() || "A"}</span>
            )}
          </div>
        )}

        {/* App Name and Company Name - hidden when collapsed */}
        {!isCollapsed && (shouldShowAppName || shouldShowCompanyName) && (
          <div className="flex min-w-0 flex-1 flex-col">
            {shouldShowAppName && appName && (
              <span className={cn("text-sm font-semibold truncate", appNameClassName)}>{appName}</span>
            )}
            {shouldShowCompanyName && companyName && (
              <span className={cn("text-xs text-muted-foreground truncate", companyNameClassName)}>
                {companyName}
              </span>
            )}
          </div>
        )}
      </div>
    );
  },
);
SidebarBrand.displayName = "SidebarBrand";

const SidebarFooter = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(({ className, ...props }, ref) => {
  return <div ref={ref} data-sidebar="footer" className={cn("flex flex-col gap-2 p-2", className)} {...props} />;
});
SidebarFooter.displayName = "SidebarFooter";

const SidebarSeparator = React.forwardRef<React.ElementRef<typeof Separator>, React.ComponentProps<typeof Separator>>(
  ({ className, ...props }, ref) => {
    return (
      <Separator
        ref={ref}
        data-sidebar="separator"
        className={cn("mx-2 w-auto bg-sidebar-border", className)}
        {...props}
      />
    );
  },
);
SidebarSeparator.displayName = "SidebarSeparator";

const SidebarContent = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className,
      )}
      {...props}
    />
  );
});
SidebarContent.displayName = "SidebarContent";

const SidebarGroup = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="group"
      className={cn("relative flex w-full min-w-0 flex-col p-2", className)}
      {...props}
    />
  );
});
SidebarGroup.displayName = "SidebarGroup";

const SidebarGroupLabel = React.forwardRef<HTMLDivElement, React.ComponentProps<"div"> & { asChild?: boolean }>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "div";

    return (
      <Comp
        ref={ref}
        data-sidebar="group-label"
        className={cn(
          "flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 outline-none ring-sidebar-ring transition-[margin,opa] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
          "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0",
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarGroupLabel.displayName = "SidebarGroupLabel";

const SidebarGroupAction = React.forwardRef<HTMLButtonElement, React.ComponentProps<"button"> & { asChild?: boolean }>(
  ({ className, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        data-sidebar="group-action"
        className={cn(
          "absolute right-3 top-3.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
          // Increases the hit area of the button on mobile.
          "after:absolute after:-inset-2 after:md:hidden",
          "group-data-[collapsible=icon]:hidden",
          className,
        )}
        {...props}
      />
    );
  },
);
SidebarGroupAction.displayName = "SidebarGroupAction";

const SidebarGroupContent = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, ...props }, ref) => (
    <div ref={ref} data-sidebar="group-content" className={cn("w-full text-sm", className)} {...props} />
  ),
);
SidebarGroupContent.displayName = "SidebarGroupContent";

const SidebarMenu = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(({ className, ...props }, ref) => (
  <ul ref={ref} data-sidebar="menu" className={cn("flex w-full min-w-0 flex-col gap-1", className)} {...props} />
));
SidebarMenu.displayName = "SidebarMenu";

const SidebarMenuItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(({ className, ...props }, ref) => (
  <li ref={ref} data-sidebar="menu-item" className={cn("group/menu-item relative", className)} {...props} />
));
SidebarMenuItem.displayName = "SidebarMenuItem";

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-2 overflow-hidden rounded-md p-2 text-left text-sm outline-none ring-sidebar-ring transition-[width,height,padding] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground group-data-[collapsible=icon]:!size-8 group-data-[collapsible=icon]:!p-2 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
        outline:
          "bg-background shadow-[0_0_0_1px_oklch(var(--sidebar-border))] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_oklch(var(--sidebar-accent))]",
      },
      size: {
        default: "h-8 text-sm",
        sm: "h-7 text-xs",
        lg: "h-12 text-sm group-data-[collapsible=icon]:!p-0",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean;
    isActive?: boolean;
    tooltip?: string | React.ComponentProps<typeof TooltipContent>;
  } & VariantProps<typeof sidebarMenuButtonVariants>
>(({ asChild = false, isActive = false, variant = "default", size = "default", tooltip, className, onClick, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  const { isMobile, state, setOpenMobile, openMobile } = useSidebar();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Stop event propagation to prevent Sheet's click-outside from firing
    e.stopPropagation();
    onClick?.(e);
    // Auto-collapse sidebar on mobile after menu item selection
    // Only close if this is a navigation action (not just opening a submenu)
    // We check if the onClick handler was provided (indicating it's a navigation item)
    if (isMobile && onClick) {
      // Longer delay to allow navigation/state updates and user to see the action
      setTimeout(() => {
        setOpenMobile(false);
      }, 300);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Stop event propagation to prevent Sheet's click-outside from firing on mousedown
    e.stopPropagation();
  };

  const button = (
    <Comp
      ref={ref}
      data-sidebar="menu-button"
      data-size={size}
      data-active={isActive}
      className={cn(sidebarMenuButtonVariants({ variant, size }), className)}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
      {...props}
    />
  );

  if (!tooltip) {
    return button;
  }

  if (typeof tooltip === "string") {
    tooltip = {
      children: tooltip,
    };
  }

  return (
    <Tooltip>
      <TooltipTrigger asChild>{button}</TooltipTrigger>
      <TooltipContent side="right" align="center" hidden={state !== "collapsed" || isMobile} {...tooltip} />
    </Tooltip>
  );
});
SidebarMenuButton.displayName = "SidebarMenuButton";

const SidebarMenuAction = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean;
    showOnHover?: boolean;
  }
>(({ className, asChild = false, showOnHover = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-action"
      className={cn(
        "absolute right-1 top-1.5 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground outline-none ring-sidebar-ring transition-transform peer-hover/menu-button:text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0",
        // Increases the hit area of the button on mobile.
        "after:absolute after:-inset-2 after:md:hidden",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        showOnHover &&
          "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 data-[state=open]:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground md:opacity-0",
        className,
      )}
      {...props}
    />
  );
});
SidebarMenuAction.displayName = "SidebarMenuAction";

const SidebarMenuBadge = React.forwardRef<HTMLDivElement, React.ComponentProps<"div">>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      data-sidebar="menu-badge"
      className={cn(
        "pointer-events-none absolute right-1 flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1 text-xs font-medium tabular-nums text-sidebar-foreground",
        "peer-hover/menu-button:text-sidebar-accent-foreground peer-data-[active=true]/menu-button:text-sidebar-accent-foreground",
        "peer-data-[size=sm]/menu-button:top-1",
        "peer-data-[size=default]/menu-button:top-1.5",
        "peer-data-[size=lg]/menu-button:top-2.5",
        "group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  ),
);
SidebarMenuBadge.displayName = "SidebarMenuBadge";

const SidebarMenuSkeleton = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    showIcon?: boolean;
  }
>(({ className, showIcon = false, ...props }, ref) => {
  // Random width between 50 to 90%.
  const width = React.useMemo(() => {
    return `${Math.floor(Math.random() * 40) + 50}%`;
  }, []);

  return (
    <div
      ref={ref}
      data-sidebar="menu-skeleton"
      className={cn("flex h-8 items-center gap-2 rounded-md px-2", className)}
      {...props}
    >
      {showIcon && <Skeleton className="size-4 rounded-md" data-sidebar="menu-skeleton-icon" />}
      <Skeleton
        className="h-4 max-w-[--skeleton-width] flex-1"
        data-sidebar="menu-skeleton-text"
        style={
          {
            "--skeleton-width": width,
          } as React.CSSProperties
        }
      />
    </div>
  );
});
SidebarMenuSkeleton.displayName = "SidebarMenuSkeleton";

const SidebarMenuSub = React.forwardRef<HTMLUListElement, React.ComponentProps<"ul">>(
  ({ className, ...props }, ref) => (
    <ul
      ref={ref}
      data-sidebar="menu-sub"
      className={cn(
        "mx-3.5 flex min-w-0 translate-x-px flex-col gap-1 border-l border-sidebar-border px-2.5 py-0.5",
        "group-data-[collapsible=icon]:hidden",
        className,
      )}
      {...props}
    />
  ),
);
SidebarMenuSub.displayName = "SidebarMenuSub";

const SidebarMenuSubItem = React.forwardRef<HTMLLIElement, React.ComponentProps<"li">>(({ ...props }, ref) => (
  <li ref={ref} {...props} />
));
SidebarMenuSubItem.displayName = "SidebarMenuSubItem";

const SidebarMenuSubButton = React.forwardRef<
  HTMLAnchorElement,
  React.ComponentProps<"a"> & {
    asChild?: boolean;
    size?: "sm" | "md";
    isActive?: boolean;
  }
>(({ asChild = false, size = "md", isActive, className, onClick, ...props }, ref) => {
  const Comp = asChild ? Slot : "a";
  const { isMobile, setOpenMobile, openMobile } = useSidebar();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Stop event propagation to prevent Sheet's click-outside from firing
    e.stopPropagation();
    onClick?.(e);
    // Auto-collapse sidebar on mobile after submenu item selection
    // Only close if this is a navigation action (onClick handler provided)
    if (isMobile && onClick) {
      // Longer delay to allow navigation/state updates
      setTimeout(() => {
        setOpenMobile(false);
      }, 300);
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // Stop event propagation to prevent Sheet's click-outside from firing on mousedown
    e.stopPropagation();
  };

  return (
    <Comp
      ref={ref}
      data-sidebar="menu-sub-button"
      data-size={size}
      data-active={isActive}
      className={cn(
        "flex h-7 min-w-0 -translate-x-px items-center gap-2 overflow-hidden rounded-md px-2 text-sidebar-foreground outline-none ring-sidebar-ring aria-disabled:pointer-events-none aria-disabled:opacity-50 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:text-sidebar-accent-foreground",
        "data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground",
        size === "sm" && "text-xs",
        size === "md" && "text-sm",
        "group-data-[collapsible=icon]:hidden",
        className,
      )}
      onClick={handleClick}
      onMouseDown={handleMouseDown}
      {...props}
    />
  );
});
SidebarMenuSubButton.displayName = "SidebarMenuSubButton";

export {
  Sidebar,
  SidebarBrand,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupAction,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarInset,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSkeleton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
};
