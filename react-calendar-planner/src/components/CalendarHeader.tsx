import React from "react";
import { ChevronLeft, ChevronRight, Calendar } from "lucide-react";
import { format } from "date-fns";
import { Button } from "./ui/Button";
import { Select } from "./ui/Select";
import { useCalendar } from "./CalendarContext";
import { navigateDate, rangeText, getEventsCount } from "../utils/calendar-helpers";
import { cn } from "../lib/utils";
import type { CalendarView } from "../types";

interface CalendarHeaderProps {
  showViewSwitcher?: boolean;
  showDateNavigator?: boolean;
  showTodayButton?: boolean;
  showUserFilter?: boolean;
  className?: string;
}

export function CalendarHeader({
  showViewSwitcher = true,
  showDateNavigator = true,
  showTodayButton = true,
  showUserFilter = true,
  className,
}: CalendarHeaderProps) {
  const { 
    selectedDate, 
    setSelectedDate, 
    view, 
    setView, 
    events,
    users,
    selectedUserId,
    setSelectedUserId,
    locale
  } = useCalendar();

  const handlePrevious = () => {
    const newDate = navigateDate(selectedDate, view, "previous");
    setSelectedDate(newDate);
  };

  const handleNext = () => {
    const newDate = navigateDate(selectedDate, view, "next");
    setSelectedDate(newDate);
  };

  const handleToday = () => {
    setSelectedDate(new Date());
  };

  const viewOptions = [
    { value: "day", label: "Day" },
    { value: "week", label: "Week" },
    { value: "month", label: "Month" },
    { value: "year", label: "Year" },
    { value: "agenda", label: locale.agendaLabel || "Agenda" },
  ];

  const userOptions = [
    { value: "all", label: "All Users" },
    ...users.map(user => ({ value: user.id, label: user.name }))
  ];

  const eventsCount = getEventsCount(events, selectedDate, view);

  return (
    <div className={cn("flex flex-col gap-4 p-4 border-b bg-background", className, "sm:flex-row sm:items-center sm:justify-between calendar-mobile-header")}>
      <div className="flex items-center gap-2">
        {showDateNavigator && (
          <>
            <Button
              variant="outline"
              size="icon"
              onClick={handlePrevious}
              aria-label="Previous"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={handleNext}
              aria-label="Next"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </>
        )}
        
        <div className="flex flex-col">
          <h2 className="text-lg font-semibold">
            {rangeText(view, selectedDate)}
          </h2>
          <span className="text-sm text-muted-foreground">
            {eventsCount} {eventsCount === 1 ? "event" : "events"}
          </span>
        </div>

        {showTodayButton && (
          <Button
            variant="outline"
            size="sm"
            onClick={handleToday}
            className="ml-2"
          >
            {locale.todayLabel || "Today"}
          </Button>
        )}
      </div>

      <div className="flex items-center gap-2">
        {showUserFilter && users.length > 0 && (
          <Select
            value={selectedUserId}
            onValueChange={setSelectedUserId}
            options={userOptions}
            className="w-40"
          />
        )}
        
        {showViewSwitcher && (
          <Select
            value={view}
            onValueChange={(value) => setView(value as CalendarView)}
            options={viewOptions}
            className="w-32"
          />
        )}
      </div>
    </div>
  );
}