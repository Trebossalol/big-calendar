import { eachDayOfInterval, endOfMonth, format, isSameDay, isSameMonth, parseISO, startOfMonth } from "date-fns";

import { YearViewDayCell } from "@/components/year-view/YearViewDayCell";

import type { IEvent } from "@/interfaces";

interface IProps {
	month: Date;
	events: IEvent[];
}

export function YearViewMonth({ month, events }: IProps) {
	const start = startOfMonth(month);
	const end = endOfMonth(month);

	const days = eachDayOfInterval({ start, end });

	const eventsInMonth = events.filter(event => {
		const eventDate = parseISO(event.startDate);
		return isSameMonth(eventDate, month);
	});

	return (
		<div className="rounded-lg border p-2">
			<div className="mb-2 text-sm font-semibold">
				{format(month, "MMMM yyyy")} ({eventsInMonth.length})
			</div>
			<div className="grid grid-cols-7 gap-1">
				{days.map(day => (
					<YearViewDayCell key={day.toISOString()} date={day} events={eventsInMonth} />
				))}
			</div>
		</div>
	);
}