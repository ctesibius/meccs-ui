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
      {
        id: "project-detail",
        label: "Project Detail",
        pageId: "project-detail",
        onClick: () => console.log("Projects > Project Detail clicked"),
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
  {
    id: "table-of-contents",
    label: "Table of Contents",
    icon: FileText,
    pageId: "table-of-contents",
    onClick: () => console.log("Table of Contents clicked"),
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

// Project and Task data
export interface TeamMember {
  id: string;
  name: string;
  email: string;
  avatarFallback: string;
  role: string;
}

// Status and Priority configurations with custom colors
export interface StatusConfig {
  id: string;
  label: string;
  color: string; // Badge variant or custom color
  variant?: "default" | "secondary" | "destructive" | "success" | "warning" | "info" | "accent" | "outline" | "neutral";
}

export interface PriorityConfig {
  id: string;
  label: string;
  color: string; // Badge variant or custom color
  variant?: "default" | "secondary" | "destructive" | "success" | "warning" | "info" | "accent" | "outline" | "neutral";
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: "todo" | "in-progress" | "review" | "done";
  priority: "low" | "medium" | "high" | "urgent";
  assigneeId: string;
  dueDate: string;
  startDate?: string;
  tags: string[];
  progress: number;
  order?: number; // Order within the status/column (lower number = higher position)
  // Optional: Custom colors can override default mapping
  // Can be: Badge variant name ("success", "warning", etc.) or custom hex color
  statusColor?: string;
  priorityColor?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  status: "planning" | "active" | "on-hold" | "completed";
  startDate: string;
  endDate: string;
  progress: number;
  teamMemberIds: string[];
  tasks: Task[];
}

// User-defined status and priority configurations
// In a real app, these would come from database/user preferences
export const mockStatusConfigs: Record<string, StatusConfig> = {
  todo: {
    id: "todo",
    label: "To Do",
    color: "neutral",
    variant: "neutral",
  },
  "in-progress": {
    id: "in-progress",
    label: "In Progress",
    color: "info",
    variant: "info",
  },
  review: {
    id: "review",
    label: "Review",
    color: "warning",
    variant: "warning",
  },
  done: {
    id: "done",
    label: "Done",
    color: "success",
    variant: "success",
  },
};

export const mockPriorityConfigs: Record<string, PriorityConfig> = {
  low: {
    id: "low",
    label: "Low",
    color: "neutral",
    variant: "neutral",
  },
  medium: {
    id: "medium",
    label: "Medium",
    color: "info",
    variant: "info",
  },
  high: {
    id: "high",
    label: "High",
    color: "warning",
    variant: "warning",
  },
  urgent: {
    id: "urgent",
    label: "Urgent",
    color: "destructive",
    variant: "destructive",
  },
};

export const mockTeamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Alice Johnson",
    email: "alice@example.com",
    avatarFallback: "AJ",
    role: "Project Manager",
  },
  {
    id: "2",
    name: "Bob Smith",
    email: "bob@example.com",
    avatarFallback: "BS",
    role: "Frontend Developer",
  },
  {
    id: "3",
    name: "Carol White",
    email: "carol@example.com",
    avatarFallback: "CW",
    role: "Backend Developer",
  },
  {
    id: "4",
    name: "David Brown",
    email: "david@example.com",
    avatarFallback: "DB",
    role: "Designer",
  },
  {
    id: "5",
    name: "Emma Davis",
    email: "emma@example.com",
    avatarFallback: "ED",
    role: "QA Engineer",
  },
];

export const mockProject: Project = {
  id: "1",
  name: "Website Redesign",
  description: "Complete redesign of the company website with modern UI/UX, improved performance, and mobile responsiveness.",
  status: "active",
  startDate: "2024-01-15",
  endDate: "2024-06-30",
  progress: 45,
  teamMemberIds: ["1", "2", "3", "4", "5"],
  tasks: [
    {
      id: "t1",
      title: "Design System Setup",
      description: "Create comprehensive design system with color palette, typography, and component library",
      status: "done",
      priority: "high",
      assigneeId: "4",
      dueDate: "2024-02-15",
      startDate: "2024-01-20",
      tags: ["design", "foundation"],
      progress: 100,
      order: 1,
    },
    {
      id: "t2",
      title: "Homepage Wireframes",
      description: "Design wireframes for homepage layout and user flow",
      status: "done",
      priority: "high",
      assigneeId: "4",
      dueDate: "2024-02-28",
      startDate: "2024-02-16",
      tags: ["design", "wireframes"],
      progress: 100,
      order: 2,
    },
    {
      id: "t3",
      title: "Frontend Architecture",
      description: "Set up React application structure, routing, and state management",
      status: "in-progress",
      priority: "high",
      assigneeId: "2",
      dueDate: "2024-03-15",
      startDate: "2024-03-01",
      tags: ["frontend", "architecture"],
      progress: 65,
      order: 1,
    },
    {
      id: "t4",
      title: "API Integration",
      description: "Integrate backend APIs for user authentication and data fetching",
      status: "in-progress",
      priority: "high",
      assigneeId: "3",
      dueDate: "2024-03-20",
      startDate: "2024-03-05",
      tags: ["backend", "api"],
      progress: 40,
      order: 2,
    },
    {
      id: "t5",
      title: "Component Library",
      description: "Build reusable UI components based on design system",
      status: "in-progress",
      priority: "medium",
      assigneeId: "2",
      dueDate: "2024-04-01",
      startDate: "2024-03-10",
      tags: ["frontend", "components"],
      progress: 30,
      order: 3,
    },
    {
      id: "t6",
      title: "Mobile Responsiveness",
      description: "Ensure all pages are fully responsive and work on mobile devices",
      status: "todo",
      priority: "medium",
      assigneeId: "2",
      dueDate: "2024-04-15",
      tags: ["frontend", "responsive"],
      progress: 0,
      order: 1,
    },
    {
      id: "t7",
      title: "Performance Optimization",
      description: "Optimize page load times, implement code splitting, and lazy loading",
      status: "todo",
      priority: "medium",
      assigneeId: "3",
      dueDate: "2024-05-01",
      tags: ["performance", "optimization"],
      progress: 0,
      order: 2,
    },
    {
      id: "t8",
      title: "Testing & QA",
      description: "Comprehensive testing of all features, bug fixes, and quality assurance",
      status: "todo",
      priority: "high",
      assigneeId: "5",
      dueDate: "2024-05-30",
      tags: ["testing", "qa"],
      progress: 0,
      order: 3,
    },
    {
      id: "t9",
      title: "Content Migration",
      description: "Migrate existing content to new website structure",
      status: "review",
      priority: "low",
      assigneeId: "1",
      dueDate: "2024-04-30",
      startDate: "2024-04-01",
      tags: ["content", "migration"],
      progress: 80,
      order: 1,
    },
    {
      id: "t10",
      title: "SEO Optimization",
      description: "Implement SEO best practices, meta tags, and sitemap",
      status: "todo",
      priority: "medium",
      assigneeId: "1",
      dueDate: "2024-05-15",
      tags: ["seo", "optimization"],
      progress: 0,
      order: 4,
    },
  ],
};

