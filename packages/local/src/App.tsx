import * as React from "react";
import { ThemeProvider, ThreeColumnLayout, useThreeColumnLayout } from "@ctesibius/meccs-ui";
import {
  SidebarContent,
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
} from "@ctesibius/meccs-ui/components/ui/sidebar";
import { Select, SelectContent, SelectItem, SelectOptions, SelectTrigger, SelectValue } from "@ctesibius/meccs-ui/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleIcon, CollapsibleTrigger } from "@ctesibius/meccs-ui/components/ui/collapsible";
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
import { ProjectDetailPage } from "./pages/ProjectDetailPage";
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
import { TableOfContentsPage } from "./pages/TableOfContentsPage";
import { DebugToggle } from "./components/DebugToggle";
import { SonnerToaster } from "@ctesibius/meccs-ui/components/ui/sonner";

// Helper function to get page title
const getPageTitle = (pageId: string): string => {
  const titleMap: Record<string, string> = {
    "dashboard": "Dashboard",
    "analytics-overview": "Analytics Overview",
    "analytics-reports": "Analytics Reports",
    "analytics-insights": "Analytics Insights",
    "projects-all": "All Projects",
    "projects-active": "Active Projects",
    "projects-archived": "Archived Projects",
    "projects-templates": "Project Templates",
    "project-detail": "Project Details",
    "documents-all": "All Documents",
    "documents-recent": "Recent Documents",
    "documents-shared": "Shared Documents",
    "calendar": "Calendar",
    "notifications": "Notifications",
    "table-of-contents": "Table of Contents",
  };
  return titleMap[pageId] || "Dashboard";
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
  "project-detail": ProjectDetailPage,
  "documents-all": AllDocumentsPage,
  "documents-recent": RecentDocumentsPage,
  "documents-shared": SharedDocumentsPage,
  "calendar": CalendarPage,
  "notifications": NotificationsPage,
  "table-of-contents": TableOfContentsPage,
};

// Sidebar content component for each navbar item
const SidebarContentComponent = ({
  navbarItemId,
  selectedWorkspace,
  setSelectedWorkspace,
  openSubMenus,
  setOpenSubMenus,
  currentPageId,
}: {
  navbarItemId: string;
  selectedWorkspace: string;
  setSelectedWorkspace: (id: string) => void;
  openSubMenus: Record<string, boolean>;
  setOpenSubMenus: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  currentPageId: string;
}) => {
  const { setContent } = useThreeColumnLayout();

  // Find the menu item for this navbar item
  const menuItem = mockMenuItems.find((item) => item.id === navbarItemId);
  if (!menuItem) return null;

  const handleSubMenuItemClick = (subItem: { onClick?: () => void; pageId?: string }) => {
    if (subItem.onClick) {
      subItem.onClick();
    }
    if (subItem.pageId) {
      setContent(subItem.pageId);
    }
  };

  const handleDirectItemClick = (item: MenuItem) => {
    if (item.onClick) {
      item.onClick();
    }
    if (item.pageId) {
      setContent(item.pageId);
    }
  };

  // Render sidebar content specific to this navbar item
  const renderSidebarContent = () => {
    // If this item has subItems, show them
    if (menuItem.subItems && menuItem.subItems.length > 0) {
      return (
        <SidebarGroup>
          <SidebarGroupLabel>{menuItem.label}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItem.subItems.map((subItem) => {
                const isActive = currentPageId === subItem.pageId;
                return (
                  <SidebarMenuItem key={subItem.id}>
                    <SidebarMenuSubButton
                      onClick={() => handleSubMenuItemClick(subItem)}
                      isActive={isActive}
                    >
                      {subItem.icon && <subItem.icon className="h-4 w-4" />}
                      <span>{subItem.label}</span>
                    </SidebarMenuSubButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      );
    }

    // If this is a direct item (no subItems), show it as active
    const isActive = currentPageId === menuItem.pageId;
    return (
      <SidebarGroup>
        <SidebarGroupLabel>{menuItem.label}</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton
                onClick={() => handleDirectItemClick(menuItem)}
                isActive={isActive}
              >
                <menuItem.icon className="h-4 w-4" />
                <span>{menuItem.label}</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    );
  };

  return (
    <SidebarContent>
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

      {renderSidebarContent()}
    </SidebarContent>
  );
};

const App = () => {
  const [selectedWorkspace, setSelectedWorkspace] = useState("1");
  const [openSubMenus, setOpenSubMenus] = useState<Record<string, boolean>>({});
  const [currentPageId, setCurrentPageId] = useState<string>("dashboard");

  // Create navbar items from menu items (icon-only)
  // Icons are sized by ThreeColumnLayout block (h-4 w-4), no need to specify here
  const navbarItems = mockMenuItems.map((item) => ({
    id: item.id,
    icon: <item.icon />,
    label: item.label,
  }));

  // Create sidebar content map - each navbar item has its own sidebar content
  const sidebarContent: Record<string, React.ReactNode> = {};
  mockMenuItems.forEach((item) => {
    sidebarContent[item.id] = (
      <SidebarContentComponent
        navbarItemId={item.id}
        selectedWorkspace={selectedWorkspace}
        setSelectedWorkspace={setSelectedWorkspace}
        openSubMenus={openSubMenus}
        setOpenSubMenus={setOpenSubMenus}
        currentPageId={currentPageId}
      />
    );
  });

  // Create content map - maps pageId to page component
  const contentMap: Record<string, React.ReactNode> = {};
  Object.entries(pageMap).forEach(([pageId, PageComponent]) => {
    contentMap[pageId] = <PageComponent />;
  });

  // Convert mockUserProfileMenu to SettingsMenuItem format
  const settingsMenuItems = mockUserProfileMenu.map((item) => ({
    id: item.id,
    label: item.label,
    icon: item.icon,
    onClick: item.onClick,
    separator: item.separator,
  }));

  return (
    <ThemeProvider defaultTheme="system" enableSystem>
      <DesignSystemProvider>
        <TooltipProvider>
          <ThreeColumnLayout
            navbarItems={navbarItems}
            sidebarContent={sidebarContent}
            contentMap={contentMap}
            defaultNavbarItemId="dashboard"
            defaultContentId="dashboard"
            onContentChange={(contentId) => {
              setCurrentPageId(contentId);
            }}
            settingsMenuItems={settingsMenuItems}
            userProfile={mockUserProfile}
            header={{
              title: getPageTitle(currentPageId),
              showSidebarTrigger: true, // Show trigger to collapse/expand sidebar
            }}
          />
          <SonnerToaster />
          <DebugToggle />
        </TooltipProvider>
      </DesignSystemProvider>
    </ThemeProvider>
  );
};

export default App;
