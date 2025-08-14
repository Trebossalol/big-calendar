import React, { useMemo } from "react";
import { format, startOfWeek, addDays, isSameDay, isToday, parseISO } from "date-fns";
import { useCalendar } from "../CalendarContext";
import { getVisibleHours, groupEvents, getEventBlockStyle, isWorkingHour } from "../../utils/calendar-helpers";
import { cn } from "../../lib/utils";
import type { CalendarEvent } from "../../types";

interface WeekViewProps {
  onEventClick?: (event: CalendarEvent) => void;
  eventClassName?: string;
}

export function WeekView({ onEventClick, eventClassName }: WeekViewProps) {
  const { selectedDate, events, locale, visibleHours, workingHours, selectedUserId } = useCalendar();
  
  // Filter events based on selected user
  const filteredEvents = useMemo(() => {
    if (selectedUserId === "all") return events;
    return events.filter(event => event.user?.id === selectedUserId);
  }, [events, selectedUserId]);

  // Get week days
  const weekStart = startOfWeek(selectedDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  
  // Separate single-day and multi-day events for the week
  const { singleDayEvents, multiDayEvents } = useMemo(() => {
    const single: CalendarEvent[] = [];
    const multi: CalendarEvent[] = [];
    
    filteredEvents.forEach(event => {
      const start = typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate;
      const end = typeof event.endDate === 'string' ? parseISO(event.endDate) : event.endDate;
      
      // Check if event is in this week
      const isInWeek = weekDays.some(day => 
        (start <= day && end >= day) || isSameDay(start, day) || isSameDay(end, day)
      );
      
      if (isInWeek) {
        if (isSameDay(start, end)) {
          single.push(event);
        } else {
          multi.push(event);
        }
      }
    });
    
    return { singleDayEvents: single, multiDayEvents: multi };
  }, [filteredEvents, weekDays]);

  const { hours, earliestEventHour, latestEventHour } = getVisibleHours(visibleHours, singleDayEvents);
  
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

  const renderDayEvents = (day: Date) => {
    const dayEvents = singleDayEvents.filter(event => {
      const eventStart = typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate;
      return isSameDay(eventStart, day);
    });

    const groups = groupEvents(dayEvents);
    
    return groups.map((group, groupIndex) => 
      group.map(event => {
        const style = getEventBlockStyle(
          event, 
          day, 
          groupIndex, 
          groups.length,
          { from: earliestEventHour, to: latestEventHour }
        );
        
        return (
          <div
            key={event.id}
            className={cn(
              "absolute left-0 right-0 p-1 rounded border-l-4 cursor-pointer hover:opacity-90 transition-opacity calendar-event-card",
              getEventColor(event.color),
              "text-white text-xs",
              eventClassName
            )}
            style={style}
            onClick={() => onEventClick?.(event)}
            title={`${event.title}\n${format(typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate, 'h:mm a')} - ${format(typeof event.endDate === 'string' ? parseISO(event.endDate) : event.endDate, 'h:mm a')}`}
          >
            <div className="font-medium truncate">{event.title}</div>
            <div className="truncate opacity-90">
              {format(typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate, 'h:mm a')}
            </div>
          </div>
        );
      })
    ).flat();
  };

  // Mobile view - simplified vertical layout
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  if (isMobile) {
    return (
      <div className="p-2 space-y-4 calendar-mobile-view">
        {weekDays.map(day => {
          const dayEvents = singleDayEvents.filter(event => {
            const eventStart = typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate;
            return isSameDay(eventStart, day);
          });

          return (
            <div key={day.toISOString()} className="border rounded-lg p-3">
              <div className={cn(
                "font-medium mb-2",
                isToday(day) && "text-primary"
              )}>
                {format(day, 'EEEE, MMM d')}
              </div>
              <div className="space-y-2">
                {dayEvents.length === 0 ? (
                  <div className="text-sm text-muted-foreground">No events</div>
                ) : (
                  dayEvents.map(event => (
                    <div
                      key={event.id}
                      className={cn(
                        "p-2 rounded text-white text-sm cursor-pointer",
                        getEventColor(event.color).split(' ')[0],
                        eventClassName
                      )}
                      onClick={() => onEventClick?.(event)}
                    >
                      <div className="font-medium">{event.title}</div>
                      <div className="text-xs opacity-90">
                        {format(typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate, 'h:mm a')} - 
                        {format(typeof event.endDate === 'string' ? parseISO(event.endDate) : event.endDate, 'h:mm a')}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  // Desktop view - time grid
  return (
    <div className="flex h-[600px] overflow-hidden">
      {/* Time column */}
      <div className="w-20 flex-shrink-0 border-r">
        <div className="h-12 border-b" /> {/* Header spacer */}
        <div className="overflow-hidden">
          {hours.map(hour => (
            <div key={hour} className="h-16 border-b text-xs text-muted-foreground px-2 py-1">
              {format(new Date().setHours(hour, 0, 0, 0), 'h a')}
            </div>
          ))}
        </div>
      </div>

      {/* Days columns */}
      <div className="flex-1 flex overflow-x-auto calendar-scrollbar">
        {weekDays.map(day => (
          <div key={day.toISOString()} className="flex-1 min-w-[120px] border-r last:border-r-0">
            {/* Day header */}
            <div className={cn(
              "h-12 border-b p-2 text-center",
              isToday(day) && "bg-primary/10"
            )}>
              <div className="text-sm font-medium">{format(day, 'EEE')}</div>
              <div className={cn(
                "text-lg",
                isToday(day) && "text-primary font-bold"
              )}>
                {format(day, 'd')}
              </div>
            </div>

            {/* Time slots */}
            <div className="relative h-full overflow-y-auto calendar-scrollbar">
              {hours.map(hour => (
                <div
                  key={hour}
                  className={cn(
                    "h-16 border-b",
                    isWorkingHour(day, hour, workingHours) ? "bg-background" : "bg-muted/30"
                  )}
                />
              ))}
              
              {/* Events */}
              {renderDayEvents(day)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}