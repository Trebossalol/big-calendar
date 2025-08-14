import React, { useMemo } from "react";
import { format, parseISO, isSameMonth, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from "date-fns";
import { useCalendar } from "../CalendarContext";
import { cn } from "../../lib/utils";
import type { CalendarEvent } from "../../types";

interface AgendaViewProps {
  onEventClick?: (event: CalendarEvent) => void;
  eventClassName?: string;
}

export function AgendaView({ onEventClick, eventClassName }: AgendaViewProps) {
  const { selectedDate, events, locale, selectedUserId } = useCalendar();
  
  // Filter events based on selected user
  const filteredEvents = useMemo(() => {
    if (selectedUserId === "all") return events;
    return events.filter(event => event.user?.id === selectedUserId);
  }, [events, selectedUserId]);

  // Get all days in the selected month
  const monthDays = useMemo(() => {
    const start = startOfMonth(selectedDate);
    const end = endOfMonth(selectedDate);
    return eachDayOfInterval({ start, end });
  }, [selectedDate]);

  // Group events by day
  const eventsByDay = useMemo(() => {
    const grouped = new Map<string, CalendarEvent[]>();
    
    monthDays.forEach(day => {
      const dayKey = format(day, 'yyyy-MM-dd');
      const dayEvents = filteredEvents.filter(event => {
        const eventStart = typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate;
        const eventEnd = typeof event.endDate === 'string' ? parseISO(event.endDate) : event.endDate;
        return isSameDay(eventStart, day) || isSameDay(eventEnd, day) ||
          (eventStart <= day && eventEnd >= day);
      });
      
      if (dayEvents.length > 0) {
        grouped.set(dayKey, dayEvents);
      }
    });
    
    return grouped;
  }, [monthDays, filteredEvents]);

  const getEventColor = (color?: string) => {
    const colors: Record<string, string> = {
      blue: "bg-blue-100 border-blue-500 text-blue-900",
      green: "bg-green-100 border-green-500 text-green-900",
      red: "bg-red-100 border-red-500 text-red-900",
      yellow: "bg-yellow-100 border-yellow-500 text-yellow-900",
      purple: "bg-purple-100 border-purple-500 text-purple-900",
      orange: "bg-orange-100 border-orange-500 text-orange-900",
      gray: "bg-gray-100 border-gray-500 text-gray-900",
    };
    return colors[color || "blue"] || "bg-blue-100 border-blue-500 text-blue-900";
  };

  const sortedDays = Array.from(eventsByDay.keys()).sort();

  if (sortedDays.length === 0) {
    return (
      <div className="p-8 text-center text-muted-foreground">
        <div className="text-lg font-medium mb-2">{locale.noEventsLabel || "No events"}</div>
        <div className="text-sm">No events scheduled for {format(selectedDate, 'MMMM yyyy')}</div>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 max-h-[600px] overflow-y-auto calendar-scrollbar calendar-mobile-view">
      {sortedDays.map(dayKey => {
        const day = parseISO(dayKey);
        const dayEvents = eventsByDay.get(dayKey) || [];
        const isToday = isSameDay(day, new Date());
        
        return (
          <div key={dayKey} className="space-y-2">
            {/* Day header */}
            <div className={cn(
              "sticky top-0 bg-background z-10 pb-2 border-b",
              isToday && "border-primary"
            )}>
              <div className="flex items-baseline gap-2">
                <span className={cn(
                  "text-lg font-semibold",
                  isToday && "text-primary"
                )}>
                  {format(day, 'EEEE')}
                </span>
                <span className="text-sm text-muted-foreground">
                  {format(day, 'MMMM d, yyyy')}
                </span>
                {isToday && (
                  <span className="text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                    Today
                  </span>
                )}
              </div>
            </div>

            {/* Events for the day */}
            <div className="space-y-2 pl-4">
              {dayEvents.map(event => {
                const startTime = typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate;
                const endTime = typeof event.endDate === 'string' ? parseISO(event.endDate) : event.endDate;
                const isAllDay = startTime.getHours() === 0 && startTime.getMinutes() === 0 &&
                  endTime.getHours() === 23 && endTime.getMinutes() === 59;
                
                return (
                  <div
                    key={event.id}
                    className={cn(
                      "p-3 rounded-lg border-l-4 cursor-pointer hover:shadow-md transition-shadow calendar-event-card",
                      getEventColor(event.color),
                      eventClassName
                    )}
                    onClick={() => onEventClick?.(event)}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="font-medium">{event.title}</div>
                        <div className="text-sm opacity-75 mt-1">
                          {isAllDay ? (
                            <span>{locale.allDayLabel || "All day"}</span>
                          ) : (
                            <span>
                              {format(startTime, 'h:mm a')} - {format(endTime, 'h:mm a')}
                            </span>
                          )}
                        </div>
                        {event.description && (
                          <div className="text-sm mt-2 opacity-60">{event.description}</div>
                        )}
                      </div>
                      {event.user && (
                        <div className="text-xs opacity-60 shrink-0">
                          {event.user.name}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}