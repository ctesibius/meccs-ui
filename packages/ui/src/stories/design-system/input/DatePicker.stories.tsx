import type { Meta, StoryObj } from '@storybook/react';
import { DatePicker } from '@/components/ui/date-picker';

const meta = {
  title: 'Design System/Input/DatePicker',
  component: DatePicker,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A date picker component with calendar popover, size variants, and date range restrictions.',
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
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="w-[350px]">
      <DatePicker label="Select Date" />
    </div>
  ),
};

export const WithDefaultValue: Story = {
  render: () => (
    <div className="w-[350px]">
      <DatePicker label="Birth Date" defaultValue={new Date(2024, 0, 15)} />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <DatePicker label="Small" size="sm" />
      <DatePicker label="Default" size="default" />
      <DatePicker label="Large" size="lg" />
    </div>
  ),
};

export const Required: Story = {
  render: () => (
    <div className="w-[350px]">
      <DatePicker label="Start Date" required />
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="w-[350px]">
      <DatePicker label="Disabled Date" disabled />
    </div>
  ),
};

export const WithMinMax: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <DatePicker
        label="Date Range"
        minDate={new Date(2024, 0, 1)}
        maxDate={new Date(2024, 11, 31)}
      />
    </div>
  ),
};

export const CustomFormat: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <DatePicker label="Default Format" dateFormat="MMM d, yyyy" />
      <DatePicker label="Custom Format" dateFormat="dd/MM/yyyy" />
      <DatePicker label="Long Format" dateFormat="EEEE, MMMM d, yyyy" />
    </div>
  ),
};

export const ErrorState: Story = {
  render: () => (
    <div className="w-[350px]">
      <DatePicker label="Date" error />
    </div>
  ),
};

