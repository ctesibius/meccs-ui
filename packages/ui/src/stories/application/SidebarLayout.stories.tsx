import type { Meta, StoryObj } from '@storybook/react';
import { SidebarLayout } from '@/blocks/layout/SidebarLayout';
import {
  SidebarBrand,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInput,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import {
  Home,
  Settings,
  User,
  Search,
  Bell,
  Mail,
  FileText,
  BarChart3,
  Calendar,
  Users,
  ChevronRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const meta = {
  title: 'Application/SidebarLayout',
  component: SidebarLayout,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A responsive layout component with sidebar navigation. Features mobile drawer sidebar (< 768px) and desktop collapsible sidebar (>= 768px). Inspired by fumadocs-dev\'s sidebar behavior with meccs-ui design system.',
      },
    },
    designTokens: {
      colors: ['--background', '--foreground', '--border', '--sidebar', '--sidebar-foreground', '--muted', '--muted-foreground', '--primary', '--accent'],
      spacing: ['--spacing-2', '--spacing-4', '--spacing-6'],
      typography: ['--font-size-sm', '--font-weight-medium'],
    },
    sourceCode: {
      component: 'packages/ui/src/blocks/layout/SidebarLayout.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
  argTypes: {
    sidebarCollapsible: {
      control: 'select',
      options: ['offcanvas', 'icon', 'none'],
      description: 'Sidebar collapsible mode',
    },
    sidebarVariant: {
      control: 'select',
      options: ['sidebar', 'floating', 'inset'],
      description: 'Sidebar variant style',
    },
    sidebarSide: {
      control: 'select',
      options: ['left', 'right'],
      description: 'Sidebar side position',
    },
    collapsible: {
      control: 'boolean',
      description: 'Enable collapsible sidebar on desktop',
    },
    sidebarDefaultOpen: {
      control: 'boolean',
      description: 'Default sidebar open state',
    },
  },
} satisfies Meta<typeof SidebarLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

// Common sidebar content
const sidebarContent = (
  <>
    <SidebarHeader>
      <SidebarBrand
        appName="My App"
        companyName="Company Inc"
        logoFallback="MA"
      />
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Navigation</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton isActive>
                <Home className="h-4 w-4" />
                <span>Home</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <BarChart3 className="h-4 w-4" />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <FileText className="h-4 w-4" />
                <span>Documents</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Calendar className="h-4 w-4" />
                <span>Calendar</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Users className="h-4 w-4" />
                <span>Team</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <SidebarSeparator />
      <SidebarGroup>
        <SidebarGroupLabel>Account</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <User className="h-4 w-4" />
                <span>Profile</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton>
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton>
            <Bell className="h-4 w-4" />
            <span>Notifications</span>
            <Badge variant="secondary" className="ml-auto">3</Badge>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  </>
);

// Common header content
const headerContent = (
  <div className="flex items-center justify-between w-full">
    <div className="flex items-center gap-2">
      <h1 className="text-lg font-semibold">Page Title</h1>
    </div>
    <div className="flex items-center gap-2">
      <Button variant="ghost" size="icon">
        <Search className="h-4 w-4" />
      </Button>
      <Button variant="ghost" size="icon">
        <Mail className="h-4 w-4" />
      </Button>
    </div>
  </div>
);

export const Default: Story = {
  args: {
    sidebarCollapsible: 'offcanvas',
    sidebarVariant: 'sidebar',
    sidebarSide: 'left',
    collapsible: true,
    sidebarDefaultOpen: true,
  },
  render: (args) => (
    <SidebarLayout
      {...args}
      sidebar={sidebarContent}
      header={headerContent}
    >
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Welcome to SidebarLayout</h2>
        <p className="text-muted-foreground mb-4">
          This is a responsive layout component with sidebar navigation. On mobile devices (&lt; 768px),
          the sidebar appears as a drawer. On desktop, it can be collapsed using the trigger button.
        </p>
        <div className="grid gap-4 mt-6">
          <div className="p-4 border border-border rounded-lg">
            <h3 className="font-semibold mb-2">Features</h3>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              <li>Mobile drawer sidebar</li>
              <li>Desktop collapsible sidebar</li>
              <li>Smooth transitions</li>
              <li>Auto-close on navigation (mobile)</li>
            </ul>
          </div>
        </div>
      </div>
    </SidebarLayout>
  ),
};

export const WithSearch: Story = {
  render: () => (
    <SidebarLayout
      sidebar={
        <>
          <SidebarHeader>
            <SidebarBrand
              appName="My App"
              companyName="Company Inc"
              logoFallback="MA"
            />
            <SidebarInput placeholder="Search..." />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive>
                      <Home className="h-4 w-4" />
                      <span>Home</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <BarChart3 className="h-4 w-4" />
                      <span>Dashboard</span>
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
        </>
      }
      header={headerContent}
      sidebarCollapsible="offcanvas"
    >
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Sidebar with Search</h2>
        <p className="text-muted-foreground">
          The sidebar includes a search input in the header for quick navigation.
        </p>
      </div>
    </SidebarLayout>
  ),
};

export const IconMode: Story = {
  render: () => (
    <SidebarLayout
      sidebar={sidebarContent}
      header={headerContent}
      sidebarCollapsible="icon"
    >
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Icon Mode</h2>
        <p className="text-muted-foreground">
          In icon mode, the sidebar collapses to show only icons when collapsed.
          Hover over the collapsed sidebar to see tooltips.
        </p>
      </div>
    </SidebarLayout>
  ),
};

export const FloatingVariant: Story = {
  render: () => (
    <SidebarLayout
      sidebar={sidebarContent}
      header={headerContent}
      sidebarVariant="floating"
      sidebarCollapsible="offcanvas"
    >
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Floating Variant</h2>
        <p className="text-muted-foreground">
          The floating variant adds rounded corners and a shadow to the sidebar,
          making it appear elevated from the background.
        </p>
      </div>
    </SidebarLayout>
  ),
};

export const WithNestedMenu: Story = {
  render: () => (
    <SidebarLayout
      sidebar={
        <>
          <SidebarHeader>
            <SidebarBrand
              appName="My App"
              companyName="Company Inc"
              logoFallback="MA"
            />
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton isActive>
                      <Home className="h-4 w-4" />
                      <span>Home</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <FileText className="h-4 w-4" />
                      <span>Documents</span>
                      <ChevronRight className="ml-auto h-4 w-4" />
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>All Documents</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>Recent</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>Shared</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton>
                      <Settings className="h-4 w-4" />
                      <span>Settings</span>
                      <ChevronRight className="ml-auto h-4 w-4" />
                    </SidebarMenuButton>
                    <SidebarMenuSub>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>General</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>Privacy</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                      <SidebarMenuSubItem>
                        <SidebarMenuSubButton>Notifications</SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    </SidebarMenuSub>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </>
      }
      header={headerContent}
      sidebarCollapsible="offcanvas"
    >
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Nested Menu</h2>
        <p className="text-muted-foreground">
          The sidebar supports nested menu items with collapsible submenus.
        </p>
      </div>
    </SidebarLayout>
  ),
};

export const NoCollapse: Story = {
  render: () => (
    <SidebarLayout
      sidebar={sidebarContent}
      header={headerContent}
      collapsible={false}
    >
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Non-Collapsible</h2>
        <p className="text-muted-foreground">
          The sidebar can be set to non-collapsible mode, always showing the full sidebar.
        </p>
      </div>
    </SidebarLayout>
  ),
};

export const RightSidebar: Story = {
  render: () => (
    <SidebarLayout
      sidebar={sidebarContent}
      header={headerContent}
      sidebarSide="right"
      sidebarCollapsible="offcanvas"
    >
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Right Sidebar</h2>
        <p className="text-muted-foreground">
          The sidebar can be positioned on the right side of the layout.
        </p>
      </div>
    </SidebarLayout>
  ),
};

