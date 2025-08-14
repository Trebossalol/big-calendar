import React, { useMemo } from "react";
import { format, isSameDay, parseISO } from "date-fns";
import { useCalendar } from "../CalendarContext";
import { getVisibleHours, groupEvents, getEventBlockStyle, isWorkingHour } from "../../utils/calendar-helpers";
import { cn } from "../../lib/utils";
import type { CalendarEvent } from "../../types";

interface DayViewProps {
  onEventClick?: (event: CalendarEvent) => void;
  eventClassName?: string;
}

export function DayView({ onEventClick, eventClassName }: DayViewProps) {
  const { selectedDate, events, visibleHours, workingHours, selectedUserId } = useCalendar();
  
  // Filter events based on selected user
  const filteredEvents = useMemo(() => {
    if (selectedUserId === "all") return events;
    return events.filter(event => event.user?.id === selectedUserId);
  }, [events, selectedUserId]);

  // Get events for the selected day
  const dayEvents = useMemo(() => {
    return filteredEvents.filter(event => {
      const eventStart = typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate;
      const eventEnd = typeof event.endDate === 'string' ? parseISO(event.endDate) : event.endDate;
      return isSameDay(eventStart, selectedDate) || isSameDay(eventEnd, selectedDate) ||
        (eventStart <= selectedDate && eventEnd >= selectedDate);
    });
  }, [filteredEvents, selectedDate]);

  const { hours, earliestEventHour, latestEventHour } = getVisibleHours(visibleHours, dayEvents);
  const groups = groupEvents(dayEvents);

  const getEventColor = (color?: string) => {
    const colors: Record<string, string> = {
      blue: "bg-blue-500 border-blue-600",
      green: "bg-green-500 border-green-600",
      red: "bg-red-500 border-red-600",
      yellow: "bg-yellow-500 border-yellow-600",
      purple: "bg-purple-500 border-purple-600",
      orange: "bg-orange-500 border-orange-600",
      gray: "bg-gray-500 border-gray-600",
    };
    return colors[color || "blue"] || "bg-blue-500 border-blue-600";
  };

  // Mobile view - simplified list layout
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  if (isMobile) {
    return (
      <div className="p-4 calendar-mobile-view">
        <div className="mb-4">
          <h3 className="text-lg font-semibold">{format(selectedDate, 'EEEE, MMMM d, yyyy')}</h3>
        </div>
        
        <div className="space-y-3">
          {dayEvents.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">No events scheduled</div>
          ) : (
            dayEvents.map(event => {
              const startTime = typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate;
              const endTime = typeof event.endDate === 'string' ? parseISO(event.endDate) : event.endDate;
              
              return (
                <div
                  key={event.id}
                  className={cn(
                    "p-3 rounded-lg border-l-4 cursor-pointer calendar-event-card",
                    getEventColor(event.color),
                    "text-white",
                    eventClassName
                  )}
                  onClick={() => onEventClick?.(event)}
                >
                  <div className="font-semibold">{event.title}</div>
                  <div className="text-sm opacity-90 mt-1">
                    {format(startTime, 'h:mm a')} - {format(endTime, 'h:mm a')}
                  </div>
                  {event.description && (
                    <div className="text-sm mt-2 opacity-80">{event.description}</div>
                  )}
                  {event.user && (
                    <div className="text-xs mt-2 opacity-70">
                      {event.user.name}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    );
  }

  // Desktop view - time grid
  return (
    <div className="flex h-[600px]">
      {/* Time column */}
      <div className="w-20 flex-shrink-0 border-r">
        {hours.map(hour => (
          <div key={hour} className="h-16 border-b text-xs text-muted-foreground px-2 py-1">
            {format(new Date().setHours(hour, 0, 0, 0), 'h a')}
          </div>
        ))}
      </div>

      {/* Events column */}
      <div className="flex-1 relative overflow-y-auto calendar-scrollbar">
        {/* Hour blocks */}
        {hours.map(hour => (
          <div
            key={hour}
            className={cn(
              "h-16 border-b",
              isWorkingHour(selectedDate, hour, workingHours) ? "bg-background" : "bg-muted/30"
            )}
          />
        ))}

        {/* Events */}
        {groups.map((group, groupIndex) =>
          group.map(event => {
            const style = getEventBlockStyle(
              event,
              selectedDate,
              groupIndex,
              groups.length,
              { from: earliestEventHour, to: latestEventHour }
            );

            const startTime = typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate;
            const endTime = typeof event.endDate === 'string' ? parseISO(event.endDate) : event.endDate;

            return (
              <div
                key={event.id}
                className={cn(
                  "absolute p-2 rounded border-l-4 cursor-pointer hover:opacity-90 transition-opacity calendar-event-card",
                  getEventColor(event.color),
                  "text-white",
                  eventClassName
                )}
                style={{
                  ...style,
                  minHeight: '40px'
                }}
                onClick={() => onEventClick?.(event)}
                title={`${event.title}\n${format(startTime, 'h:mm a')} - ${format(endTime, 'h:mm a')}`}
              >
                <div className="font-medium text-sm">{event.title}</div>
                <div className="text-xs opacity-90">
                  {format(startTime, 'h:mm a')} - {format(endTime, 'h:mm a')}
                </div>
                {event.user && (
                  <div className="text-xs mt-1 opacity-80">{event.user.name}</div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}