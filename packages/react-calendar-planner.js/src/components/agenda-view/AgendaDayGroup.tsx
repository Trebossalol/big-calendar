import { format, parseISO } from "date-fns";

import type { IEvent } from "@/interfaces";

export function AgendaDayGroup({ date, events, multiDayEvents }: { date: Date; events: IEvent[]; multiDayEvents: IEvent[] }) {
	return (
		<div className="space-y-2">
			<p className="text-sm font-semibold">{format(date, "EEEE, MMM d")}</p>
			<div className="space-y-2">
				{multiDayEvents.map(ev => (
					<div key={`m-${ev.id}`} className="rounded-md border p-2 text-sm">
						{ev.title} ({format(parseISO(ev.startDate), "M/d")} – {format(parseISO(ev.endDate), "M/d")})
					</div>
				))}
				{events.map(ev => (
					<div key={ev.id} className="rounded-md border p-2 text-sm">{ev.title}</div>
				))}
			</div>
		</div>
	);
}