import { addDays, startOfWeek, parseISO } from "date-fns";

import { MonthEventBadge } from "@/components/month-view/MonthEventBadge";

import type { IEvent } from "@/interfaces";

interface IProps {
	selectedDate: Date;
	multiDayEvents: IEvent[];
}

export function WeekViewMultiDayEventsRow({ selectedDate, multiDayEvents }: IProps) {
	const weekStart = startOfWeek(selectedDate);
	const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

	const eventSpans = multiDayEvents.map(event => {
		const start = parseISO(event.startDate);
		const end = parseISO(event.endDate);
		const span: { day: Date; position: "first" | "middle" | "last" | "none" }[] = [];

		weekDays.forEach(day => {
			if (day >= start && day <= end) {
				let position: "first" | "middle" | "last" | "none" = "middle";
				if (day.getTime() === start.setHours(0, 0, 0, 0)) position = "first";
				if (day.getTime() === end.setHours(0, 0, 0, 0)) position = "last";
				if (start.getTime() === end.getTime()) position = "none";
				span.push({ day, position });
			}
		});

		return { event, span };
	});

	return (
		<div className="flex flex-col gap-1 border-b p-1.5">
			{eventSpans.map(({ event, span }) => (
				<div key={event.id} className="grid grid-cols-7 gap-1">
					{span.map(({ day, position }) => (
						<div key={`${event.id}-${day.toISOString()}`} className="min-h-6"> 
							<MonthEventBadge event={event} cellDate={day} position={position} />
						</div>
					))}
				</div>
			))}
		</div>
	);
}