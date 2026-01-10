'use client';

import { Calendar } from '@nqlib/nqui';
import { useState } from 'react';

export function CalendarPreviewContent() {
  const [singleDate, setSingleDate] = useState<Date>();
  const [range, setRange] = useState<{ from?: Date; to?: Date }>();

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium mb-2">Single Date</h3>
        <Calendar
          mode="single"
          selected={singleDate}
          onSelect={setSingleDate}
        />
      </div>
      <div>
        <h3 className="text-sm font-medium mb-2">Date Range</h3>
        <Calendar
          mode="range"
          selected={range}
          onSelect={setRange}
        />
      </div>
    </div>
  );
}
