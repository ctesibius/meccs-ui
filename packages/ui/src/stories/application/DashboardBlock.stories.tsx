import type { Meta, StoryObj } from '@storybook/react';
import { DashboardBlock } from '@/blocks/dashboard/DashboardBlock';
import {
  Sidebar,
  SidebarBrand,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Home, Settings, User, BarChart3 } from 'lucide-react';
import { mockMetrics, mockQuickStats, mockActivities, mockRecentItems } from '@/stories/mockdata';

const meta = {
  title: 'Application/DashboardBlock',
  component: DashboardBlock,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A complete dashboard block with layout, sidebar, and pre-configured dashboard widgets. Ready to use and customize.',
      },
    },
    designTokens: {
      colors: ['--background', '--card', '--border', '--muted', '--muted-foreground', '--foreground', '--primary', '--success', '--info', '--warning'],
      spacing: ['--spacing-2', '--spacing-4', '--spacing-6'],
    },
    sourceCode: {
      component: 'packages/ui/src/blocks/dashboard/DashboardBlock.tsx',
      styles: 'packages/ui/src/styles/index.css',
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DashboardBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

const defaultSidebar = (
  <Sidebar>
    <SidebarHeader>
      <SidebarBrand
        appName="Dashboard"
        companyName="My Company"
        logoFallback="D"
      />
    </SidebarHeader>
    <SidebarContent>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton isActive>
            <Home className="h-4 w-4" />
            <span>Dashboard</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton>
            <BarChart3 className="h-4 w-4" />
            <span>Analytics</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton>
            <User className="h-4 w-4" />
            <span>Users</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
        <SidebarMenuItem>
          <SidebarMenuButton>
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarContent>
  </Sidebar>
);

export const Default: Story = {
  render: () => (
    <DashboardBlock
      sidebar={defaultSidebar}
      metrics={mockMetrics}
      quickStats={mockQuickStats}
      activities={mockActivities}
    />
  ),
};

export const WithRecentItems: Story = {
  render: () => (
    <DashboardBlock
      sidebar={defaultSidebar}
      metrics={mockMetrics}
      quickStats={mockQuickStats}
      activities={mockActivities}
      recentItems={mockRecentItems}
      showRecentItems={true}
    />
  ),
};

export const InsetSidebar: Story = {
  render: () => (
    <DashboardBlock
      sidebar={defaultSidebar}
      sidebarVariant="inset"
      metrics={mockMetrics}
      quickStats={mockQuickStats}
      activities={mockActivities}
    />
  ),
};

export const FloatingSidebar: Story = {
  render: () => (
    <DashboardBlock
      sidebar={defaultSidebar}
      sidebarVariant="floating"
      metrics={mockMetrics}
      quickStats={mockQuickStats}
      activities={mockActivities}
    />
  ),
};

export const IconCollapsible: Story = {
  render: () => (
    <DashboardBlock
      sidebar={defaultSidebar}
      sidebarCollapsible="icon"
      metrics={mockMetrics}
      quickStats={mockQuickStats}
      activities={mockActivities}
    />
  ),
};

export const RightSidebar: Story = {
  render: () => (
    <DashboardBlock
      sidebar={defaultSidebar}
      sidebarSide="right"
      metrics={mockMetrics}
      quickStats={mockQuickStats}
      activities={mockActivities}
    />
  ),
};

export const MetricsOnly: Story = {
  render: () => (
    <DashboardBlock
      sidebar={defaultSidebar}
      metrics={mockMetrics}
      showQuickStats={false}
      showActivities={false}
    />
  ),
};

export const CustomContent: Story = {
  render: () => (
    <DashboardBlock
      sidebar={defaultSidebar}
      showMetrics={false}
      showQuickStats={false}
      showActivities={false}
    >
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Custom Dashboard Content</h1>
        <p className="text-muted-foreground">
          You can provide custom children to override the default dashboard layout.
        </p>
      </div>
    </DashboardBlock>
  ),
};

export const WithoutSidebar: Story = {
  render: () => (
    <DashboardBlock
      metrics={mockMetrics}
      quickStats={mockQuickStats}
      activities={mockActivities}
    />
  ),
};

