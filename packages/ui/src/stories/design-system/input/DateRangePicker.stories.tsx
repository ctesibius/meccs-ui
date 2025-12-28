import type { Meta, StoryObj } from '@storybook/react';
import { DateRangePicker } from '@/components/ui/date-range-picker';

const meta = {
  title: 'Design System/Input/DateRangePicker',
  component: DateRangePicker,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A date range picker component for selecting start and end dates with calendar popover.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'default', 'lg'],
    },
    disabled: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    },
  },
} satisfies Meta<typeof DateRangePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[350px]">
      <DateRangePicker label="Select Date Range" />
    </div>
  ),
};

export const WithDefaultValue: Story = {
  render: () => (
    <div className="w-[350px]">
      <DateRangePicker
        label="Date Range"
        defaultValue={{
          from: new Date(2024, 0, 1),
          to: new Date(2024, 0, 15)
        }}
      />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <DateRangePicker label="Small" size="sm" />
      <DateRangePicker label="Default" size="default" />
      <DateRangePicker label="Large" size="lg" />
    </div>
  ),
};

export const Required: Story = {
  render: () => (
    <div className="w-[350px]">
      <DateRangePicker label="Date Range" required />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="w-[350px]">
      <DateRangePicker label="Date Range" disabled />
    </div>
  ),
};

export const WithMinMax: Story = {
  render: () => (
    <div className="w-[350px]">
      <DateRangePicker
        label="Date Range"
        minDate={new Date(2024, 0, 1)}
        maxDate={new Date(2024, 11, 31)}
      />
    </div>
  ),
};

export const SingleMonth: Story = {
  render: () => (
    <div className="w-[350px]">
      <DateRangePicker
        label="Date Range"
        numberOfMonths={1}
      />
    </div>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <div className="w-[350px]">
      <DateRangePicker label="Date Range" error />
    </div>
  ),
};

