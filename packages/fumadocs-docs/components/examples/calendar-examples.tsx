'use client';

import { Calendar } from '@nqlib/nqui';
import { useState } from 'react';

type DateRange = { from?: Date; to?: Date };

export function CalendarSingle() {
  const [date, setDate] = useState<Date>();

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
    />
  );
}

export function CalendarRange() {
  const [range, setRange] = useState<DateRange>();

  return (
    <Calendar
      mode="range"
      selected={range}
      onSelect={setRange}
    />
  );
}

export function CalendarMultiple() {
  const [dates, setDates] = useState<Date[]>([]);

  return (
    <Calendar
      mode="multiple"
      selected={dates}
      onSelect={setDates}
    />
  );
}

export function CalendarWithValidation() {
  const [range, setRange] = useState<DateRange>();

  return (
    <Calendar
      mode="range"
      selected={range}
      onSelect={setRange}
      minimumLength={3}
      maximumLength={14}
    />
  );
}

export function CalendarMultiPanel() {
  const [range, setRange] = useState<DateRange>();

  return (
    <Calendar
      mode="range"
      numberOfMonths={2}
      selected={range}
      onSelect={setRange}
    />
  );
}

export function CalendarWithDisabled() {
  const [date, setDate] = useState<Date>();

  return (
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      disabled={(date) => {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return date < today;
      }}
    />
  );
}
