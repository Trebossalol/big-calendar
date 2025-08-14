import { isSameDay, parseISO } from "date-fns";

import type { IEvent } from "@/interfaces";

export function YearViewDayCell({ date, events }: { date: Date; events: IEvent[] }) {
	const eventsForDate = events.filter(event => isSameDay(parseISO(event.startDate), date));

	return (
		<div className="flex h-6 items-center gap-1 rounded border p-1 text-xxs">
			<span className="inline-flex size-3 items-center justify-center rounded bg-muted text-[10px] font-semibold text-muted-foreground">
				{date.getDate()}
			</span>
			{eventsForDate.length > 0 && <span className="h-1 w-1 rounded-full bg-primary" />}
		</div>
	);
}