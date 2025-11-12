import { useNavigate, useLocation } from "react-router-dom";
import { cn, Accordion, AccordionItem, AccordionTrigger, AccordionContent, Separator, Button, Avatar, AvatarFallback, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@ctesibius/meccs-ui";
import {
  Database,
  FileSearch,
  GitBranch,
  FolderKanban,
  BarChart3,
  Calendar,
  Users,
  LayoutDashboard,
  FileText,
  Wrench,
  User,
  Settings,
  LogOut,
} from "lucide-react";
import { useState, useEffect } from "react";
import { ThemeToggle } from "./ThemeToggle";

interface NavItem {
  id: string;
  label: string;
  path: string;
  icon: React.ComponentType<{ className?: string }>;
  children?: NavItem[];
}

const navItems: NavItem[] = [
  {
    id: "data-management",
    label: "Data Management",
    path: "/data-resources",
    icon: Database,
    children: [
      {
        id: "data-resources",
        label: "Data Resources",
        path: "/data-resources",
        icon: Database,
      },
      {
        id: "query-manager",
        label: "Query Manager",
        path: "/query-manager",
        icon: FileSearch,
      },
    ],
  },
  {
    id: "mapping",
    label: "Mapping",
    path: "/data-mapping",
    icon: GitBranch,
    children: [
      {
        id: "data-mapping",
        label: "Data Mapping",
        path: "/data-mapping",
        icon: GitBranch,
      },
      {
        id: "project-mapping",
        label: "Project Mapping",
        path: "/project-mapping",
        icon: FolderKanban,
      },
    ],
  },
  {
    id: "app-builder",
    label: "App Builder",
    path: "/report-builder",
    icon: LayoutDashboard,
    children: [
      {
        id: "report-builder",
        label: "Report Builder",
        path: "/report-builder",
        icon: FileText,
      },
      {
        id: "project-builder",
        label: "Project Builder",
        path: "/project-builder",
        icon: Wrench,
      },
      {
        id: "dashboard-builder",
        label: "Dashboard Builder",
        path: "/dashboard-builder",
        icon: LayoutDashboard,
      },
    ],
  },
  {
    id: "work-management",
    label: "Work Management",
    path: "/timeline",
    icon: FolderKanban,
    children: [
      {
        id: "timeline",
        label: "Timeline",
        path: "/timeline",
        icon: Calendar,
      },
      {
        id: "portfolio",
        label: "Portfolio",
        path: "/portfolio",
        icon: FolderKanban,
      },
      {
        id: "reports",
        label: "Reports",
        path: "/reports",
        icon: BarChart3,
      },
      {
        id: "labors",
        label: "Labors",
        path: "/labors",
        icon: Users,
      },
    ],
  },
];

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  // Find which section contains the active route
  const findActiveSection = () => {
    return navItems.find(
      (section) =>
        section.path === location.pathname ||
        section.children?.some((child) => child.path === location.pathname)
    )?.id || "data-management";
  };

  const [expandedSection, setExpandedSection] = useState<string>(findActiveSection());

  // Auto-expand section when route changes
  useEffect(() => {
    const activeSection = findActiveSection();
    if (activeSection) {
      setExpandedSection(activeSection);
    }
  }, [location.pathname]);

  // Find active child item for nested accordion
  const findActiveChild = (sectionId: string) => {
    const section = navItems.find((s) => s.id === sectionId);
    return section?.children?.find((child) => isActive(child.path))?.id;
  };

  return (
    <aside className="w-full flex flex-col h-full overflow-hidden">
      <nav className="flex-1 p-4 overflow-y-auto">
        <Accordion
          type="single"
          variant="tree"
          indicatorPosition="right"
          showIcon
          collapsible
          value={expandedSection}
          onValueChange={(value) => {
            if (typeof value === "string" && value) {
              setExpandedSection(value);
            }
          }}
          className="w-full"
        >
          {(() => {
            const currentActiveSection = findActiveSection();
            return navItems.map((section) => {
              const hasChildren = section.children && section.children.length > 0;
              const isSectionActive = section.id === currentActiveSection;
              const activeChildId = findActiveChild(section.id);

              return (
                <AccordionItem key={section.id} value={section.id} className="border-none">
                  <AccordionTrigger
                    value={section.id}
                    icon={section.icon}
                    className={cn(
                      "w-full",
                      (isSectionActive || activeChildId) && "bg-muted"
                    )}
                    onClick={() => {
                      if (!hasChildren) {
                        navigate(section.path);
                      }
                    }}
                  >
                    {section.label}
                  </AccordionTrigger>

                  {hasChildren && (
                    <AccordionContent value={section.id}>
                      {/* Nested Accordion for Level 1 children */}
                      <Accordion
                        type="single"
                        variant="tree"
                        indicatorPosition="right"
                        collapsible
                        value={activeChildId || undefined}
                        className="w-full"
                      >
                        {section.children?.map((child) => (
                          <AccordionItem key={child.id} value={child.id} className="border-none">
                            <AccordionTrigger
                              value={child.id}
                              icon={child.icon}
                              className={cn(
                                "w-full",
                                isActive(child.path) && "bg-muted"
                              )}
                              onClick={() => navigate(child.path)}
                            >
                              {child.label}
                            </AccordionTrigger>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </AccordionContent>
                  )}
                </AccordionItem>
              );
            });
          })()}
        </Accordion>
      </nav>

      {/* Separator and Theme Toggle at bottom */}
      <div className="flex-shrink-0 px-4 py-2">
        <Separator className="mb-2" />
        <div className="flex items-center justify-center gap-2">
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="relative">
                <Avatar className="h-8 w-8">
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="top" align="end" className="w-56">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Settings</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </aside>
  );
}

