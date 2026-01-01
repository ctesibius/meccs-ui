import * as React from "react";
import { cn } from "@/lib/utils";
import {
  SidebarProvider,
  Sidebar,
  SidebarTrigger,
  SidebarInset,
  useSidebar,
} from "@/components/ui/sidebar";

export interface SidebarLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Sidebar content (navigation, menu items, etc.)
   */
  sidebar?: React.ReactNode;

  /**
   * Header content (appears above main content)
   */
  header?: React.ReactNode;

  /**
   * Footer content
   */
  footer?: React.ReactNode;

  /**
   * Main content area
   */
  children: React.ReactNode;

  /**
   * Sidebar variant
   * @default "sidebar"
   */
  sidebarVariant?: "sidebar" | "floating" | "inset";

  /**
   * Sidebar collapsible mode
   * - "offcanvas": Slides off-screen when collapsed
   * - "icon": Collapses to icon-only mode
   * - "none": Not collapsible
   * @default "offcanvas"
   */
  sidebarCollapsible?: "offcanvas" | "icon" | "none";

  /**
   * Sidebar side
   * @default "left"
   */
  sidebarSide?: "left" | "right";

  /**
   * Default sidebar open state
   * @default true
   */
  sidebarDefaultOpen?: boolean;

  /**
   * Controlled sidebar open state
   */
  sidebarOpen?: boolean;

  /**
   * Callback when sidebar open state changes
   */
  onSidebarOpenChange?: (open: boolean) => void;

  /**
   * Enable collapsible sidebar on desktop
   * @default true
   */
  collapsible?: boolean;

  /**
   * Custom className for the layout container
   */
  className?: string;
}

/**
 * Mobile header component that shows sidebar trigger
 */
const MobileHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & {
    showTrigger?: boolean;
  }
>(({ className, showTrigger = true, children, ...props }, ref) => {
  const { isMobile } = useSidebar();

  if (!isMobile) return null;

  return (
    <header
      ref={ref}
      className={cn(
        "sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-background/80 backdrop-blur-sm px-4 md:hidden",
        className
      )}
      {...props}
    >
      {showTrigger && (
        <SidebarTrigger className="h-7 w-7" />
      )}
      <div className="flex-1">{children}</div>
    </header>
  );
});
MobileHeader.displayName = "MobileHeader";

/**
 * Desktop header component
 */
const DesktopHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, ...props }, ref) => {
  return (
    <header
      ref={ref}
      className={cn(
        "sticky top-0 z-30 flex h-14 items-center gap-2 border-b border-border bg-background/80 backdrop-blur-sm px-4 hidden md:flex",
        className
      )}
      {...props}
    >
      {children}
    </header>
  );
});
DesktopHeader.displayName = "DesktopHeader";

/**
 * SidebarLayout - A responsive layout component with sidebar navigation
 *
 * Features:
 * - Mobile drawer sidebar (< 768px)
 * - Desktop collapsible sidebar (>= 768px)
 * - Smooth transitions
 * - Auto-close on navigation (mobile) - handled by SidebarMenuButton
 *
 * Inspired by fumadocs-dev's sidebar behavior with meccs-ui design system.
 *
 * @example
 * ```tsx
 * <SidebarLayout
 *   sidebar={
 *     <>
 *       <SidebarHeader>
 *         <SidebarBrand logo="..." appName="App" />
 *       </SidebarHeader>
 *       <SidebarContent>
 *         <SidebarMenu>...</SidebarMenu>
 *       </SidebarContent>
 *     </>
 *   }
 *   header={<Navbar />}
 * >
 *   <main>Content</main>
 * </SidebarLayout>
 * ```
 */
export const SidebarLayout = React.forwardRef<HTMLDivElement, SidebarLayoutProps>(
  (
    {
      sidebar,
      header,
      footer,
      children,
      sidebarVariant = "sidebar",
      sidebarCollapsible = "offcanvas",
      sidebarSide = "left",
      sidebarDefaultOpen = true,
      sidebarOpen,
      onSidebarOpenChange,
      collapsible = true,
      className,
      ...props
    },
    ref
  ) => {
    return (
      <SidebarProvider
        defaultOpen={sidebarDefaultOpen}
        open={sidebarOpen}
        onOpenChange={onSidebarOpenChange}
      >
        <div
          ref={ref}
          className={cn(
            "flex min-h-screen w-full flex-col bg-background",
            className
          )}
          {...props}
        >
          {/* Mobile Header */}
          {header && (
            <MobileHeader showTrigger={!!sidebar}>
              {header}
            </MobileHeader>
          )}

          <div className="flex flex-1 min-h-0">
            {/* Sidebar */}
            {sidebar && (
              <Sidebar
                variant={sidebarVariant}
                collapsible={collapsible ? sidebarCollapsible : "none"}
                side={sidebarSide}
              >
                {sidebar}
              </Sidebar>
            )}

            {/* Main Content Area */}
            <SidebarInset className="flex flex-col min-h-0">
              {/* Desktop Header */}
              {header && (
                <DesktopHeader>
                  {sidebar && <SidebarTrigger className="h-7 w-7" />}
                  <div className="flex-1">{header}</div>
                </DesktopHeader>
              )}

              {/* Main Content */}
              <main className="flex-1 overflow-auto">
                {children}
              </main>

              {/* Footer */}
              {footer && (
                <footer className="flex-shrink-0 border-t border-border bg-background">
                  {footer}
                </footer>
              )}
            </SidebarInset>
          </div>
        </div>
      </SidebarProvider>
    );
  }
);

SidebarLayout.displayName = "SidebarLayout";

