export type CalendarView = "day" | "week" | "month" | "year" | "agenda";
export type EventColor = "blue" | "green" | "red" | "yellow" | "purple" | "orange" | "gray";
export type BadgeVariant = "dot" | "colored" | "mixed";
export type WorkingHours = { [key: number]: { from: number; to: number } };
export type VisibleHours = { from: number; to: number };

export interface User {
  id: string;
  name: string;
  picturePath?: string | null;
}

export interface CalendarEvent {
  id: string | number;
  startDate: string | Date;
  endDate: string | Date;
  title: string;
  color?: EventColor;
  description?: string;
  user?: User;
  // Allow for custom properties
  [key: string]: any;
}

export interface CalendarCell {
  day: number;
  currentMonth: boolean;
  date: Date;
}

export interface CalendarTheme {
  // CSS variables for theming
  primary?: string;
  primaryForeground?: string;
  secondary?: string;
  secondaryForeground?: string;
  background?: string;
  foreground?: string;
  muted?: string;
  mutedForeground?: string;
  accent?: string;
  accentForeground?: string;
  border?: string;
  input?: string;
  ring?: string;
  radius?: string;
}

export interface CalendarLocale {
  weekDays?: string[];
  months?: string[];
  todayLabel?: string;
  agendaLabel?: string;
  noEventsLabel?: string;
  allDayLabel?: string;
}

export interface CalendarPlannerProps {
  // Core props
  events?: CalendarEvent[];
  view?: CalendarView;
  defaultView?: CalendarView;
  date?: Date;
  defaultDate?: Date;
  
  // Customization props
  theme?: CalendarTheme;
  locale?: CalendarLocale;
  badgeVariant?: BadgeVariant;
  workingHours?: WorkingHours;
  visibleHours?: VisibleHours;
  
  // Feature flags
  enableDragAndDrop?: boolean;
  enableEventCreation?: boolean;
  enableEventEditing?: boolean;
  showHeader?: boolean;
  showViewSwitcher?: boolean;
  showDateNavigator?: boolean;
  showTodayButton?: boolean;
  showUserFilter?: boolean;
  
  // User management
  users?: User[];
  selectedUserId?: string | "all";
  
  // Event handlers
  onEventClick?: (event: CalendarEvent) => void;
  onEventCreate?: (event: Partial<CalendarEvent>) => void;
  onEventUpdate?: (event: CalendarEvent) => void;
  onEventDelete?: (eventId: string | number) => void;
  onEventDrop?: (eventId: string | number, newStartDate: Date, newEndDate: Date) => void;
  onDateChange?: (date: Date) => void;
  onViewChange?: (view: CalendarView) => void;
  onUserChange?: (userId: string | "all") => void;
  
  // Styling
  className?: string;
  headerClassName?: string;
  bodyClassName?: string;
  eventClassName?: string;
  
  // Mobile specific
  mobileBreakpoint?: number;
  mobileView?: CalendarView;
  touchGestures?: boolean;
}

export interface CalendarContextValue {
  selectedDate: Date;
  setSelectedDate: (date: Date | undefined) => void;
  selectedUserId: User["id"] | "all";
  setSelectedUserId: (userId: User["id"] | "all") => void;
  badgeVariant: BadgeVariant;
  setBadgeVariant: (variant: BadgeVariant) => void;
  users: User[];
  workingHours: WorkingHours;
  setWorkingHours: React.Dispatch<React.SetStateAction<WorkingHours>>;
  visibleHours: VisibleHours;
  setVisibleHours: React.Dispatch<React.SetStateAction<VisibleHours>>;
  events: CalendarEvent[];
  setEvents: React.Dispatch<React.SetStateAction<CalendarEvent[]>>;
  view: CalendarView;
  setView: (view: CalendarView) => void;
  locale: CalendarLocale;
  theme: CalendarTheme;
  enableDragAndDrop: boolean;
  enableEventCreation: boolean;
  enableEventEditing: boolean;
}