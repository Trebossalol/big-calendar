import React, { createContext, useContext, useState, useEffect } from "react";
import type { 
  CalendarContextValue, 
  CalendarEvent, 
  User, 
  BadgeVariant, 
  WorkingHours, 
  VisibleHours, 
  CalendarView,
  CalendarLocale,
  CalendarTheme 
} from "../types";

const CalendarContext = createContext<CalendarContextValue | undefined>(undefined);

const DEFAULT_WORKING_HOURS: WorkingHours = {
  0: { from: 0, to: 0 },
  1: { from: 8, to: 17 },
  2: { from: 8, to: 17 },
  3: { from: 8, to: 17 },
  4: { from: 8, to: 17 },
  5: { from: 8, to: 17 },
  6: { from: 0, to: 0 },
};

const DEFAULT_VISIBLE_HOURS: VisibleHours = { from: 7, to: 18 };

const DEFAULT_LOCALE: CalendarLocale = {
  weekDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  todayLabel: "Today",
  agendaLabel: "Agenda",
  noEventsLabel: "No events",
  allDayLabel: "All day",
};

export interface CalendarProviderProps {
  children: React.ReactNode;
  events?: CalendarEvent[];
  users?: User[];
  defaultView?: CalendarView;
  defaultDate?: Date;
  badgeVariant?: BadgeVariant;
  workingHours?: WorkingHours;
  visibleHours?: VisibleHours;
  locale?: CalendarLocale;
  theme?: CalendarTheme;
  enableDragAndDrop?: boolean;
  enableEventCreation?: boolean;
  enableEventEditing?: boolean;
  onEventUpdate?: (event: CalendarEvent) => void;
  onEventCreate?: (event: Partial<CalendarEvent>) => void;
  onEventDelete?: (eventId: string | number) => void;
  onDateChange?: (date: Date) => void;
  onViewChange?: (view: CalendarView) => void;
}

export function CalendarProvider({
  children,
  events = [],
  users = [],
  defaultView = "month",
  defaultDate = new Date(),
  badgeVariant: initialBadgeVariant = "colored",
  workingHours: initialWorkingHours = DEFAULT_WORKING_HOURS,
  visibleHours: initialVisibleHours = DEFAULT_VISIBLE_HOURS,
  locale = DEFAULT_LOCALE,
  theme = {},
  enableDragAndDrop = true,
  enableEventCreation = false,
  enableEventEditing = false,
  onEventUpdate,
  onEventCreate,
  onEventDelete,
  onDateChange,
  onViewChange,
}: CalendarProviderProps) {
  const [selectedDate, setSelectedDate] = useState(defaultDate);
  const [selectedUserId, setSelectedUserId] = useState<User["id"] | "all">("all");
  const [badgeVariant, setBadgeVariant] = useState<BadgeVariant>(initialBadgeVariant);
  const [workingHours, setWorkingHours] = useState<WorkingHours>(initialWorkingHours);
  const [visibleHours, setVisibleHours] = useState<VisibleHours>(initialVisibleHours);
  const [localEvents, setEvents] = useState<CalendarEvent[]>(events);
  const [view, setView] = useState<CalendarView>(defaultView);

  // Update local events when prop changes
  useEffect(() => {
    setEvents(events);
  }, [events]);

  const handleSelectDate = (date: Date | undefined) => {
    if (!date) return;
    setSelectedDate(date);
    onDateChange?.(date);
  };

  const handleViewChange = (newView: CalendarView) => {
    setView(newView);
    onViewChange?.(newView);
  };

  // Apply theme CSS variables
  useEffect(() => {
    if (theme && typeof document !== 'undefined') {
      const root = document.documentElement;
      Object.entries(theme).forEach(([key, value]) => {
        if (value) {
          root.style.setProperty(`--${key}`, value);
        }
      });
    }
  }, [theme]);

  return (
    <CalendarContext.Provider
      value={{
        selectedDate,
        setSelectedDate: handleSelectDate,
        selectedUserId,
        setSelectedUserId,
        badgeVariant,
        setBadgeVariant,
        users,
        workingHours,
        setWorkingHours,
        visibleHours,
        setVisibleHours,
        events: localEvents,
        setEvents,
        view,
        setView: handleViewChange,
        locale,
        theme,
        enableDragAndDrop,
        enableEventCreation,
        enableEventEditing,
      }}
    >
      {children}
    </CalendarContext.Provider>
  );
}

export function useCalendar(): CalendarContextValue {
  const context = useContext(CalendarContext);
  if (!context) {
    throw new Error("useCalendar must be used within a CalendarProvider");
  }
  return context;
}