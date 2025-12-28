import type { Meta, StoryObj } from '@storybook/react';
import { MetricCard } from '@/blocks/dashboard/MetricCard';
import { TrendingUp, Users, DollarSign } from 'lucide-react';

const meta = {
  title: 'Application/MetricCard',
  component: MetricCard,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A card component for displaying key metrics and KPIs in dashboards.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof MetricCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <MetricCard
      label="Total Revenue"
      value="$45,231"
      change="+20.1%"
      trend="up"
    />
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div className="grid grid-cols-2 gap-4 w-full max-w-2xl">
      <MetricCard
        label="Total Users"
        value="12,345"
        change="+12.5%"
        trend="up"
        icon={Users}
      />
      <MetricCard
        label="Revenue"
        value="$45,231"
        change="-2.4%"
        trend="down"
        icon={DollarSign}
      />
    </div>
  ),
};

export const MultipleCards: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-4xl">
      <MetricCard
        label="Active Users"
        value="1,234"
        change="+15.3%"
        trend="up"
        icon={Users}
      />
      <MetricCard
        label="Revenue"
        value="$45,231"
        change="+20.1%"
        trend="up"
        icon={DollarSign}
      />
      <MetricCard
        label="Growth"
        value="12.5%"
        change="-2.4%"
        trend="down"
        icon={TrendingUp}
      />
    </div>
  ),
};

