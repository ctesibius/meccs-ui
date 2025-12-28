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
import { Home, Settings, User, BarChart3, TrendingUp, Users, DollarSign, Activity } from 'lucide-react';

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
  },
  tags: ['autodocs'],
} satisfies Meta<typeof DashboardBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

// Mock data
const mockMetrics = [
  {
    id: '1',
    value: '12,345',
    label: 'Total Revenue',
    icon: DollarSign,
    trend: 'up' as const,
    change: '+12.5%',
    variant: 'success' as const,
  },
  {
    id: '2',
    value: '1,234',
    label: 'Active Users',
    icon: Users,
    trend: 'up' as const,
    change: '+8.2%',
    variant: 'primary' as const,
  },
  {
    id: '3',
    value: '89.2%',
    label: 'Conversion Rate',
    icon: TrendingUp,
    trend: 'up' as const,
    change: '+2.1%',
    variant: 'info' as const,
  },
  {
    id: '4',
    value: '45',
    label: 'Pending Orders',
    icon: Activity,
    trend: 'down' as const,
    change: '-5.3%',
    variant: 'warning' as const,
  },
];

const mockQuickStats = [
  {
    id: '1',
    label: 'Total Sales',
    value: '$125,430',
    icon: DollarSign,
  },
  {
    id: '2',
    label: 'New Customers',
    value: '1,234',
    icon: Users,
  },
  {
    id: '3',
    label: 'Orders',
    value: '5,678',
    icon: BarChart3,
  },
];

const mockActivities = [
  {
    id: '1',
    user: {
      name: 'John Doe',
      initials: 'JD',
    },
    action: 'created',
    target: 'New Project',
    timestamp: new Date(Date.now() - 5 * 60000),
    type: 'create' as const,
  },
  {
    id: '2',
    user: {
      name: 'Jane Smith',
      initials: 'JS',
    },
    action: 'updated',
    target: 'Dashboard Settings',
    timestamp: new Date(Date.now() - 15 * 60000),
    type: 'update' as const,
  },
  {
    id: '3',
    user: {
      name: 'Bob Wilson',
      initials: 'BW',
    },
    action: 'commented on',
    target: 'Task #123',
    timestamp: new Date(Date.now() - 30 * 60000),
    type: 'comment' as const,
  },
  {
    id: '4',
    user: {
      name: 'Alice Brown',
      initials: 'AB',
    },
    action: 'assigned',
    target: 'Task #124',
    timestamp: new Date(Date.now() - 60 * 60000),
    type: 'assign' as const,
  },
];

const mockRecentItems = [
  {
    id: '1',
    title: 'Project Alpha',
    description: 'Updated 2 hours ago',
    timestamp: new Date(Date.now() - 2 * 3600000),
  },
  {
    id: '2',
    title: 'Project Beta',
    description: 'Created yesterday',
    timestamp: new Date(Date.now() - 24 * 3600000),
  },
  {
    id: '3',
    title: 'Project Gamma',
    description: 'Last updated 3 days ago',
    timestamp: new Date(Date.now() - 3 * 24 * 3600000),
  },
];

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

