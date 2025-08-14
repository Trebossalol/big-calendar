// Main component export
export { CalendarPlanner } from './components/CalendarPlanner';

// Context exports for advanced usage
export { CalendarProvider, useCalendar } from './components/CalendarContext';

// View components for custom implementations
export { MonthView } from './components/views/MonthView';
export { WeekView } from './components/views/WeekView';
export { DayView } from './components/views/DayView';
export { YearView } from './components/views/YearView';
export { AgendaView } from './components/views/AgendaView';

// UI components
export { Button } from './components/ui/Button';
export { Badge } from './components/ui/Badge';
export { Select } from './components/ui/Select';

// Type exports
export type {
  CalendarView,
  EventColor,
  BadgeVariant,
  WorkingHours,
  VisibleHours,
  User,
  CalendarEvent,
  CalendarCell,
  CalendarTheme,
  CalendarLocale,
  CalendarPlannerProps,
  CalendarContextValue,
} from './types';

// Utility exports
export * from './utils/calendar-helpers';
export { cn } from './lib/utils';