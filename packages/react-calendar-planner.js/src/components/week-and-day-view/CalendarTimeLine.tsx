import { useEffect, useRef } from "react";

interface Props {
	firstVisibleHour: number;
	lastVisibleHour: number;
}

export function CalendarTimeline({ firstVisibleHour, lastVisibleHour }: Props) {
	const timelineRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const updateTimelinePosition = () => {
			const now = new Date();
			const minutesSinceStartOfDay = now.getHours() * 60 + now.getMinutes();
			const firstVisibleMinute = firstVisibleHour * 60;
			const lastVisibleMinute = lastVisibleHour * 60;

			const visibleRange = lastVisibleMinute - firstVisibleMinute;
			const relativePosition = (minutesSinceStartOfDay - firstVisibleMinute) / visibleRange;

			if (timelineRef.current) {
				timelineRef.current.style.top = `${relativePosition * 100}%`;
			}
		};

		updateTimelinePosition();
		const intervalId = setInterval(updateTimelinePosition, 60000);

		return () => clearInterval(intervalId);
	}, [firstVisibleHour, lastVisibleHour]);

	return <div ref={timelineRef} className="pointer-events-none absolute left-0 right-0 top-0 z-10 border-b border-red-500" />;
}