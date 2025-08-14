import React, { useEffect, useState } from "react";
import { CalendarProvider } from "./CalendarContext";
import { CalendarHeader } from "./CalendarHeader";
import { MonthView } from "./views/MonthView";
import { WeekView } from "./views/WeekView";
import { DayView } from "./views/DayView";
import { YearView } from "./views/YearView";
import { AgendaView } from "./views/AgendaView";
import { useCalendar } from "./CalendarContext";
import { cn } from "../lib/utils";
import type { CalendarPlannerProps } from "../types";

// Import styles
import "../styles/calendar.css";

// Internal component that uses the context
function CalendarContent({
  onEventClick,
  onEventCreate,
  onEventUpdate,
  onEventDelete,
  className,
  headerClassName,
  bodyClassName,
  eventClassName,
  showHeader,
  showViewSwitcher,
  showDateNavigator,
  showTodayButton,
  showUserFilter,
}: Pick<CalendarPlannerProps, 
  | "onEventClick" 
  | "onEventCreate" 
  | "onEventUpdate" 
  | "onEventDelete"
  | "className"
  | "headerClassName"
  | "bodyClassName"
  | "eventClassName"
  | "showHeader"
  | "showViewSwitcher"
  | "showDateNavigator"
  | "showTodayButton"
  | "showUserFilter"
>) {
  const { view, setSelectedDate, setView } = useCalendar();

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
    // Optionally switch to day view when clicking a date
    if (view === "year") {
      setView("month");
    }
  };

  return (
    <div className={cn("rounded-lg border bg-card text-card-foreground shadow-sm", className)}>
      {showHeader !== false && (
        <CalendarHeader
          showViewSwitcher={showViewSwitcher}
          showDateNavigator={showDateNavigator}
          showTodayButton={showTodayButton}
          showUserFilter={showUserFilter}
          className={headerClassName}
        />
      )}
      
      <div className={cn("relative", bodyClassName)}>
        {view === "month" && (
          <MonthView 
            onEventClick={onEventClick}
            eventClassName={eventClassName}
          />
        )}
        {view === "week" && (
          <WeekView 
            onEventClick={onEventClick}
            eventClassName={eventClassName}
          />
        )}
        {view === "day" && (
          <DayView 
            onEventClick={onEventClick}
            eventClassName={eventClassName}
          />
        )}
        {view === "year" && (
          <YearView 
            onEventClick={onEventClick}
            onDateClick={handleDateClick}
          />
        )}
        {view === "agenda" && (
          <AgendaView 
            onEventClick={onEventClick}
            eventClassName={eventClassName}
          />
        )}
      </div>
    </div>
  );
}

// Main exported component
export function CalendarPlanner({
  events = [],
  view,
  defaultView = "month",
  date,
  defaultDate = new Date(),
  theme,
  locale,
  badgeVariant = "colored",
  workingHours,
  visibleHours,
  enableDragAndDrop = true,
  enableEventCreation = false,
  enableEventEditing = false,
  showHeader = true,
  showViewSwitcher = true,
  showDateNavigator = true,
  showTodayButton = true,
  showUserFilter = true,
  users = [],
  selectedUserId,
  onEventClick,
  onEventCreate,
  onEventUpdate,
  onEventDelete,
  onEventDrop,
  onDateChange,
  onViewChange,
  onUserChange,
  className,
  headerClassName,
  bodyClassName,
  eventClassName,
  mobileBreakpoint = 768,
  mobileView,
  touchGestures = true,
}: CalendarPlannerProps) {
  const [isMobile, setIsMobile] = useState(false);

  // Handle responsive behavior
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < mobileBreakpoint);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, [mobileBreakpoint]);

  // Determine the actual view to use
  const actualView = view || (isMobile && mobileView) || defaultView;

  return (
    <CalendarProvider
      events={events}
      users={users}
      defaultView={actualView}
      defaultDate={date || defaultDate}
      badgeVariant={badgeVariant}
      workingHours={workingHours}
      visibleHours={visibleHours}
      locale={locale}
      theme={theme}
      enableDragAndDrop={enableDragAndDrop && !isMobile} // Disable drag and drop on mobile
      enableEventCreation={enableEventCreation}
      enableEventEditing={enableEventEditing}
      onEventUpdate={onEventUpdate}
      onEventCreate={onEventCreate}
      onEventDelete={onEventDelete}
      onDateChange={onDateChange}
      onViewChange={onViewChange}
    >
      <CalendarContent
        onEventClick={onEventClick}
        onEventCreate={onEventCreate}
        onEventUpdate={onEventUpdate}
        onEventDelete={onEventDelete}
        className={className}
        headerClassName={headerClassName}
        bodyClassName={bodyClassName}
        eventClassName={eventClassName}
        showHeader={showHeader}
        showViewSwitcher={showViewSwitcher}
        showDateNavigator={showDateNavigator}
        showTodayButton={showTodayButton}
        showUserFilter={showUserFilter}
      />
    </CalendarProvider>
  );
}