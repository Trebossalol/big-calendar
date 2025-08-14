import { Columns, Grid3x3, List, Plus, Grid2x2, CalendarRange } from "lucide-react";

import { Button } from "@/ui/button";

import { UserSelect } from "@/components/header/UserSelect";
import { TodayButton } from "@/components/header/TodayButton";
import { DateNavigator } from "@/components/header/DateNavigator";

import type { IEvent } from "@/interfaces";
import type { TCalendarView } from "@/types";

interface IProps {
	view: TCalendarView;
	events: IEvent[];
	onViewChange?: (view: TCalendarView) => void;
	showAddButton?: boolean;
	onAddClick?: () => void;
}

export function CalendarHeader({ view, events, onViewChange, showAddButton = false, onAddClick }: IProps) {
	return (
		<div className="flex flex-col gap-4 border-b p-4 lg:flex-row lg:items-center lg:justify-between">
			<div className="flex items-center gap-3">
				<TodayButton />
				<DateNavigator view={view} events={events} />
			</div>

			<div className="flex flex-col items-center gap-1.5 sm:flex-row sm:justify-between">
				<div className="flex w-full items-center gap-1.5">
					<div className="inline-flex first:rounded-r-none last:rounded-l-none [&:not(:first-child):not(:last-child)]:rounded-none">
						<Button aria-label="View by day" size="icon" variant={view === "day" ? "default" : "outline"} className="rounded-r-none [&_svg]:size-5" onClick={() => onViewChange?.("day")}>
							<List strokeWidth={1.8} />
						</Button>

						<Button aria-label="View by week" size="icon" variant={view === "week" ? "default" : "outline"} className="-ml-px rounded-none [&_svg]:size-5" onClick={() => onViewChange?.("week")}>
							<Columns strokeWidth={1.8} />
						</Button>

						<Button aria-label="View by month" size="icon" variant={view === "month" ? "default" : "outline"} className="-ml-px rounded-none [&_svg]:size-5" onClick={() => onViewChange?.("month")}>
							<Grid2x2 strokeWidth={1.8} />
						</Button>

						<Button aria-label="View by year" size="icon" variant={view === "year" ? "default" : "outline"} className="-ml-px rounded-none [&_svg]:size-5" onClick={() => onViewChange?.("year")}>
							<Grid3x3 strokeWidth={1.8} />
						</Button>

						<Button aria-label="View by agenda" size="icon" variant={view === "agenda" ? "default" : "outline"} className="-ml-px rounded-l-none [&_svg]:size-5" onClick={() => onViewChange?.("agenda")}>
							<CalendarRange strokeWidth={1.8} />
						</Button>
					</div>

					<UserSelect />
				</div>

				{showAddButton && (
					<Button className="w-full sm:w-auto" onClick={onAddClick}>
						<Plus />
						Add Event
					</Button>
				)}
			</div>
		</div>
	);
}