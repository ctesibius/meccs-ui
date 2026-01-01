import * as React from "react";
import { Calendar, START_DATE, END_DATE } from "@ctesibius/meccs-ui/components/ui/calendar";
import { DatePicker } from "@ctesibius/meccs-ui/components/ui/date-picker";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@ctesibius/meccs-ui/components/ui/card";
import { Badge } from "@ctesibius/meccs-ui/components/ui/badge";
import { Button } from "@ctesibius/meccs-ui/components/ui/button";
import { ScrollArea } from "@ctesibius/meccs-ui/components/ui/scroll-area";
import { Separator } from "@ctesibius/meccs-ui/components/ui/separator";
import { Clock, MapPin, Users, Plus } from "lucide-react";
import { format, isSameDay, startOfDay } from "date-fns";
import type { DateRange } from "react-day-picker";
import { cn } from "@ctesibius/meccs-ui/lib/utils";

// Mock event data
interface CalendarEvent {
  id: string;
  title: string;
  date: Date;
  startTime: string;
  endTime: string;
  location?: string;
  attendees?: number;
  type: "meeting" | "deadline" | "event";
}

const mockEvents: CalendarEvent[] = [
  {
    id: "1",
    title: "Team Standup",
    date: new Date(new Date().setDate(new Date().getDate() + 1)),
    startTime: "09:00",
    endTime: "09:30",
    type: "meeting",
    attendees: 5,
  },
  {
    id: "2",
    title: "Project Review",
    date: new Date(new Date().setDate(new Date().getDate() + 2)),
    startTime: "14:00",
    endTime: "15:30",
    location: "Conference Room A",
    type: "meeting",
    attendees: 8,
  },
  {
    id: "3",
    title: "Q1 Planning Deadline",
    date: new Date(new Date().setDate(new Date().getDate() + 5)),
    startTime: "17:00",
    endTime: "17:00",
    type: "deadline",
  },
  {
    id: "4",
    title: "Client Presentation",
    date: new Date(new Date().setDate(new Date().getDate() + 7)),
    startTime: "10:00",
    endTime: "11:00",
    location: "Virtual",
    type: "meeting",
    attendees: 12,
  },
  {
    id: "5",
    title: "Sprint Retrospective",
    date: new Date(new Date().setDate(new Date().getDate() + 10)),
    startTime: "15:00",
    endTime: "16:00",
    type: "meeting",
    attendees: 6,
  },
];

export const CalendarPage = () => {
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>(new Date());
  const [selectedRange, setSelectedRange] = React.useState<DateRange | undefined>(undefined);
  const [viewMode, setViewMode] = React.useState<"single" | "range">("single");
  const [panelCount, setPanelCount] = React.useState<1 | 2>(1);
  const [focus, setFocus] = React.useState<'start' | 'end' | null>(null);
  const [dateTime, setDateTime] = React.useState<Date | undefined>(new Date());
  const [dateTimeRange, setDateTimeRange] = React.useState<DateRange | undefined>(undefined);

  // Get events for selected date(s)
  const getEventsForDate = (date: Date): CalendarEvent[] => {
    return mockEvents.filter((event) => isSameDay(event.date, date));
  };

  // Get events for selected range
  const getEventsForRange = (range: DateRange | undefined): CalendarEvent[] => {
    if (!range?.from) return [];
    if (!range.to) return getEventsForDate(range.from);

    const events: CalendarEvent[] = [];
    const start = startOfDay(range.from);
    const end = startOfDay(range.to);

    mockEvents.forEach((event) => {
      const eventDate = startOfDay(event.date);
      if (eventDate >= start && eventDate <= end) {
        events.push(event);
      }
    });

    return events.sort((a, b) => a.date.getTime() - b.date.getTime());
  };

  const displayedEvents = viewMode === "single" && selectedDate
    ? getEventsForDate(selectedDate)
    : getEventsForRange(selectedRange);

  const handleDateSelect = (date: Date | undefined) => {
    if (viewMode === "single") {
      setSelectedDate(date);
      setSelectedRange(undefined);
    }
  };

  const handleRangeSelect = (range: DateRange | undefined) => {
    if (viewMode === "range") {
      setSelectedRange(range);
      setSelectedDate(undefined);
    }
  };

  const getEventTypeColor = (type: CalendarEvent["type"]) => {
    switch (type) {
      case "meeting":
        return "bg-primary text-primary-foreground";
      case "deadline":
        return "bg-destructive text-destructive-foreground";
      case "event":
        return "bg-accent text-accent-foreground";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">Calendar</h1>
          <p className="text-base text-muted-foreground mt-1">
            Schedule meetings, track deadlines, and manage events
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Event
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar Section */}
        <div className="lg:col-span-2 space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Calendar</CardTitle>
                <div className="flex gap-2">
                  <Button
                    variant={viewMode === "single" ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      setViewMode("single");
                      setSelectedRange(undefined);
                    }}
                  >
                    Single Date
                  </Button>
                  <Button
                    variant={viewMode === "range" ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      setViewMode("range");
                      setSelectedDate(undefined);
                    }}
                  >
                    Date Range
                  </Button>
                  <Button
                    variant={panelCount === 2 ? "default" : "outline"}
                    size="sm"
                    onClick={() => {
                      setPanelCount(panelCount === 1 ? 2 : 1);
                    }}
                  >
                    {panelCount === 1 ? "2 Panels" : "1 Panel"}
                  </Button>
                </div>
              </div>
              <CardDescription>
                {viewMode === "single"
                  ? "Select a date to view events"
                  : "Select a date range to view events"}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {viewMode === "single" ? (
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={handleDateSelect}
                  numberOfMonths={panelCount}
                  className="rounded-md border"
                />
              ) : (
                <Calendar
                  mode="range"
                  selected={selectedRange}
                  onSelect={handleRangeSelect}
                  numberOfMonths={panelCount}
                  focus={focus}
                  onFocusChange={setFocus}
                  minimumLength={3}
                  maximumLength={14}
                  className="rounded-md border"
                />
              )}
            </CardContent>
          </Card>

          {/* Selected Date/Range Info */}
          {(selectedDate || selectedRange) && (
            <Card>
              <CardHeader>
                <CardTitle>
                  {viewMode === "single" && selectedDate
                    ? format(selectedDate, "EEEE, MMMM d, yyyy")
                    : selectedRange?.from && selectedRange?.to
                      ? `${format(selectedRange.from, "MMM d")} - ${format(selectedRange.to, "MMM d, yyyy")}`
                      : selectedRange?.from
                        ? format(selectedRange.from, "EEEE, MMMM d, yyyy")
                        : "Select a date range"}
                </CardTitle>
                <CardDescription>
                  {displayedEvents.length === 0
                    ? "No events scheduled"
                    : `${displayedEvents.length} event${displayedEvents.length !== 1 ? "s" : ""} scheduled`}
                  {viewMode === "range" && focus && (
                    <span className="ml-2 text-xs">
                      (Focus: {focus === START_DATE ? "Start" : "End"})
                    </span>
                  )}
                </CardDescription>
              </CardHeader>
            </Card>
          )}

          {/* New Features Showcase */}
          <Card className="border-border bg-card">
            <CardHeader className="border-b border-border">
              <CardTitle className="text-foreground">New Features</CardTitle>
              <CardDescription className="text-muted-foreground">
                Showcasing range validation, separate inputs, and time selection
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Date Range with Validation (3-14 days)</label>
                <p className="text-xs text-muted-foreground">
                  Try selecting a range shorter than 3 days or longer than 14 days to see validation feedback
                </p>
                <DatePicker
                  label="Booking Range"
                  enableRange={true}
                  value={selectedRange}
                  onChange={(val) => setSelectedRange(val as DateRange | undefined)}
                  minimumLength={3}
                  maximumLength={14}
                  separateInputs={true}
                />
              </div>
              <Separator className="bg-border" />
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Date & Time Picker</label>
                <DatePicker
                  label="Event Date & Time"
                  enableTime={true}
                  value={dateTime}
                  onChange={(val) => setDateTime(val as Date | undefined)}
                />
              </div>
              <Separator className="bg-border" />
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Date & Time Range Picker</label>
                <p className="text-xs text-muted-foreground">
                  Range must be between 1 and 7 days
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <DatePicker
                    label="Start Date & Time"
                    enableTime={true}
                    value={dateTimeRange?.from}
                    onChange={(val) => setDateTimeRange({ from: val as Date | undefined, to: dateTimeRange?.to })}
                  />
                  <DatePicker
                    label="End Date & Time"
                    enableTime={true}
                    value={dateTimeRange?.to}
                    onChange={(val) => setDateTimeRange({ from: dateTimeRange?.from, to: val as Date | undefined })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Events List Section */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Upcoming Events</CardTitle>
              <CardDescription>Your scheduled meetings and deadlines</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[600px]">
                {displayedEvents.length > 0 ? (
                  <div className="space-y-4">
                    {displayedEvents.map((event, index) => (
                      <React.Fragment key={event.id}>
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex-1 space-y-1">
                              <div className="flex items-center gap-2">
                                <Badge
                                  variant="secondary"
                                  className={getEventTypeColor(event.type)}
                                >
                                  {event.type}
                                </Badge>
                                <h4 className="font-semibold text-sm">{event.title}</h4>
                              </div>
                              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                <div className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {event.startTime}
                                  {event.endTime !== event.startTime && ` - ${event.endTime}`}
                                </div>
                                {event.location && (
                                  <div className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    {event.location}
                                  </div>
                                )}
                                {event.attendees && (
                                  <div className="flex items-center gap-1">
                                    <Users className="h-3 w-3" />
                                    {event.attendees} attendees
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                        {index < displayedEvents.length - 1 && <Separator />}
                      </React.Fragment>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full py-8 text-center">
                    <p className="text-sm text-muted-foreground">
                      {selectedDate || selectedRange
                        ? "No events scheduled for the selected date(s)"
                        : "Select a date or date range to view events"}
                    </p>
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>

          {/* All Upcoming Events Summary */}
          <Card>
            <CardHeader>
              <CardTitle>This Week</CardTitle>
              <CardDescription>All upcoming events</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {mockEvents
                  .filter((event) => {
                    const eventDate = startOfDay(event.date);
                    const today = startOfDay(new Date());
                    const weekFromNow = new Date(today);
                    weekFromNow.setDate(weekFromNow.getDate() + 7);
                    return eventDate >= today && eventDate <= weekFromNow;
                  })
                  .slice(0, 5)
                  .map((event) => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-2 h-2 rounded-full ${
                            event.type === "meeting"
                              ? "bg-primary"
                              : event.type === "deadline"
                                ? "bg-destructive"
                                : "bg-accent"
                          }`}
                        />
                        <span className="text-sm font-medium">{event.title}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {format(event.date, "MMM d")}
                      </span>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
