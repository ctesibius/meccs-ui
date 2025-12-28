import type { Meta, StoryObj } from '@storybook/react';
import { Calendar } from '@/components/ui/calendar';
import React from 'react';

const meta = {
  title: 'Design System/Display/Calendar',
  component: Calendar,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A calendar component for date selection.',
      },
    },
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Calendar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    return <Calendar mode="single" selected={date} onSelect={setDate} className="rounded-md border" />;
  },
};

export const Multiple: Story = {
  render: () => {
    const [dates, setDates] = React.useState<Date[] | undefined>([]);
    return <Calendar mode="multiple" selected={dates} onSelect={setDates} className="rounded-md border" />;
  },
};

export const Range: Story = {
  render: () => {
    const [range, setRange] = React.useState<{ from: Date; to: Date } | undefined>();
    return <Calendar mode="range" selected={range} onSelect={setRange} className="rounded-md border" />;
  },
};

export const WithDisabledDates: Story = {
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    const disabledDates = [
      new Date(new Date().setDate(new Date().getDate() + 1)),
      new Date(new Date().setDate(new Date().getDate() + 2)),
    ];
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        disabled={disabledDates}
        className="rounded-md border"
      />
    );
  },
};

export const WithMinMax: Story = {
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    const minDate = new Date();
    minDate.setMonth(minDate.getMonth() - 1);
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 1);
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        fromDate={minDate}
        toDate={maxDate}
        className="rounded-md border"
      />
    );
  },
};

