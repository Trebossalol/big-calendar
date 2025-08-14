"use client";

import { useMemo } from "react";
import { isSameDay, parseISO } from "date-fns";

import { CalendarYearView } from "@/components/year-view/CalendarYearView";
import { CalendarMonthView } from "@/components/month-view/CalendarMonthView";
import { CalendarAgendaView } from "@/components/agenda-view/CalendarAgendaView";
import { CalendarDayView } from "@/components/week-and-day-view/CalendarDayView";
import { CalendarWeekView } from "@/components/week-and-day-view/CalendarWeekView";
import { CalendarHeader } from "@/components/header/CalendarHeader";

import type { TCalendarView } from "@/types";
import type { IEvent } from "@/interfaces";

interface IProps {
	view: TCalendarView;
	events: IEvent[];
	onViewChange?: (view: TCalendarView) => void;
}

export function CalendarBody({ view, events, onViewChange }: IProps) {
	const filteredEvents = useMemo(() => {
		return events;
	}, [events]);

	const singleDayEvents = filteredEvents.filter(event => {
		const startDate = parseISO(event.startDate);
		const endDate = parseISO(event.endDate);
		return isSameDay(startDate, endDate);
	});

	const multiDayEvents = filteredEvents.filter(event => {
		const startDate = parseISO(event.startDate);
		const endDate = parseISO(event.endDate);
		return !isSameDay(startDate, endDate);
	});

	const eventStartDates = useMemo(() => filteredEvents.map(event => ({ ...event, endDate: event.startDate })), [filteredEvents]);

	return (
		<div className="overflow-hidden rounded-xl border">
			<CalendarHeader view={view} events={filteredEvents} onViewChange={onViewChange} />

			{view === "day" && <CalendarDayView singleDayEvents={singleDayEvents} multiDayEvents={multiDayEvents} />}
			{view === "month" && <CalendarMonthView singleDayEvents={singleDayEvents} multiDayEvents={multiDayEvents} />} 
			{view === "week" && <CalendarWeekView singleDayEvents={singleDayEvents} multiDayEvents={multiDayEvents} />}
			{view === "year" && <CalendarYearView allEvents={eventStartDates} />}
			{view === "agenda" && <CalendarAgendaView singleDayEvents={singleDayEvents} multiDayEvents={multiDayEvents} />}
		</div>
	);
}