import * as React from "react";
import { ThemeProvider } from "next-themes";
import { WorkspaceDashboardBlock } from "@ctesibius/meccs-ui";
import {
  Sidebar,
  SidebarBrand,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarRail,
} from "@ctesibius/meccs-ui/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@ctesibius/meccs-ui/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectOptions, SelectTrigger, SelectValue } from "@ctesibius/meccs-ui/components/ui/select";
import { Avatar, AvatarFallback } from "@ctesibius/meccs-ui/components/ui/avatar";
import { Button } from "@ctesibius/meccs-ui/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleIcon, CollapsibleTrigger } from "@ctesibius/meccs-ui/components/ui/collapsible";
import { useSidebar } from "@ctesibius/meccs-ui/components/ui/sidebar";
import { DesignSystemProvider, TooltipProvider } from "@ctesibius/meccs-ui";
import { ChevronRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@ctesibius/meccs-ui/lib/utils";
import {
  mockWorkspaces,
  mockMenuItems,
  mockUserProfileMenu,
  mockUserProfile,
  type Workspace,
  type MenuItem,
  type DropdownMenuItem,
} from "./data/mockData";
import { DashboardPage } from "./pages/DashboardPage";
import {
  AnalyticsOverviewPage,
  AnalyticsReportsPage,
  AnalyticsInsightsPage,
} from "./pages/AnalyticsPage";
import {
  AllProjectsPage,
  ActiveProjectsPage,
  ArchivedProjectsPage,
  ProjectTemplatesPage,
} from "./pages/ProjectsPage";
import {
  AllDocumentsPage,
  RecentDocumentsPage,
  SharedDocumentsPage,
} from "./pages/DocumentsPage";
import { CalendarPage } from "./pages/CalendarPage";
import { NotificationsPage } from "./pages/NotificationsPage";

// Welcome Header Component with animated burger icon
const WelcomeHeader = () => {
  const { open, toggleSidebar } = useSidebar();

  return (
    <Collapsible open={open} onOpenChange={(isOpen) => {
      if (isOpen !== open) {
        toggleSidebar();
      }
    }}>
      <CollapsibleTrigger className="flex items-center gap-3 mb-4 hover:opacity-80 transition-opacity w-full text-left">
        <CollapsibleIcon className="text-foreground shrink-0" />
        <h1 className="text-2xl font-bold">Welcome to Your Dashboard</h1>
      </CollapsibleTrigger>
    </Collapsible>
  );
};

// Page mapping - maps pageId to React component
const pageMap: Record<string, React.ComponentType> = {
  "dashboard": DashboardPage,
  "analytics-overview": AnalyticsOverviewPage,
  "analytics-reports": AnalyticsReportsPage,
  "analytics-insights": AnalyticsInsightsPage,
  "projects-all": AllProjectsPage,
  "projects-active": ActiveProjectsPage,
  "projects-archived": ArchivedProjectsPage,
  "projects-templates": ProjectTemplatesPage,
  "documents-all": AllDocumentsPage,
  "documents-recent": RecentDocumentsPage,
  "documents-shared": SharedDocumentsPage,
  "calendar": CalendarPage,
  "notifications": NotificationsPage,
};

const App = () => {
  const [selectedWorkspace, setSelectedWorkspace] = useState("1");
  const [openSubMenus, setOpenSubMenus] = useState<Record<string, boolean>>({});
  const [currentPageId, setCurrentPageId] = useState<string>("dashboard");

  const currentWorkspace = mockWorkspaces.find((w) => w.id === selectedWorkspace) || mockWorkspaces[0];
  const CurrentPage = pageMap[currentPageId] || DashboardPage;

  const toggleSubMenu = (id: string) => {
    setOpenSubMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleMenuItemClick = (item: MenuItem) => {
    if (item.onClick) {
      item.onClick();
    }
    // If item has subItems, toggle the submenu
    if (item.subItems && item.subItems.length > 0) {
      toggleSubMenu(item.id);
    } else if (item.pageId) {
      // Navigate to page if it has a pageId
      setCurrentPageId(item.pageId);
    }
  };

  const handleSubMenuItemClick = (subItem: { onClick?: () => void; pageId?: string }) => {
    if (subItem.onClick) {
      subItem.onClick();
    }
    if (subItem.pageId) {
      // Navigate to submenu page
      setCurrentPageId(subItem.pageId);
    }
  };

  const handleDropdownItemClick = (item: DropdownMenuItem) => {
    if (item.onClick) {
      item.onClick();
    }
  };

  const sidebar = (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2">
          <div className="flex-1">
            <Select
              value={selectedWorkspace}
              onValueChange={(value) => {
                if (typeof value === "string") {
                  setSelectedWorkspace(value);
                  console.log("Workspace changed to:", value);
                }
              }}
              options={mockWorkspaces.map((w) => ({
                value: w.id,
                label: w.name,
              }))}
            >
              <SelectTrigger className="h-8 w-full border-0 bg-transparent shadow-none hover:bg-sidebar-accent focus:ring-0">
                <SelectValue />
              </SelectTrigger>
              <SelectContent matchTriggerWidth={true}>
                {mockWorkspaces.map((workspace) => (
                  <SelectItem key={workspace.id} value={workspace.id}>
                    <div className="flex items-center gap-2">
                      <div className="h-4 w-4 rounded bg-primary text-primary-foreground flex items-center justify-center text-xs font-semibold">
                        {workspace.logoFallback}
                      </div>
                      <span>{workspace.name}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mockMenuItems.map((item) => {
                const Icon = item.icon;
                const hasSubItems = item.subItems && item.subItems.length > 0;

                if (hasSubItems) {
                  return (
                    <Collapsible
                      key={item.id}
                      open={openSubMenus[item.id]}
                      onOpenChange={(open) => setOpenSubMenus((prev) => ({ ...prev, [item.id]: open }))}
                    >
                      <SidebarMenuItem>
                        <SidebarMenuButton onClick={() => handleMenuItemClick(item)}>
                          <Icon className="h-4 w-4" />
                          <span>{item.label}</span>
                          <ChevronRight
                            className={cn("ml-auto h-4 w-4 transition-transform", openSubMenus[item.id] && "rotate-90")}
                          />
                        </SidebarMenuButton>
                        <CollapsibleContent>
                          <SidebarMenuSub>
                            {item.subItems?.map((subItem) => (
                              <SidebarMenuSubItem key={subItem.id}>
                                <SidebarMenuSubButton
                                  onClick={() => handleSubMenuItemClick(subItem)}
                                  isActive={currentPageId === subItem.pageId}
                                >
                                  {subItem.icon && <subItem.icon className="h-4 w-4" />}
                                  <span>{subItem.label}</span>
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            ))}
                          </SidebarMenuSub>
                        </CollapsibleContent>
                      </SidebarMenuItem>
                    </Collapsible>
                  );
                }

                // Check if this item or any of its subitems is active
                const isItemActive = currentPageId === item.pageId ||
                  item.subItems?.some((subItem) => currentPageId === subItem.pageId);

                return (
                  <SidebarMenuItem key={item.id}>
                    <SidebarMenuButton
                      isActive={isItemActive || (item.isActive && currentPageId === "dashboard")}
                      onClick={() => handleMenuItemClick(item)}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-start gap-3 h-auto p-2 hover:bg-sidebar-accent">
              <Avatar className="h-8 w-8">
                <AvatarFallback>{mockUserProfile.avatarFallback}</AvatarFallback>
              </Avatar>
              <div className="flex-1 text-left min-w-0">
                <div className="text-sm font-medium truncate">{mockUserProfile.name}</div>
                <div className="text-xs text-muted-foreground truncate">{mockUserProfile.email}</div>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            {mockUserProfileMenu.map((item) => {
              if (item.separator) {
                return <DropdownMenuSeparator key={item.id} />;
              }
              const Icon = item.icon;
              return (
                <DropdownMenuItem key={item.id} onClick={() => handleDropdownItemClick(item)}>
                  <Icon className="mr-2 h-4 w-4" />
                  <span>{item.label}</span>
                </DropdownMenuItem>
              );
            })}
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>

      {/* SidebarRail provides the clickable border to expand/collapse */}
      <SidebarRail />
    </Sidebar>
  );

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <DesignSystemProvider>
        <TooltipProvider>
          <WorkspaceDashboardBlock sidebar={sidebar}>
            <CurrentPage />
          </WorkspaceDashboardBlock>
        </TooltipProvider>
      </DesignSystemProvider>
    </ThemeProvider>
  );
};

export default App;
