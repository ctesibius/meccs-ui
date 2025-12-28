import * as React from "react";
import { Navbar, NavbarProps } from "../navigation/Navbar";
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

export type SidebarVariant = "sidebar" | "floating" | "inset";
export type SidebarCollapsible = "offcanvas" | "icon" | "none";
export type SidebarSide = "left" | "right";

export interface AppLayoutProps extends React.HTMLAttributes<HTMLDivElement> {
  navbar?: React.ReactNode | NavbarProps;
  sidebar?: React.ReactNode; // Composable sidebar component
  footer?: React.ReactNode;
  children: React.ReactNode;
  // Sidebar configuration
  sidebarVariant?: SidebarVariant;
  sidebarCollapsible?: SidebarCollapsible;
  sidebarSide?: SidebarSide;
  sidebarDefaultOpen?: boolean;
  sidebarOpen?: boolean;
  onSidebarOpenChange?: (open: boolean) => void;
  // Optional: Content mapping for sidebar items (if block handles routing)
  contentMap?: Record<string, React.ReactNode>;
  activeContentId?: string;
  className?: string;
}

export const AppLayout = React.forwardRef<HTMLDivElement, AppLayoutProps>(
  (
    {
      navbar,
      sidebar,
      footer,
      children,
      sidebarVariant = "sidebar",
      sidebarCollapsible = "offcanvas",
      sidebarSide = "left",
      sidebarDefaultOpen = true,
      sidebarOpen,
      onSidebarOpenChange,
      contentMap,
      activeContentId,
      className,
      ...props
    },
    ref,
  ) => {
    // Render navbar
    const navbarElement = React.useMemo(() => {
      if (!navbar) return null;

      if (React.isValidElement(navbar)) {
        // If it's already a Navbar component, clone it with SidebarTrigger
        const navbarProps = navbar.props as NavbarProps;
        return React.cloneElement(navbar as React.ReactElement<NavbarProps>, {
          showSidebarToggle: !!sidebar,
          ...navbarProps,
        });
      }
      return (
        <Navbar
          {...(navbar as NavbarProps)}
          showSidebarToggle={!!sidebar}
        />
      );
    }, [navbar, sidebar]);

    // Determine which content to show
    const renderedContent = React.useMemo(() => {
      if (contentMap && activeContentId && contentMap[activeContentId]) {
        return contentMap[activeContentId];
      }
      return children;
    }, [contentMap, activeContentId, children]);

    return (
      <SidebarProvider
        defaultOpen={sidebarDefaultOpen}
        open={sidebarOpen}
        onOpenChange={onSidebarOpenChange}
      >
        <div
          ref={ref}
          className={cn("flex flex-col h-screen w-full bg-background", className)}
          {...props}
        >
          <div className="flex flex-1 min-h-0">
            {/* Sidebar */}
            {sidebar && (
              <Sidebar
                variant={sidebarVariant}
                collapsible={sidebarCollapsible}
                side={sidebarSide}
              >
                {sidebar}
              </Sidebar>
            )}

            {/* Main Content Area */}
            <SidebarInset>
              {/* Navbar in header */}
              {navbarElement && (
                <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border bg-background px-4">
                  {sidebar && <SidebarTrigger />}
                  {navbarElement}
                </header>
              )}

              {/* Main Content */}
              <main className="flex-1 overflow-auto">
                {renderedContent}
              </main>
            </SidebarInset>
          </div>

          {/* Footer */}
          {footer && (
            <footer className="flex-shrink-0 border-t border-border bg-background">
              {footer}
            </footer>
          )}
        </div>
      </SidebarProvider>
    );
  },
);

AppLayout.displayName = "AppLayout";
