import type { Meta, StoryObj } from '@storybook/react';
import { WorkspaceDashboardBlock } from '@/blocks/dashboard/WorkspaceDashboardBlock';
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
} from '@/components/ui/sidebar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent } from '@/components/ui/collapsible';
import {
  Home,
  Settings,
  User,
  BarChart3,
  Folder,
  FileText,
  Calendar,
  Mail,
  Bell,
  Database,
  Shield,
  Zap,
  ChevronRight,
  Building2,
  Palette,
  Users,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import * as React from 'react';

const meta = {
  title: 'Application/WorkspaceDashboardBlock',
  component: WorkspaceDashboardBlock,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A simple block wrapper. Users import this and build their own sidebar and content. The SidebarRail component provides a clickable border on the right edge (or left for right-side sidebars) to expand/collapse the sidebar.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof WorkspaceDashboardBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

// Example: Building a workspace sidebar with groups, sub-menus, and user footer
const ExampleWorkspaceSidebar = () => {
  const [selectedWorkspace, setSelectedWorkspace] = React.useState('1');
  const [openSubMenus, setOpenSubMenus] = React.useState<Record<string, boolean>>({});

  const workspaces = [
    { id: '1', name: 'Acme Corp', logoFallback: 'A' },
    { id: '2', name: 'Tech Startup', logoFallback: 'T' },
  ];

  const currentWorkspace = workspaces.find((w) => w.id === selectedWorkspace) || workspaces[0];

  const toggleSubMenu = (id: string) => {
    setOpenSubMenus((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 px-2">
          <SidebarBrand
            appName={currentWorkspace?.name || "Workspace"}
            logoFallback={currentWorkspace?.logoFallback || "W"}
          />
          <div className="flex-1">
            <Select value={selectedWorkspace} onValueChange={(value) => {
              if (typeof value === 'string') setSelectedWorkspace(value);
            }}>
              <SelectTrigger className="h-8 w-full border-0 bg-transparent shadow-none hover:bg-sidebar-accent focus:ring-0">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {workspaces.map((workspace) => (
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
              <SidebarMenuItem>
                <SidebarMenuButton isActive>
                  <Home className="h-4 w-4" />
                  <span>Dashboard</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <Collapsible open={openSubMenus['analytics']} onOpenChange={(open) => setOpenSubMenus((prev) => ({ ...prev, analytics: open }))}>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => toggleSubMenu('analytics')}>
                    <BarChart3 className="h-4 w-4" />
                    <span>Analytics</span>
                    <ChevronRight className={cn("ml-auto h-4 w-4 transition-transform", openSubMenus['analytics'] && "rotate-90")} />
                  </SidebarMenuButton>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>Overview</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>Reports</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
              <Collapsible open={openSubMenus['projects']} onOpenChange={(open) => setOpenSubMenus((prev) => ({ ...prev, projects: open }))}>
                <SidebarMenuItem>
                  <SidebarMenuButton onClick={() => toggleSubMenu('projects')}>
                    <Folder className="h-4 w-4" />
                    <span>Projects</span>
                    <ChevronRight className={cn("ml-auto h-4 w-4 transition-transform", openSubMenus['projects'] && "rotate-90")} />
                  </SidebarMenuButton>
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>All Projects</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>Active</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </CollapsibleContent>
                </SidebarMenuItem>
              </Collapsible>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Tools</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <Calendar className="h-4 w-4" />
                  <span>Calendar</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <SidebarMenuButton>
                  <FileText className="h-4 w-4" />
                  <span>Documents</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-start gap-3 h-auto p-2 hover:bg-sidebar-accent">
              <Avatar className="h-8 w-8">
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="flex-1 text-left min-w-0">
                <div className="text-sm font-medium truncate">John Doe</div>
                <div className="text-xs text-muted-foreground truncate">john@example.com</div>
              </div>
              <Settings className="h-4 w-4 shrink-0" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem>
              <Building2 className="mr-2 h-4 w-4" />
              <span>Workspace Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Users className="mr-2 h-4 w-4" />
              <span>Organization Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <User className="mr-2 h-4 w-4" />
              <span>Profile</span>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <Palette className="mr-2 h-4 w-4" />
              <span>Theme</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </SidebarFooter>

      {/* SidebarRail provides the clickable border to expand/collapse */}
      <SidebarRail />
    </Sidebar>
  );
};

export const Default: Story = {
  render: () => (
    <WorkspaceDashboardBlock sidebar={<ExampleWorkspaceSidebar />}>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Dashboard Content</h1>
        <p className="text-muted-foreground">
          This is a simple block. Import WorkspaceDashboardBlock and build your own sidebar and content.
          The SidebarRail component (included in the sidebar) provides a clickable border on the right edge
          to expand/collapse the sidebar.
        </p>
      </div>
    </WorkspaceDashboardBlock>
  ),
};

export const WithCustomContent: Story = {
  render: () => (
    <WorkspaceDashboardBlock sidebar={<ExampleWorkspaceSidebar />}>
      <div className="p-6 space-y-6">
        <div>
          <h1 className="text-2xl font-bold mb-2">Custom Dashboard</h1>
          <p className="text-muted-foreground">Build your own dashboard content here.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border rounded-lg">Card 1</div>
          <div className="p-4 border rounded-lg">Card 2</div>
          <div className="p-4 border rounded-lg">Card 3</div>
        </div>
      </div>
    </WorkspaceDashboardBlock>
  ),
};

export const InsetVariant: Story = {
  render: () => (
    <WorkspaceDashboardBlock
      sidebar={<ExampleWorkspaceSidebar />}
      sidebarVariant="inset"
    >
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Inset Sidebar Variant</h1>
        <p className="text-muted-foreground">
          The sidebar has an inset variant with rounded corners and shadow.
        </p>
      </div>
    </WorkspaceDashboardBlock>
  ),
};

export const IconCollapsible: Story = {
  render: () => (
    <WorkspaceDashboardBlock
      sidebar={<ExampleWorkspaceSidebar />}
      sidebarCollapsible="icon"
    >
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Icon Collapsible Mode</h1>
        <p className="text-muted-foreground">
          Click the SidebarRail (border) or use the keyboard shortcut to collapse to icon mode.
        </p>
      </div>
    </WorkspaceDashboardBlock>
  ),
};
