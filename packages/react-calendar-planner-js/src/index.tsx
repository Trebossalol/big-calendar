import React from "react";

import { CalendarProvider } from "@/calendar/contexts/calendar-context";
import { ClientContainer } from "@/calendar/components/client-container";

import type { IEvent, IUser } from "@/calendar/interfaces";
import type { TBadgeVariant, TCalendarView, TVisibleHours, TWorkingHours } from "@/calendar/types";

export interface CalendarPlannerProps {
  /**
   * Which calendar view should be displayed initially. Consumers can control
   * the component later by keeping this value in their own state.
   *
   * @default "month"
   */
  view?: TCalendarView;
  /** A list of users that can be associated with events – used to filter. */
  users: IUser[];
  /** A list of calendar events. */
  events: IEvent[];
  /** Override the default badge variant ("colored" | "outline"). */
  badgeVariant?: TBadgeVariant;
  /** Override which hours of the day are visible (24-hour format). */
  visibleHours?: TVisibleHours;
  /** Define organisation working hours that should be visually highlighted. */
  workingHours?: TWorkingHours;
  /** Additional CSS classes applied to the root wrapper. */
  className?: string;
}

export const CalendarPlanner: React.FC<CalendarPlannerProps> = ({
  view = "month",
  users,
  events,
  badgeVariant,
  visibleHours,
  workingHours,
  className,
}) => {
  return (
    <CalendarProvider
      users={users}
      events={events}
      initialBadgeVariant={badgeVariant}
      initialVisibleHours={visibleHours}
      initialWorkingHours={workingHours}
    >
      <div className={className}>
        <ClientContainer view={view} />
      </div>
    </CalendarProvider>
  );
};

export default CalendarPlanner;

export type { IEvent as CalendarEvent, IUser as CalendarUser } from "@/calendar/interfaces";
export type { TCalendarView, TBadgeVariant, TVisibleHours, TWorkingHours } from "@/calendar/types";