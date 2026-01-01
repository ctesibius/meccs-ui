/**
 * Centralized Mock Data for Storybook Stories
 *
 * This file contains all mock data used across Storybook stories.
 * Import from this file to ensure consistency across all stories.
 */

import * as React from 'react';
import { DollarSign, Users, TrendingUp, Activity, BarChart3, ArrowUpDown } from 'lucide-react';
import { ColumnDef } from '@tanstack/react-table';
import { AdvancedColumnDef } from '@/components/ui/data-table-advanced';
import { Button } from '@/components/ui/button';
import { BarChartConfig, LineChartConfig, AreaChartConfig, DonutChartConfig } from '@/components/ui/chart';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// ============================================================================
// Task/Project Management Data
// ============================================================================

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: string;
  assignee?: {
    name: string;
    avatar?: string;
    initials?: string;
  };
  dueDate?: string;
  priority?: 'low' | 'normal' | 'high' | 'urgent';
  links?: number;
  tags?: string[];
}

export const mockTasks: Task[] = [
  {
    id: '1',
    title: 'Weekly Sync: UI Update',
    description: 'UI Design',
    status: 'in-research',
    assignee: { name: 'Andrew Smith', initials: 'AS' },
    dueDate: '2025-03-10',
    priority: 'high',
    links: 2,
    tags: ['design', 'ui'],
  },
  {
    id: '2',
    title: 'Brainstorm: New Landing Page',
    description: 'UI Design',
    status: 'in-research',
    assignee: { name: 'James Vowles', initials: 'JV' },
    dueDate: '2025-02-26',
    priority: 'normal',
    links: 1,
  },
  {
    id: '3',
    title: 'Align Spacing for Product Card',
    description: 'UI Design',
    status: 'in-design',
    assignee: { name: 'Lewis Hamilton', initials: 'LH' },
    dueDate: '2025-03-01',
    priority: 'urgent',
    links: 1,
  },
  {
    id: '4',
    title: 'Create Empty Illustration',
    description: 'UI Design',
    status: 'in-design',
    assignee: { name: 'Carlos Sainz', initials: 'CS' },
    dueDate: '2025-03-01',
    priority: 'high',
    links: 0,
  },
  {
    id: '5',
    title: 'Finalized Design System V2',
    description: 'UI Design',
    status: 'in-design',
    assignee: { name: 'Andrew Smith', initials: 'AS' },
    dueDate: '2025-03-03',
    priority: 'normal',
    links: 2,
  },
  {
    id: '6',
    title: 'Dashboard Feedback Part 2',
    description: 'UI Design',
    status: 'in-design',
    assignee: { name: 'Lando Norris', initials: 'LN' },
    dueDate: '2025-02-23',
    priority: 'low',
    links: 3,
  },
  {
    id: '7',
    title: 'Request for New Dashboard Widget',
    description: 'UI Design',
    status: 'in-development',
    assignee: { name: 'James Vowles', initials: 'JV' },
    dueDate: '2025-02-21',
    priority: 'low',
    links: 0,
  },
  {
    id: '8',
    title: 'Complete Dashboard Features Screen',
    description: 'UI Design',
    status: 'in-development',
    assignee: { name: 'Lewis Hamilton', initials: 'LH' },
    dueDate: '2025-02-28',
    priority: 'low',
    links: 1,
  },
  {
    id: '9',
    title: 'Implementing New Styles',
    description: 'UI Design',
    status: 'in-development',
    assignee: { name: 'Carlos Sainz', initials: 'CS' },
    dueDate: '2025-02-28',
    priority: 'urgent',
    links: 0,
  },
];

// ============================================================================
// Table Data
// ============================================================================

export interface Payment {
  id: string;
  amount: number;
  status: 'pending' | 'processing' | 'success' | 'failed';
  email: string;
}

export const mockPayments: Payment[] = [
  { id: '1', amount: 100, status: 'pending', email: 'user1@example.com' },
  { id: '2', amount: 200, status: 'processing', email: 'user2@example.com' },
  { id: '3', amount: 300, status: 'success', email: 'user3@example.com' },
  { id: '4', amount: 400, status: 'failed', email: 'user4@example.com' },
];

export const mockTableColumns: ColumnDef<Payment>[] = [
  {
    accessorKey: 'email',
    header: ({ column }) => (
      <Button variant="ghost" onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}>
        Email
        <ArrowUpDown className="ml-2 h-4 w-4" />
      </Button>
    ),
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
  },
  {
    accessorKey: 'status',
    header: 'Status',
  },
];

export const mockTableColumnsAdvanced: AdvancedColumnDef<Payment>[] = [
  {
    accessorKey: 'email',
    header: 'Email',
  },
  {
    accessorKey: 'amount',
    header: 'Amount',
    format: 'currency',
  },
  {
    accessorKey: 'status',
    header: 'Status',
  },
];

// ============================================================================
// Chart Data
// ============================================================================

export interface ChartDataPoint {
  month: string;
  desktop: number;
  mobile: number;
}

export const mockBarChartData: ChartDataPoint[] = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
  { month: 'March', desktop: 237, mobile: 120 },
  { month: 'April', desktop: 273, mobile: 190 },
];

export const mockLineChartData: ChartDataPoint[] = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
  { month: 'March', desktop: 237, mobile: 120 },
  { month: 'April', desktop: 273, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'June', desktop: 214, mobile: 140 },
];

export const mockAreaChartData: ChartDataPoint[] = [
  { month: 'January', desktop: 186, mobile: 80 },
  { month: 'February', desktop: 305, mobile: 200 },
  { month: 'March', desktop: 237, mobile: 120 },
  { month: 'April', desktop: 273, mobile: 190 },
  { month: 'May', desktop: 209, mobile: 130 },
  { month: 'June', desktop: 214, mobile: 140 },
];

export interface DonutChartDataPoint {
  name: string;
  value: number;
  fill: string;
}

export const mockDonutChartData: DonutChartDataPoint[] = [
  { name: 'Desktop', value: 186, fill: 'hsl(var(--chart-1))' },
  { name: 'Mobile', value: 80, fill: 'hsl(var(--chart-2))' },
  { name: 'Tablet', value: 50, fill: 'hsl(var(--chart-3))' },
];

export interface BarListDataPoint {
  name: string;
  value: number;
}

export const mockBarListData: BarListDataPoint[] = [
  { name: 'React', value: 456 },
  { name: 'Vue', value: 234 },
  { name: 'Angular', value: 189 },
  { name: 'Svelte', value: 123 },
  { name: 'Next.js', value: 98 },
];

export const mockBarListDataWithPercentage: BarListDataPoint[] = [
  { name: 'Desktop', value: 456 },
  { name: 'Mobile', value: 234 },
  { name: 'Tablet', value: 89 },
];

export const mockBarListDataSorted: BarListDataPoint[] = [
  { name: 'Item C', value: 100 },
  { name: 'Item A', value: 300 },
  { name: 'Item B', value: 200 },
];

export const mockBarListDataWithFormatter: BarListDataPoint[] = [
  { name: 'Views', value: 1234 },
  { name: 'Clicks', value: 567 },
  { name: 'Conversions', value: 89 },
];

// Chart Configurations
export const mockBarChartConfig: BarChartConfig = {
  desktop: {
    label: 'Desktop',
    color: 'hsl(var(--chart-1))',
  },
  mobile: {
    label: 'Mobile',
    color: 'hsl(var(--chart-2))',
  },
};

export const mockLineChartConfig: LineChartConfig = {
  desktop: {
    label: 'Desktop',
    color: 'hsl(var(--chart-1))',
  },
  mobile: {
    label: 'Mobile',
    color: 'hsl(var(--chart-2))',
  },
};

export const mockAreaChartConfig: AreaChartConfig = {
  desktop: {
    label: 'Desktop',
    color: 'hsl(var(--chart-1))',
  },
  mobile: {
    label: 'Mobile',
    color: 'hsl(var(--chart-2))',
  },
};

export const mockDonutChartConfig: DonutChartConfig = {
  value: {
    label: 'Value',
  },
};

// ============================================================================
// Dashboard Data
// ============================================================================

export interface Metric {
  id: string;
  value: string;
  label: string;
  icon: typeof DollarSign;
  trend: 'up' | 'down';
  change: string;
  variant: 'success' | 'primary' | 'info' | 'warning' | 'destructive';
}

export const mockMetrics: Metric[] = [
  {
    id: '1',
    value: '12,345',
    label: 'Total Revenue',
    icon: DollarSign,
    trend: 'up',
    change: '+12.5%',
    variant: 'success',
  },
  {
    id: '2',
    value: '1,234',
    label: 'Active Users',
    icon: Users,
    trend: 'up',
    change: '+8.2%',
    variant: 'primary',
  },
  {
    id: '3',
    value: '89.2%',
    label: 'Conversion Rate',
    icon: TrendingUp,
    trend: 'up',
    change: '+2.1%',
    variant: 'info',
  },
  {
    id: '4',
    value: '45',
    label: 'Pending Orders',
    icon: Activity,
    trend: 'down',
    change: '-5.3%',
    variant: 'warning',
  },
];

export interface QuickStat {
  id: string;
  label: string;
  value: string;
  icon: typeof DollarSign;
}

export const mockQuickStats: QuickStat[] = [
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

export interface Activity {
  id: string;
  user: {
    name: string;
    initials: string;
  };
  action: string;
  target: string;
  timestamp: Date;
  type: 'create' | 'update' | 'comment' | 'assign';
}

export const mockActivities: Activity[] = [
  {
    id: '1',
    user: {
      name: 'John Doe',
      initials: 'JD',
    },
    action: 'created',
    target: 'New Project',
    timestamp: new Date(Date.now() - 5 * 60000),
    type: 'create',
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
    type: 'update',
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
    type: 'comment',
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
    type: 'assign',
  },
];

export interface RecentItem {
  id: string;
  title: string;
  description: string;
  timestamp: Date;
}

export const mockRecentItems: RecentItem[] = [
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

// ============================================================================
// Navigation Data
// ============================================================================

export interface TableOfContentsItem {
  id: string;
  label: string;
  level: number;
}

export const mockTableOfContentsItems: TableOfContentsItem[] = [
  { id: 'intro', label: 'Introduction', level: 1 },
  { id: 'getting-started', label: 'Getting Started', level: 1 },
  { id: 'installation', label: 'Installation', level: 2 },
  { id: 'configuration', label: 'Configuration', level: 2 },
  { id: 'usage', label: 'Usage', level: 1 },
  { id: 'examples', label: 'Examples', level: 2 },
];

export const mockTableOfContentsNestedItems: TableOfContentsItem[] = [
  { id: 'overview', label: 'Overview', level: 1 },
  { id: 'features', label: 'Features', level: 1 },
  { id: 'feature-1', label: 'Feature 1', level: 2 },
  { id: 'feature-2', label: 'Feature 2', level: 2 },
  { id: 'feature-2-1', label: 'Feature 2.1', level: 3 },
  { id: 'feature-2-2', label: 'Feature 2.2', level: 3 },
  { id: 'feature-3', label: 'Feature 3', level: 2 },
  { id: 'api', label: 'API', level: 1 },
  { id: 'api-auth', label: 'Authentication', level: 2 },
  { id: 'api-endpoints', label: 'Endpoints', level: 2 },
  { id: 'api-endpoints-get', label: 'GET Requests', level: 3 },
  { id: 'api-endpoints-post', label: 'POST Requests', level: 3 },
  { id: 'examples', label: 'Examples', level: 1 },
];

// ============================================================================
// Content Data
// ============================================================================

export interface TabItem {
  label: string;
  value: string;
  content: React.ReactNode;
}

export const mockTabs: TabItem[] = [
  {
    label: 'Account',
    value: 'account',
    content: (
      <Card>
        <CardHeader>
          <CardTitle>Account Settings</CardTitle>
          <CardDescription>Manage your account preferences and settings.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Make changes to your account here. Click save when you're done.
          </p>
        </CardContent>
      </Card>
    ),
  },
  {
    label: 'Password',
    value: 'password',
    content: (
      <Card>
        <CardHeader>
          <CardTitle>Password</CardTitle>
          <CardDescription>Change your password here.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Update your password to keep your account secure.
          </p>
        </CardContent>
      </Card>
    ),
  },
  {
    label: 'Notifications',
    value: 'notifications',
    content: (
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Configure your notification preferences.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            Choose how you want to be notified about updates and activities.
          </p>
        </CardContent>
      </Card>
    ),
  },
];

