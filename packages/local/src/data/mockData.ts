import {
  Home,
  Settings,
  User,
  BarChart3,
  Folder,
  Building2,
  Palette,
  Users,
  FileText,
  Calendar,
  Bell,
  Mail,
  Search,
  HelpCircle,
  CreditCard,
  LogOut,
  type LucideIcon
} from "lucide-react";

// Workspace data
export interface Workspace {
  id: string;
  name: string;
  logoFallback: string;
  description?: string;
}

export const mockWorkspaces: Workspace[] = [
  {
    id: "1",
    name: "Acme Corp",
    logoFallback: "A",
    description: "Main workspace"
  },
  {
    id: "2",
    name: "Tech Startup",
    logoFallback: "T",
    description: "Development workspace"
  },
  {
    id: "3",
    name: "Design Studio",
    logoFallback: "D",
    description: "Creative workspace"
  },
];

// Menu item types
export interface MenuSubItem {
  id: string;
  label: string;
  icon?: LucideIcon;
  onClick?: () => void;
  pageId?: string; // ID of the page to navigate to
}

export interface MenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
  isActive?: boolean;
  onClick?: () => void;
  pageId?: string; // ID of the page to navigate to (for items without submenus)
  subItems?: MenuSubItem[];
}

// Main navigation menu items
export const mockMenuItems: MenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: Home,
    isActive: true,
    pageId: "dashboard",
    onClick: () => console.log("Dashboard clicked"),
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: BarChart3,
    subItems: [
      {
        id: "overview",
        label: "Overview",
        pageId: "analytics-overview",
        onClick: () => console.log("Analytics > Overview clicked"),
      },
      {
        id: "reports",
        label: "Reports",
        pageId: "analytics-reports",
        onClick: () => console.log("Analytics > Reports clicked"),
      },
      {
        id: "insights",
        label: "Insights",
        pageId: "analytics-insights",
        onClick: () => console.log("Analytics > Insights clicked"),
      },
    ],
  },
  {
    id: "projects",
    label: "Projects",
    icon: Folder,
    subItems: [
      {
        id: "all-projects",
        label: "All Projects",
        pageId: "projects-all",
        onClick: () => console.log("Projects > All Projects clicked"),
      },
      {
        id: "active",
        label: "Active",
        pageId: "projects-active",
        onClick: () => console.log("Projects > Active clicked"),
      },
      {
        id: "archived",
        label: "Archived",
        pageId: "projects-archived",
        onClick: () => console.log("Projects > Archived clicked"),
      },
      {
        id: "templates",
        label: "Templates",
        pageId: "projects-templates",
        onClick: () => console.log("Projects > Templates clicked"),
      },
    ],
  },
  {
    id: "documents",
    label: "Documents",
    icon: FileText,
    subItems: [
      {
        id: "all-documents",
        label: "All Documents",
        pageId: "documents-all",
        onClick: () => console.log("Documents > All Documents clicked"),
      },
      {
        id: "recent",
        label: "Recent",
        pageId: "documents-recent",
        onClick: () => console.log("Documents > Recent clicked"),
      },
      {
        id: "shared",
        label: "Shared with me",
        pageId: "documents-shared",
        onClick: () => console.log("Documents > Shared clicked"),
      },
    ],
  },
  {
    id: "calendar",
    label: "Calendar",
    icon: Calendar,
    pageId: "calendar",
    onClick: () => console.log("Calendar clicked"),
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: Bell,
    pageId: "notifications",
    onClick: () => console.log("Notifications clicked"),
  },
];

// User profile dropdown menu items
export interface DropdownMenuItem {
  id: string;
  label: string;
  icon: LucideIcon;
  onClick?: () => void;
  separator?: boolean;
}

export const mockUserProfileMenu: DropdownMenuItem[] = [
  {
    id: "workspace-settings",
    label: "Workspace Settings",
    icon: Building2,
    onClick: () => console.log("Workspace Settings clicked"),
  },
  {
    id: "organization-settings",
    label: "Organization Settings",
    icon: Users,
    onClick: () => console.log("Organization Settings clicked"),
  },
  {
    id: "profile",
    label: "Profile",
    icon: User,
    onClick: () => console.log("Profile clicked"),
  },
  {
    id: "billing",
    label: "Billing",
    icon: CreditCard,
    onClick: () => console.log("Billing clicked"),
  },
  {
    id: "separator-1",
    label: "",
    icon: Settings,
    separator: true,
  },
  {
    id: "theme",
    label: "Theme",
    icon: Palette,
    onClick: () => console.log("Theme clicked"),
  },
  {
    id: "help",
    label: "Help & Support",
    icon: HelpCircle,
    onClick: () => console.log("Help clicked"),
  },
  {
    id: "separator-2",
    label: "",
    icon: Settings,
    separator: true,
  },
  {
    id: "logout",
    label: "Logout",
    icon: LogOut,
    onClick: () => console.log("Logout clicked"),
  },
];

// User profile data
export interface UserProfile {
  name: string;
  email: string;
  avatarFallback: string;
}

export const mockUserProfile: UserProfile = {
  name: "John Doe",
  email: "john@example.com",
  avatarFallback: "JD",
};

// Sidebar groups configuration
export interface SidebarGroup {
  id: string;
  label: string;
  items: MenuItem[];
}

export const mockSidebarGroups: SidebarGroup[] = [
  {
    id: "main",
    label: "Main",
    items: mockMenuItems,
  },
  {
    id: "secondary",
    label: "Secondary",
    items: [
      {
        id: "search",
        label: "Search",
        icon: Search,
        onClick: () => console.log("Search clicked"),
      },
      {
        id: "mail",
        label: "Mail",
        icon: Mail,
        onClick: () => console.log("Mail clicked"),
      },
    ],
  },
];

