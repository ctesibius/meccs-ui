import type { Meta, StoryObj } from '@storybook/react';
import { Calendar, START_DATE, END_DATE } from '@/components/ui/calendar';
import type { DateRange } from 'react-day-picker';
import { enUS, es, fr, de } from 'date-fns/locale';
import { cn } from '@/lib/utils';
import { SonnerToaster } from '@/components/ui/sonner';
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
    const [range, setRange] = React.useState<DateRange | undefined>();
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

export const TwoPanels: Story = {
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        numberOfMonths={2}
        className="rounded-md border"
      />
    );
  },
};

export const TwoPanelsRange: Story = {
  render: () => {
    const [range, setRange] = React.useState<DateRange | undefined>();
    return (
      <Calendar
        mode="range"
        selected={range}
        onSelect={setRange}
        numberOfMonths={2}
        className="rounded-md border"
      />
    );
  },
};

export const RangeWithValidation: Story = {
  render: () => {
    const [range, setRange] = React.useState<DateRange | undefined>();
    return (
      <>
        <SonnerToaster />
        <div className="space-y-4">
          <div className="p-4 bg-muted rounded-md border border-border">
            <p className="text-sm font-medium text-foreground mb-1">
              Range Validation Example
            </p>
            <p className="text-sm text-muted-foreground">
              Range must be between 3 and 7 days. Invalid dates are disabled.
              Try selecting an invalid range to see a toast notification.
            </p>
          </div>
          <Calendar
            mode="range"
            selected={range}
            onSelect={setRange}
            minimumLength={3}
            maximumLength={7}
            className="rounded-md border border-border"
          />
        </div>
      </>
    );
  },
};

export const RangeWithHoverPreview: Story = {
  render: () => {
    const [range, setRange] = React.useState<DateRange | undefined>();
    return (
      <div className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Hover over dates to see preview range
        </p>
        <Calendar
          mode="range"
          selected={range}
          onSelect={setRange}
          numberOfMonths={2}
          className="rounded-md border"
        />
      </div>
    );
  },
};

export const RangeWithFocusManagement: Story = {
  render: () => {
    const [range, setRange] = React.useState<DateRange | undefined>();
    const [focus, setFocus] = React.useState<'start' | 'end' | null>(START_DATE);
    return (
      <div className="space-y-4">
        <div className="flex gap-2">
          <button
            onClick={() => setFocus(START_DATE)}
            className={cn(
              "px-3 py-1 rounded-md text-sm",
              focus === START_DATE ? "bg-primary text-primary-foreground" : "bg-muted"
            )}
          >
            Focus Start
          </button>
          <button
            onClick={() => setFocus(END_DATE)}
            className={cn(
              "px-3 py-1 rounded-md text-sm",
              focus === END_DATE ? "bg-primary text-primary-foreground" : "bg-muted"
            )}
          >
            Focus End
          </button>
          <button
            onClick={() => setFocus(null)}
            className={cn(
              "px-3 py-1 rounded-md text-sm",
              focus === null ? "bg-primary text-primary-foreground" : "bg-muted"
            )}
          >
            No Focus
          </button>
        </div>
        <p className="text-sm text-muted-foreground">
          Current focus: {focus || 'none'}
        </p>
        <Calendar
          mode="range"
          selected={range}
          onSelect={setRange}
          focus={focus}
          onFocusChange={setFocus}
          className="rounded-md border"
        />
      </div>
    );
  },
};

export const WithLocale: Story = {
  render: () => {
    const [date, setDate] = React.useState<Date | undefined>(new Date());
    const [locale, setLocale] = React.useState(enUS);

    return (
      <div className="space-y-4">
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
          <button onClick={() => setLocale(de)} className="px-3 py-1 rounded-md text-sm bg-muted">
            German
          </button>
        </div>
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          locale={locale}
          className="rounded-md border"
        />
      </div>
    );
  },
};

