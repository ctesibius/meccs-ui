import {
  Home,
  Briefcase,
  CheckSquare,
  FolderKanban,
  Bell,
  User,
  Settings,
  HelpCircle,
  FileText,
  Calendar,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  ScrollArea,
  Input,
  Separator,
} from "@ctesibius/meccs-ui";
import { Search } from "lucide-react";


interface SidebarProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
  isSidebarOpen?: boolean;
}

export function Sidebar({ activeSection, onSectionChange, isSidebarOpen }: SidebarProps) {
  const homeItem = {
    id: "home",
    label: "Home",
    icon: Home,
  };
  const HomeIcon = homeItem.icon;

  const menuItems = [
    {
      id: "portfolio",
      label: "Portfolio",
      icon: Briefcase,
      subItems: [
        { id: "all-projects", label: "All Projects" },
        { id: "active", label: "Active" },
        { id: "archived", label: "Archived" },
      ],
    },
    {
      id: "today-tasks",
      label: "Today Tasks",
      icon: CheckSquare,
      subItems: [
        { id: "my-tasks", label: "My Tasks" },
        { id: "overdue", label: "Overdue" },
        { id: "upcoming", label: "Upcoming" },
      ],
    },
    {
      id: "project-lists",
      label: "Project Lists",
      icon: FolderKanban,
      subItems: [
        { id: "list-1", label: "Development" },
        { id: "list-2", label: "Design" },
        { id: "list-3", label: "Marketing" },
      ],
    },
    {
      id: "notification",
      label: "Notification",
      icon: Bell,
      subItems: [
        { id: "all-notifications", label: "All Notifications" },
        { id: "mentions", label: "Mentions" },
        { id: "updates", label: "Updates" },
      ],
    },
    {
      id: "user-profile",
      label: "User Profile",
      icon: User,
      subItems: [
        { id: "profile", label: "My Profile" },
        { id: "preferences", label: "Preferences" },
        { id: "activity", label: "Activity Log" },
      ],
    },
    {
      id: "menu-options",
      label: "Menu Options",
      icon: Settings,
      subItems: [
        { id: "settings", label: "Settings", icon: Settings },
        { id: "help", label: "Help & Support", icon: HelpCircle },
        { id: "documentation", label: "Documentation", icon: FileText },
        { id: "calendar", label: "Calendar", icon: Calendar },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col">
      <div className="h-14 px-4 flex items-center">
        <div className="flex items-center gap-4 flex-1">
          {/* Space for logo - logo is positioned absolutely from parent */}
          <div className="w-12 h-12 flex-shrink-0" />
          <div className="flex-1">
            <h2 className="text-sm font-bold">M E C C S</h2>
            <p className="text-xs text-muted-foreground mt-0.5">WORK MANAGEMENT</p>
          </div>
        </div>
      </div>

     {/* <Separator className="border-sidebar-border my-2" /> */}

      <ScrollArea className="flex-1">
        <div className="p-2">
          {/* Home button - standalone, not in accordion */}
          <button
            className={`w-full py-2 px-3 rounded-md hover:bg-sidebar-accent hover:text-sidebar-accent-foreground transition-colors flex items-center gap-2 ${
              activeSection === homeItem.id
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : ""
            }`}
            onClick={() => onSectionChange?.(homeItem.id)}
          >
            <HomeIcon className="h-4 w-4" />
            <span className="text-sm font-medium">{homeItem.label}</span>
          </button>

          <Separator className="border-sidebar-border my-2" />
        <div className="mt-2 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none z-10" />
          <Input
            placeholder="Search..."
            className="pl-10 bg-background h-8 text-sm"
          />
        </div>
          <Accordion
            type="multiple"
            variant="tree"
            indicatorPosition="right"
            showIcon
            className="w-full"
            value={menuItems
              .filter(item =>
                activeSection === item.id ||
                item.subItems.some(subItem => subItem.id === activeSection)
              )
              .map(item => item.id)
            }
            onValueChange={(values) => {
              // Handle parent item clicks
              const newValues = Array.isArray(values) ? values : [];
              const openedItem = newValues.find(id => !menuItems.find(item => item.id === id)?.subItems.some(subItem => subItem.id === activeSection));
              if (openedItem && !menuItems.find(item => item.id === openedItem)?.subItems.some(subItem => subItem.id === activeSection)) {
                onSectionChange?.(openedItem);
              }
            }}
          >
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isParentActive = activeSection === item.id;
              return (
                <AccordionItem key={item.id} value={item.id} className="border-none">
                  <AccordionTrigger
                    value={item.id}
                    icon={Icon}
                    onClick={() => onSectionChange?.(item.id)}
                    className={`${
                      isParentActive
                        ? "bg-sidebar-accent text-sidebar-accent-foreground"
                        : ""
                    }`}
                  >
                    {item.label}
                  </AccordionTrigger>
                  {item.subItems.length > 0 && (
                    <AccordionContent value={item.id}>
                      <Accordion
                        type="single"
                        variant="tree"
                        indicatorPosition="right"
                        className="w-full"
                        value={activeSection}
                        onValueChange={(value) => {
                          if (typeof value === 'string' && value) {
                            onSectionChange?.(value);
                          }
                        }}
                      >
                        {item.subItems.map((subItem) => (
                          <AccordionItem key={subItem.id} value={subItem.id} className="border-none">
                            <AccordionTrigger
                              value={subItem.id}
                              hideIndicator={true}
                              className={`text-xs ${
                                activeSection === subItem.id
                                  ? ""
                                  : "text-muted-foreground"
                              }`}
                            >
                              {subItem.label}
                            </AccordionTrigger>
                            <AccordionContent value={subItem.id} className="pb-0">
                              {/* Empty content - subItems are leaf nodes */}
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </AccordionContent>
                  )}
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </ScrollArea>

      <div className="p-4 border-t border-sidebar-border">
        <div className="text-xs text-muted-foreground">
          <p className="font-medium mb-1">Quick Stats</p>
          <p>5 Active Projects</p>
          <p>12 Tasks Today</p>
        </div>
      </div>
    </aside>
  );
}

