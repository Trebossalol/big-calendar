"use client";

import { createContext, useContext, useMemo, useState } from "react";

import type { Dispatch, SetStateAction } from "react";
import type { IEvent, IUser } from "@/interfaces";
import type { TBadgeVariant, TVisibleHours, TWorkingHours } from "@/types";

export interface CalendarContextValue {
	selectedDate: Date;
	setSelectedDate: (date: Date | undefined) => void;
	selectedUserId: IUser["id"] | "all";
	setSelectedUserId: (userId: IUser["id"] | "all") => void;
	badgeVariant: TBadgeVariant;
	setBadgeVariant: (variant: TBadgeVariant) => void;
	users: IUser[];
	workingHours: TWorkingHours;
	setWorkingHours: Dispatch<SetStateAction<TWorkingHours>>;
	visibleHours: TVisibleHours;
	setVisibleHours: Dispatch<SetStateAction<TVisibleHours>>;
	events: IEvent[];
	setLocalEvents: Dispatch<SetStateAction<IEvent[]>>;
	onEventUpdate?: (event: IEvent) => void;
}

const CalendarContext = createContext({} as CalendarContextValue);

const DEFAULT_WORKING_HOURS: TWorkingHours = {
	0: { from: 0, to: 0 },
	1: { from: 8, to: 17 },
	2: { from: 8, to: 17 },
	3: { from: 8, to: 17 },
	4: { from: 8, to: 17 },
	5: { from: 8, to: 17 },
	6: { from: 8, to: 12 },
};

const DEFAULT_VISIBLE_HOURS: TVisibleHours = { from: 7, to: 18 };

export interface CalendarProviderProps {
	children: React.ReactNode;
	users: IUser[];
	events: IEvent[];
	initialDate?: Date;
	badgeVariant?: TBadgeVariant;
	initialWorkingHours?: TWorkingHours;
	initialVisibleHours?: TVisibleHours;
	onEventUpdate?: (event: IEvent) => void;
}

export function CalendarProvider({
	children,
	users,
	events,
	initialDate,
	badgeVariant: initialBadgeVariant = "colored",
	initialWorkingHours = DEFAULT_WORKING_HOURS,
	initialVisibleHours = DEFAULT_VISIBLE_HOURS,
	onEventUpdate,
}: CalendarProviderProps) {
	const [badgeVariant, setBadgeVariant] = useState<TBadgeVariant>(initialBadgeVariant);
	const [visibleHours, setVisibleHours] = useState<TVisibleHours>(initialVisibleHours);
	const [workingHours, setWorkingHours] = useState<TWorkingHours>(initialWorkingHours);
	const [selectedDate, setSelectedDateState] = useState(initialDate ?? new Date());
	const [selectedUserId, setSelectedUserId] = useState<IUser["id"] | "all">("all");
	const [localEvents, setLocalEvents] = useState<IEvent[]>(events);

	const setSelectedDate = (date: Date | undefined) => {
		if (!date) return;
		setSelectedDateState(date);
	};

	const value = useMemo(
		() => ({
			selectedDate,
			setSelectedDate,
			selectedUserId,
			setSelectedUserId,
			badgeVariant,
			setBadgeVariant,
			users,
			visibleHours,
			setVisibleHours,
			workingHours,
			setWorkingHours,
			events: localEvents,
			setLocalEvents,
			onEventUpdate,
		}),
		[
			selectedDate,
			selectedUserId,
			badgeVariant,
			users,
			visibleHours,
			workingHours,
			localEvents,
			onEventUpdate,
		]
	);

	return <CalendarContext.Provider value={value}>{children}</CalendarContext.Provider>;
}

export function useCalendar(): CalendarContextValue {
	const context = useContext(CalendarContext);
	if (!context) throw new Error("useCalendar must be used within a CalendarProvider.");
	return context;
}