import { isSameDay, parseISO, differenceInDays } from "date-fns";

import { MonthEventBadge } from "@/components/month-view/MonthEventBadge";

import type { IEvent } from "@/interfaces";

interface IProps {
	selectedDate: Date;
	multiDayEvents: IEvent[];
}

export function DayViewMultiDayEventsRow({ selectedDate, multiDayEvents }: IProps) {
	const dayEvents = multiDayEvents.filter(event => {
		const startDate = parseISO(event.startDate);
		const endDate = parseISO(event.endDate);
		return selectedDate >= startDate && selectedDate <= endDate;
	});

	return (
		<div className="flex gap-1 border-b p-1.5">
			{dayEvents.map(event => {
				const totalDays = differenceInDays(parseISO(event.endDate), parseISO(event.startDate)) + 1;
				const currentDay = differenceInDays(selectedDate, parseISO(event.startDate)) + 1;

				return (
					<MonthEventBadge key={event.id} event={event} cellDate={selectedDate} eventCurrentDay={currentDay} eventTotalDays={totalDays} />
				);
			})}
		</div>
	);
}