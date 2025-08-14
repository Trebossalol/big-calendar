import React, { useMemo } from "react";
import { format, startOfYear, addMonths, getDaysInMonth, startOfMonth, isSameDay, isToday, parseISO } from "date-fns";
import { useCalendar } from "../CalendarContext";
import { cn } from "../../lib/utils";
import type { CalendarEvent } from "../../types";

interface YearViewProps {
  onEventClick?: (event: CalendarEvent) => void;
  onDateClick?: (date: Date) => void;
}

export function YearView({ onEventClick, onDateClick }: YearViewProps) {
  const { selectedDate, events, locale, selectedUserId } = useCalendar();
  
  // Filter events based on selected user
  const filteredEvents = useMemo(() => {
    if (selectedUserId === "all") return events;
    return events.filter(event => event.user?.id === selectedUserId);
  }, [events, selectedUserId]);

  const year = selectedDate.getFullYear();
  const yearStart = startOfYear(selectedDate);
  
  const months = Array.from({ length: 12 }, (_, i) => addMonths(yearStart, i));
  const monthNames = locale.months || [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const weekDays = locale.weekDays || ["S", "M", "T", "W", "T", "F", "S"];

  // Group events by date
  const eventsByDate = useMemo(() => {
    const grouped = new Map<string, CalendarEvent[]>();
    
    filteredEvents.forEach(event => {
      const eventStart = typeof event.startDate === 'string' ? parseISO(event.startDate) : event.startDate;
      const dateKey = format(eventStart, 'yyyy-MM-dd');
      
      if (!grouped.has(dateKey)) {
        grouped.set(dateKey, []);
      }
      grouped.get(dateKey)!.push(event);
    });
    
    return grouped;
  }, [filteredEvents]);

  const renderMonth = (month: Date, index: number) => {
    const daysInMonth = getDaysInMonth(month);
    const firstDay = startOfMonth(month).getDay();
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    
    // Add empty cells for alignment
    const emptyCells = Array.from({ length: firstDay }, (_, i) => null);
    
    return (
      <div key={index} className="p-2">
        <h3 className="text-sm font-semibold mb-2 text-center">
          {monthNames[index]}
        </h3>
        
        {/* Week days header */}
        <div className="grid grid-cols-7 gap-px mb-1">
          {weekDays.map((day, i) => (
            <div key={i} className="text-xs text-center text-muted-foreground">
              {day}
            </div>
          ))}
        </div>
        
        {/* Days grid */}
        <div className="grid grid-cols-7 gap-px">
          {emptyCells.map((_, i) => (
            <div key={`empty-${i}`} className="h-6" />
          ))}
          {days.map(day => {
            const date = new Date(year, index, day);
            const dateKey = format(date, 'yyyy-MM-dd');
            const dayEvents = eventsByDate.get(dateKey) || [];
            const hasEvents = dayEvents.length > 0;
            const isTodayDate = isToday(date);
            
            return (
              <div
                key={day}
                className={cn(
                  "h-6 text-xs flex items-center justify-center relative cursor-pointer hover:bg-accent rounded transition-colors",
                  isTodayDate && "bg-primary text-primary-foreground font-bold",
                  hasEvents && !isTodayDate && "font-semibold"
                )}
                onClick={() => onDateClick?.(date)}
                title={hasEvents ? `${dayEvents.length} event(s)` : undefined}
              >
                {day}
                {hasEvents && (
                  <div className={cn(
                    "absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full",
                    isTodayDate ? "bg-primary-foreground" : "bg-primary"
                  )} />
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  // Mobile view - vertical scroll
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  if (isMobile) {
    return (
      <div className="p-4 space-y-4 max-h-[600px] overflow-y-auto calendar-scrollbar calendar-mobile-view">
        <h2 className="text-lg font-bold text-center mb-4">{year}</h2>
        {months.map((month, index) => (
          <div key={index} className="border rounded-lg p-2">
            {renderMonth(month, index)}
          </div>
        ))}
      </div>
    );
  }

  // Desktop view - grid layout
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold text-center mb-4">{year}</h2>
      <div className="grid grid-cols-3 md:grid-cols-4 gap-4">
        {months.map((month, index) => (
          <div key={index} className="border rounded-lg">
            {renderMonth(month, index)}
          </div>
        ))}
      </div>
    </div>
  );
}