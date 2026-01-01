import type { Meta, StoryObj } from '@storybook/react';
import { DatePicker } from '@/components/ui/date-picker';
import { enUS, es, fr } from 'date-fns/locale';
import React from 'react';

const meta = {
  title: 'Design System/Input/DatePicker',
  component: DatePicker,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A unified date picker component that supports both single date and date range selection. Perfect for project management boards with timeline columns or separate start/end date columns.',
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
    enableRange: {
      control: 'boolean',
      description: 'Enable range selection mode',
    },
    separateInputs: {
      control: 'boolean',
      description: 'Show separate inputs for start and end dates (only when enableRange is true)',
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

export const WithLocale: Story = {
  render: () => {
    const [locale, setLocale] = React.useState(enUS);
    return (
      <div className="w-[350px] space-y-4">
        <div className="flex gap-2">
          <button onClick={() => setLocale(enUS)} className="px-3 py-1 rounded-md text-sm bg-muted">
            English
          </button>
          <button onClick={() => setLocale(es)} className="px-3 py-1 rounded-md text-sm bg-muted">
            Spanish
          </button>
          <button onClick={() => setLocale(fr)} className="px-3 py-1 rounded-md text-sm bg-muted">
            French
          </button>
        </div>
        <DatePicker label="Select Date" locale={locale} />
      </div>
    );
  },
};

// Range Mode Stories
export const RangeMode: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <p className="text-sm text-muted-foreground">
        Range selection mode - single input showing both dates
      </p>
      <DatePicker
        label="Timeline"
        enableRange={true}
        defaultValue={{
          from: new Date(2024, 0, 1),
          to: new Date(2024, 0, 15)
        }}
      />
    </div>
  ),
};

export const RangeWithValidation: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <p className="text-sm text-muted-foreground">
        Range must be between 3 and 14 days
      </p>
      <DatePicker
        label="Project Timeline"
        enableRange={true}
        minimumLength={3}
        maximumLength={14}
      />
    </div>
  ),
};

export const RangeSeparateInputs: Story = {
  render: () => (
    <div className="w-full max-w-2xl space-y-4">
      <p className="text-sm text-muted-foreground">
        Separate inputs mode - perfect for 2-column project boards (Start Date | End Date)
      </p>
      <DatePicker
        label="Project Dates"
        enableRange={true}
        separateInputs={true}
        defaultValue={{
          from: new Date(2024, 0, 1),
          to: new Date(2024, 0, 15)
        }}
      />
    </div>
  ),
};

export const RangeSingleMonth: Story = {
  render: () => (
    <div className="w-[350px]">
      <DatePicker
        label="Date Range"
        enableRange={true}
        numberOfMonths={1}
      />
    </div>
  ),
};

export const DateTimeMode: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <p className="text-sm text-muted-foreground">
        Date and time selection mode
      </p>
      <DatePicker
        label="Event Date & Time"
        enableTime={true}
        defaultValue={new Date(2024, 0, 15, 14, 30)}
      />
    </div>
  ),
};

export const DateTimeCustomFormat: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <DatePicker
        label="Custom Time Format"
        enableTime={true}
        timeFormat="HH:mm:ss"
        dateFormat="EEEE, MMMM d, yyyy"
      />
    </div>
  ),
};

export const DateTimeRange: Story = {
  render: () => (
    <div className="w-[350px] space-y-4">
      <p className="text-sm text-muted-foreground">
        Date range with time selection (coming soon - use separate DatePicker components for now)
      </p>
      <div className="grid grid-cols-2 gap-4">
        <DatePicker
          label="Start"
          enableTime={true}
        />
        <DatePicker
          label="End"
          enableTime={true}
        />
      </div>
    </div>
  ),
};

export const ProjectManagementExample: Story = {
  render: () => {
    const [timelineRange, setTimelineRange] = React.useState<{ from?: Date; to?: Date } | undefined>();
    const [startDate, setStartDate] = React.useState<Date | undefined>();
    const [endDate, setEndDate] = React.useState<Date | undefined>();
    const [eventDateTime, setEventDateTime] = React.useState<Date | undefined>();

    return (
      <div className="w-full max-w-4xl space-y-6">
        <div>
          <h3 className="text-lg font-semibold mb-2">Timeline Column (1 column)</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Single input showing date range - use when you have one "Timeline" column
          </p>
          <DatePicker
            label="Timeline"
            enableRange={true}
            value={timelineRange}
            onChange={(val) => setTimelineRange(val as { from?: Date; to?: Date } | undefined)}
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Start/End Columns (2 columns)</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Separate inputs - use when you have separate "Start Date" and "End Date" columns
          </p>
          <div className="grid grid-cols-2 gap-4">
            <DatePicker
              label="Start Date"
              value={startDate}
              onChange={(val) => setStartDate(val as Date | undefined)}
            />
            <DatePicker
              label="End Date"
              value={endDate}
              onChange={(val) => setEndDate(val as Date | undefined)}
            />
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Alternative: Range with Separate Inputs</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Unified component with separate inputs - maintains range validation
          </p>
          <DatePicker
            label="Project Dates"
            enableRange={true}
            separateInputs={true}
            minimumLength={1}
            maximumLength={30}
          />
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-2">Date & Time Selection</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Single date with time - perfect for event scheduling
          </p>
          <DatePicker
            label="Event Date & Time"
            enableTime={true}
            value={eventDateTime}
            onChange={(val) => setEventDateTime(val as Date | undefined)}
          />
        </div>
      </div>
    );
  },
};

