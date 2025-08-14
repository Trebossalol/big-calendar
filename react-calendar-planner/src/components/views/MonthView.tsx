import React, { useMemo } from "react";
import { format, isSameDay, isToday, parseISO } from "date-fns";
import { useCalendar } from "../CalendarContext";
import { getCalendarCells, calculateMonthEventPositions, getMonthCellEvents } from "../../utils/calendar-helpers";
import { cn } from "../../lib/utils";
import type { CalendarEvent } from "../../types";

interface MonthViewProps {
  onEventClick?: (event: CalendarEvent) => void;
  eventClassName?: string;
}

export function MonthView({ onEventClick, eventClassName }: MonthViewProps) {
  const { selectedDate, events, locale, badgeVariant, selectedUserId } = useCalendar();
  
  // Filter events based on selected user
  const filteredEvents = useMemo(() => {
    if (selectedUserId === "all") return events;
    return events.filter(event => event.user?.id === selectedUserId);
  }, [events, selectedUserId]);

  // Separate single-day and multi-day events
  const { singleDayEvents, multiDayEvents } = useMemo(() => {
    const single: CalendarEvent[] = [];
    const multi: CalendarEvent[] = [];
    
    filteredEvents.forEach(event => {
      const start = typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate;
      const end = typeof event.endDate === 'string' ? parseISO(event.endDate) : event.endDate;
      
      if (isSameDay(start, end)) {
        single.push(event);
      } else {
        multi.push(event);
      }
    });
    
    return { singleDayEvents: single, multiDayEvents: multi };
  }, [filteredEvents]);

  const cells = useMemo(() => getCalendarCells(selectedDate), [selectedDate]);
  const eventPositions = useMemo(
    () => calculateMonthEventPositions(multiDayEvents, singleDayEvents, selectedDate),
    [multiDayEvents, singleDayEvents, selectedDate]
  );

  const weekDays = locale.weekDays || ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const getEventColor = (color?: string) => {
    const colors: Record<string, string> = {
      blue: "bg-blue-500",
      green: "bg-green-500",
      red: "bg-red-500",
      yellow: "bg-yellow-500",
      purple: "bg-purple-500",
      orange: "bg-orange-500",
      gray: "bg-gray-500",
    };
    return colors[color || "blue"] || "bg-blue-500";
  };

  const renderEvent = (event: CalendarEvent & { position?: number }) => {
    if (badgeVariant === "dot") {
      return (
        <div
          key={event.id}
          className={cn("w-2 h-2 rounded-full", getEventColor(event.color))}
          onClick={() => onEventClick?.(event)}
        />
      );
    }

    return (
      <div
        key={event.id}
        className={cn(
          "text-xs px-1 py-0.5 rounded truncate cursor-pointer hover:opacity-80 transition-opacity calendar-mobile-event",
          badgeVariant === "colored" ? cn(getEventColor(event.color), "text-white") : "bg-gray-100 text-gray-700",
          eventClassName
        )}
        style={{ 
          gridRow: event.position !== undefined ? event.position + 1 : "auto"
        }}
        onClick={() => onEventClick?.(event)}
        title={event.title}
      >
        {event.title}
      </div>
    );
  };

  return (
    <div className="p-4 calendar-mobile-view">
      {/* Week days header */}
      <div className="grid grid-cols-7 gap-px mb-2">
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-muted-foreground p-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar cells */}
      <div className="grid grid-cols-7 gap-px bg-border">
        {cells.map((cell, index) => {
          const cellEvents = getMonthCellEvents(cell.date, filteredEvents, eventPositions);
          const isCurrentMonth = cell.currentMonth;
          const isTodayCell = isToday(cell.date);
          
          return (
            <div
              key={index}
              className={cn(
                "min-h-[100px] bg-background p-2 relative",
                !isCurrentMonth && "bg-muted/50 text-muted-foreground",
                isTodayCell && "bg-accent",
                "hover:bg-accent/50 transition-colors"
              )}
            >
              <div className={cn(
                "text-sm font-medium mb-1",
                isTodayCell && "text-accent-foreground"
              )}>
                {cell.day}
              </div>
              
              <div className="space-y-1">
                {cellEvents.slice(0, 3).map(renderEvent)}
                {cellEvents.length > 3 && (
                  <div className="text-xs text-muted-foreground">
                    +{cellEvents.length - 3} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}