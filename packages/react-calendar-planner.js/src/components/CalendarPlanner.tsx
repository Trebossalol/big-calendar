"use client";

import { useMemo, useState } from "react";

import { CalendarProvider } from "@/context/CalendarContext";
import { DndProviderWrapper } from "@/components/dnd/DndProviderWrapper";
import { CalendarBody } from "@/components/CalendarBody";

import type { IEvent, IUser } from "@/interfaces";
import type { TBadgeVariant, TCalendarView, TVisibleHours, TWorkingHours } from "@/types";

export interface CalendarPlannerProps {
	events: IEvent[];
	users: IUser[];
	view: TCalendarView;
	onViewChange?: (view: TCalendarView) => void;
	initialDate?: Date;
	badgeVariant?: TBadgeVariant;
	initialWorkingHours?: TWorkingHours;
	initialVisibleHours?: TVisibleHours;
	onEventUpdate?: (event: IEvent) => void;
}

export function CalendarPlanner({
	events,
	users,
	view: propView,
	onViewChange,
	initialDate,
	badgeVariant,
	initialWorkingHours,
	initialVisibleHours,
	onEventUpdate,
}: CalendarPlannerProps) {
	const [internalView, setInternalView] = useState<TCalendarView>(propView);
	const isControlled = typeof onViewChange === "function";
	const view = isControlled ? propView : internalView;

	const handleViewChange = (nextView: TCalendarView) => {
		if (isControlled) onViewChange?.(nextView);
		else setInternalView(nextView);
	};

	const providerProps = useMemo(
		() => ({ users, events, initialDate, badgeVariant, initialWorkingHours, initialVisibleHours, onEventUpdate }),
		[users, events, initialDate, badgeVariant, initialWorkingHours, initialVisibleHours, onEventUpdate]
	);

	return (
		<CalendarProvider {...providerProps}>
			<DndProviderWrapper>
				<CalendarBody view={view} events={events} onViewChange={handleViewChange} />
			</DndProviderWrapper>
		</CalendarProvider>
	);
}