import { useCalendar } from "@/context/CalendarContext";

import type { IEvent } from "@/interfaces";

export function useUpdateEvent() {
	const { setLocalEvents, onEventUpdate } = useCalendar();

	const updateEvent = (event: IEvent) => {
		const newEvent: IEvent = {
			...event,
			startDate: new Date(event.startDate).toISOString(),
			endDate: new Date(event.endDate).toISOString(),
		};

		setLocalEvents(prev => {
			const index = prev.findIndex(e => e.id === event.id);
			if (index === -1) return prev;
			const next = [...prev.slice(0, index), newEvent, ...prev.slice(index + 1)];
			return next;
		});

		onEventUpdate?.(newEvent);
	};

	return { updateEvent };
}