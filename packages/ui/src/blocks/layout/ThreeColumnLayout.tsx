import * as React from "react";
import { cn } from "@/lib/utils";
import { useIsMobile } from "@/hooks/use-mobile";
import { type NavbarItem, type SettingsMenuItem, type UserProfile } from "@/blocks/navigation/VerticalNavbar";
import {
  Sidebar,
  SidebarProvider,
  SidebarInset,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Settings } from "lucide-react";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { SiteHeader, type SiteHeaderProps } from "./SiteHeader";

// Context for sidebar items to trigger content changes
const ThreeColumnLayoutContext = React.createContext<{
  setContent: (contentId: string) => void;
} | null>(null);

export function useThreeColumnLayout() {
  const context = React.useContext(ThreeColumnLayoutContext);
  if (!context) {
    throw new Error("useThreeColumnLayout must be used within ThreeColumnLayout");
  }
  return context;
}

// Component for icon sidebar content that uses useSidebar hook
interface IconSidebarContentProps {
  navbarItems: NavbarItem[];
  activeNavbarItemId: string | null;
  onNavbarItemClick: (itemId: string) => void;
}

const IconSidebarContent: React.FC<IconSidebarContentProps> = ({
  navbarItems,
  activeNavbarItemId,
  onNavbarItemClick,
}) => {
  const { setOpen } = useSidebar();
  const sidebarRef = React.useRef<HTMLDivElement>(null);

  const handleNavbarItemClick = (itemId: string) => {
    onNavbarItemClick(itemId);
    // Ensure sidebar is open when item is clicked
    setOpen(true);
  };

  // Monitor sidebar width to ensure it stays fixed
  React.useEffect(() => {
    if (!sidebarRef.current) return;

    const sidebar = sidebarRef.current.closest('[data-sidebar="sidebar"]') as HTMLElement;
    if (!sidebar) return;

    const checkWidth = () => {
      const computedWidth = window.getComputedStyle(sidebar).width;
      const expectedWidth = `calc(var(--sidebar-width-icon, 3rem) + 1px)`;
      const expectedWidthPx = 49; // 3rem (48px) + 1px = 49px
      const actualWidthPx = parseFloat(computedWidth);

      // If width is not correct, force it
      if (Math.abs(actualWidthPx - expectedWidthPx) > 1) {
        sidebar.style.width = expectedWidth;
        sidebar.style.minWidth = expectedWidth;
        sidebar.style.maxWidth = expectedWidth;
      }
    };

    // Check immediately and after a short delay
    checkWidth();
    const timeoutId = setTimeout(checkWidth, 100);

    // Also observe mutations
    const observer = new MutationObserver(checkWidth);
    observer.observe(sidebar, { attributes: true, attributeFilter: ['style', 'class'] });

    return () => {
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [activeNavbarItemId]);

  return (
    <SidebarContent ref={sidebarRef} className="p-0 !overflow-x-hidden !overflow-y-auto scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] [mask-image:linear-gradient(to_bottom,transparent,white_16px,white_calc(100%-16px),transparent)]">
      <RadioGroup
        value={activeNavbarItemId || undefined}
        onValueChange={handleNavbarItemClick}
        variant="bar-left"
        className={cn(
          "flex flex-col gap-0 w-full p-0 m-0 min-h-0",
          // Override bar-left glider colors for sidebar (flowing glow effect)
          "[&_.radio-bar-glider]:bg-primary",
          "[&_.radio-bar-glider-container]:bg-gradient-to-b",
          "[&_.radio-bar-glider-container]:from-transparent",
          "[&_.radio-bar-glider-container]:via-color-mix(in_oklch,var(--primary)_30%,transparent)",
          "[&_.radio-bar-glider-container]:to-transparent"
        )}
      >
        {navbarItems.map((item) => {
          const tooltipText = item.tooltip || item.label;

          // Clone icon to add size classes (h-4 w-4) for proper detection by bar-left variant
          // Match shadcn sidebar-09 icon size
          const iconWithSize = React.isValidElement(item.icon)
            ? React.cloneElement(item.icon as React.ReactElement<any>, {
                className: cn("h-4 w-4", (item.icon as React.ReactElement<any>).props?.className),
              })
            : item.icon;

          return (
            <Tooltip key={item.id} delayDuration={300}>
              <TooltipTrigger asChild className="w-full">
                <RadioGroupItem
                  value={item.id}
                  aria-label={item.label}
                  className="w-full p-0 m-0 [&>label]:h-7 [&>label]:w-full [&>label]:p-0 [&>label]:m-0 [&>label]:flex [&>label]:items-center [&>label]:justify-center [&>label]:relative [&>label>span]:flex [&>label>span]:items-center [&>label>span]:justify-center"
                >
                  {iconWithSize}
                  {item.badge && (
                    <div className="absolute top-1 right-1 pointer-events-none z-10">
                      {item.badge}
                    </div>
                  )}
                </RadioGroupItem>
              </TooltipTrigger>
              <TooltipContent side="right" align="center" sideOffset={12}>
                {tooltipText}
              </TooltipContent>
            </Tooltip>
          );
        })}
      </RadioGroup>
    </SidebarContent>
  );
};

export interface ThreeColumnLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Navbar items (icons) to display in the vertical navbar
   */
  navbarItems: NavbarItem[];

  /**
   * Sidebar content for each navbar item
   * Key: navbarItemId, Value: ReactNode (sidebar content)
   */
  sidebarContent: Record<string, React.ReactNode>;

  /**
   * Content map for main content area
   * Key: contentId, Value: ReactNode (content component)
   */
  contentMap: Record<string, React.ReactNode>;

  /**
   * Default navbar item to activate on mount
   */
  defaultNavbarItemId?: string;

  /**
   * Default content to display on mount
   */
  defaultContentId?: string;

  /**
   * Callback when content changes
   */
  onContentChange?: (contentId: string) => void;

  /**
   * Optional header component or header props
   * If a string is provided, it will be used as the title
   * If SiteHeaderProps object is provided, it will be passed to SiteHeader
   * If ReactNode is provided, it will be rendered directly
   */
  header?: string | SiteHeaderProps | React.ReactNode;

  /**
   * CSS variables for layout dimensions
   * @default "calc(var(--spacing) * 72)" (18rem = 288px)
   */
  sidebarWidth?: string;

  /**
   * CSS variable for header height
   * @default "calc(var(--spacing) * 12)" (3rem = 48px)
   */
  headerHeight?: string;

  /**
   * Custom className for the layout container
   */
  className?: string;

  /**
   * Settings menu items to display in the vertical navbar settings button
   */
  settingsMenuItems?: SettingsMenuItem[];

  /**
   * User profile information to display in the settings dropdown
   */
  userProfile?: UserProfile;
}

/**
 * ThreeColumnLayout - Enhanced 3-column layout with vertical navbar, sidebar, and main content
 *
 * Layout structure (dashboard-01 inspired):
 * 1. Vertical Navbar (Column 1): Icon-only bar on the left with flowing glow effect
 * 2. SidebarProvider wraps Sidebar + SidebarInset (dashboard-01 pattern)
 *    - Sidebar (Column 2): Opens when clicking navbar icons, shows menu items
 *    - SidebarInset (Column 3): Main content area with optional header
 *
 * Behavior:
 * - Clicking navbar icon opens the sidebar (persistent, no toggle)
 * - Clicking sidebar items updates the main content
 * - On mobile: navbar is hidden, sidebar becomes a drawer
 * - Uses container queries for responsive content (@container/main)
 */
export const ThreeColumnLayout = React.forwardRef<HTMLDivElement, ThreeColumnLayoutProps>(
  (
    {
      navbarItems,
      sidebarContent,
      contentMap,
      defaultNavbarItemId,
      defaultContentId,
      onContentChange,
      header,
      sidebarWidth = "calc(var(--spacing) * 72)", // 18rem = 288px (dashboard-01 default)
      headerHeight = "calc(var(--spacing) * 14)", // 3.5rem = 56px (matches sidebar header and radio items)
      className,
      settingsMenuItems,
      userProfile,
      ...props
    },
    ref
  ) => {
    const isMobile = useIsMobile();

    // Currently active navbar item
    const [activeNavbarItemId, setActiveNavbarItemId] = React.useState<string | null>(
      defaultNavbarItemId || null
    );

    // Currently selected content
    const [currentContentId, setCurrentContentId] = React.useState<string | null>(
      defaultContentId || null
    );

    // Sidebar open state (for collapsible button)
    const [sidebarOpen, setSidebarOpen] = React.useState<boolean>(() => {
      // Default to open if there's a default navbar item
      return !!defaultNavbarItemId;
    });

    // Mobile sidebar state
    const [mobileSidebarOpen, setMobileSidebarOpen] = React.useState(false);
    const [mobileActiveNavbarItem, setMobileActiveNavbarItem] = React.useState<string | null>(null);

    // Handle navbar item click - will be used inside SidebarProvider context
    const handleNavbarItemClickInternal = React.useCallback((itemId: string) => {
      // Set as active
      setActiveNavbarItemId(itemId);
      // Ensure sidebar is open when item is clicked
      setSidebarOpen(true);

      // On mobile, open the drawer
      if (isMobile) {
        setMobileSidebarOpen(true);
        setMobileActiveNavbarItem(itemId);
      }
    }, [isMobile]);

    // Handle content change
    const handleContentChange = React.useCallback((contentId: string) => {
      setCurrentContentId(contentId);
      onContentChange?.(contentId);

      // On mobile, close drawer after selection
      if (isMobile) {
        setMobileSidebarOpen(false);
      }
    }, [isMobile, onContentChange]);

    // Get current sidebar content
    const currentSidebarContent = activeNavbarItemId
      ? sidebarContent[activeNavbarItemId]
      : null;

    // Get current main content
    const currentContent = currentContentId
      ? contentMap[currentContentId]
      : null;

    // Sidebar should be open if there's active content AND sidebarOpen state is true
    const shouldShowSidebar = !!activeNavbarItemId && !!currentSidebarContent && sidebarOpen;

    // Create context value (must be before conditional return for hooks rules)
    const contextValue = React.useMemo(
      () => ({
        setContent: handleContentChange,
      }),
      [handleContentChange]
    );

    // Render header based on type
    const renderHeader = () => {
      if (!header) return null;

      if (typeof header === "string") {
        return <SiteHeader title={header} />;
      }

      if (React.isValidElement(header)) {
        return header;
      }

      // Assume it's SiteHeaderProps
      return <SiteHeader {...(header as SiteHeaderProps)} />;
    };

    // Mobile layout
    if (isMobile) {
      const mobileSidebarContent = mobileActiveNavbarItem
        ? sidebarContent[mobileActiveNavbarItem]
        : null;

      return (
        <ThreeColumnLayoutContext.Provider value={contextValue}>
          <div
            ref={ref}
            className={cn("flex flex-col h-screen w-full bg-background", className)}
            {...props}
          >
            {/* Mobile Header with hamburger menu */}
            <header className="sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-background/80 backdrop-blur-sm px-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setMobileSidebarOpen(true)}
                className="h-7 w-7"
                aria-label="Open sidebar"
              >
                <Menu className="h-4 w-4" />
              </Button>
              <div className="flex-1" />
            </header>

            {/* Mobile Sidebar Drawer */}
            <Sheet open={mobileSidebarOpen} onOpenChange={setMobileSidebarOpen}>
              <SheetContent
                side="left"
                className="w-[85%] max-w-[380px] bg-sidebar p-0"
              >
                <div className="flex h-full flex-col">
                  {/* Navbar items in drawer header */}
                  <div className="flex flex-col border-b border-sidebar-border">
                    {navbarItems.map((item) => (
                      <Button
                        key={item.id}
                        variant="ghost"
                        className={cn(
                          "justify-start gap-2 h-12 rounded-none",
                          mobileActiveNavbarItem === item.id && "bg-sidebar-accent"
                        )}
                        onClick={() => {
                          setMobileActiveNavbarItem(item.id);
                        }}
                      >
                        {item.icon}
                        <span>{item.label}</span>
                      </Button>
                    ))}
                  </div>

                  {/* Sidebar content */}
                  <div className="flex-1 overflow-auto">
                    {mobileSidebarContent}
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            {/* Main Content */}
            <main className="flex-1 overflow-auto">
              {currentContent || (
                <div className="flex items-center justify-center h-full text-muted-foreground">
                  Select an item from the sidebar
                </div>
              )}
            </main>
          </div>
        </ThreeColumnLayoutContext.Provider>
      );
    }

    // Desktop layout - nested Sidebar pattern (sidebar-09)

    return (
      <ThreeColumnLayoutContext.Provider value={contextValue}>
        <SidebarProvider
          defaultOpen={!!shouldShowSidebar}
          open={shouldShowSidebar}
          onOpenChange={setSidebarOpen}
          style={{
            "--sidebar-width": sidebarWidth,
            "--header-height": headerHeight,
          } as React.CSSProperties}
        >
          <Sidebar
            collapsible="icon"
            className="overflow-hidden [&>[data-sidebar=sidebar]]:flex-row"
          >
            {/* First sidebar: Icon bar with RadioGroup */}
            <Sidebar
              collapsible="none"
              className="!w-[calc(var(--sidebar-width-icon)+1px)] border-r shrink-0"
              style={{
                width: "calc(var(--sidebar-width-icon, 3rem) + 1px)",
                minWidth: "calc(var(--sidebar-width-icon, 3rem) + 1px)",
                maxWidth: "calc(var(--sidebar-width-icon, 3rem) + 1px)",
              } as React.CSSProperties}
            >
              <IconSidebarContent
                navbarItems={navbarItems}
                activeNavbarItemId={activeNavbarItemId}
                onNavbarItemClick={handleNavbarItemClickInternal}
              />
              <SidebarFooter className="border-t border-sidebar-border">
                <div className="flex flex-col items-center gap-0.5 p-1">
                  {/* Settings Button */}
                  {settingsMenuItems && settingsMenuItems.length > 0 && userProfile && (
                    <DropdownMenu>
                      <Tooltip delayDuration={300}>
                        <TooltipTrigger asChild>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-7 w-7"
                              aria-label="Settings"
                            >
                              <Settings className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                        </TooltipTrigger>
                        <TooltipContent side="right" align="center" sideOffset={12}>
                          Settings
                        </TooltipContent>
                      </Tooltip>
                      <DropdownMenuContent side="right" align="end" className="w-56">
                        {/* User Profile Section */}
                        <div className="px-2 py-1.5">
                          <div className="flex items-center gap-3">
                            <Avatar className="h-8 w-8">
                              <AvatarFallback>{userProfile.avatarFallback}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium truncate">{userProfile.name}</div>
                              <div className="text-xs text-muted-foreground truncate">{userProfile.email}</div>
                            </div>
                          </div>
                        </div>
                        <DropdownMenuSeparator />
                        {/* Settings Menu Items */}
                        {settingsMenuItems.map((item) => {
                          if (item.separator) {
                            return <DropdownMenuSeparator key={item.id} />;
                          }
                          const Icon = item.icon;
                          return (
                            <DropdownMenuItem key={item.id} onClick={() => item.onClick?.()}>
                              {Icon && <Icon className="mr-2 h-4 w-4" />}
                              <span>{item.label}</span>
                            </DropdownMenuItem>
                          );
                        })}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  )}

                  {/* Theme Toggle Button */}
                  <Tooltip delayDuration={300}>
                    <TooltipTrigger asChild>
                      <ThemeToggle size="icon" className="h-7 w-7" />
                    </TooltipTrigger>
                    <TooltipContent side="right" align="center" sideOffset={12}>
                      Toggle theme
                    </TooltipContent>
                  </Tooltip>
                </div>
              </SidebarFooter>
            </Sidebar>

            {/* Second sidebar: Content panel */}
            <Sidebar collapsible="none" className={cn("hidden flex-1 md:flex", !sidebarOpen && "md:hidden")}>
              {activeNavbarItemId && currentSidebarContent ? (
                <>
                  <SidebarHeader className="!h-14 !gap-0 border-b !px-4 !py-0 !flex-row !items-center">
                    <div className="text-base font-medium text-foreground">
                      {navbarItems.find((item) => item.id === activeNavbarItemId)?.label}
                    </div>
                  </SidebarHeader>
                  <SidebarContent>{currentSidebarContent}</SidebarContent>
                </>
              ) : null}
            </Sidebar>
          </Sidebar>

          {/* Main Content */}
          <SidebarInset className="flex-1 min-w-0">
            {/* Optional Header - Always show SidebarTrigger if header is provided */}
            {header ? (
              typeof header === "string" ? (
                <SiteHeader title={header} showSidebarTrigger={true} />
              ) : React.isValidElement(header) ? (
                header
              ) : (
                <SiteHeader {...(header as SiteHeaderProps)} showSidebarTrigger={true} />
              )
            ) : (
              // If no header provided, still show SidebarTrigger
              <header className="sticky top-0 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background px-4">
                <SidebarTrigger className="-ml-1" />
              </header>
            )}

            {/* Content Container with container query */}
            <div className="flex flex-1 flex-col">
              <div className="@container/main flex flex-1 flex-col gap-2">
                <div className="flex flex-col gap-4 py-4 md:gap-6 md:py-6">
                  {currentContent || (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      Select an item from the sidebar
                    </div>
                  )}
                </div>
              </div>
            </div>
          </SidebarInset>
        </SidebarProvider>
      </ThreeColumnLayoutContext.Provider>
    );
  }
);

ThreeColumnLayout.displayName = "ThreeColumnLayout";
