import * as React5 from 'react';
import { createContext, forwardRef, Children, useMemo, cloneElement, useState, useContext, useRef, useEffect } from 'react';
import { jsxs, jsx, Fragment } from 'react/jsx-runtime';
import { DndProvider, useDragLayer, useDrop, useDrag } from 'react-dnd';
import { HTML5Backend, getEmptyImage } from 'react-dnd-html5-backend';
import { parseISO, isSameDay, format, areIntervalsOverlapping, startOfWeek, addDays, startOfYear, addMonths, isSameMonth, startOfDay, endOfDay, formatDate, isWithinInterval, differenceInDays, differenceInMilliseconds, differenceInMinutes, startOfMonth, endOfMonth, eachDayOfInterval, isToday, isSameWeek, isSameYear, endOfWeek, endOfYear, subDays, addWeeks, subWeeks, subMonths, addYears, subYears } from 'date-fns';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { cva } from 'class-variance-authority';
import { ChevronDown, ChevronUp, Check, List, Columns, Grid2x2, Grid3x3, CalendarRange, Plus, User, Calendar, Clock, CalendarX2, ChevronLeft, ChevronRight } from 'lucide-react';
import * as ScrollAreaPrimitive from '@radix-ui/react-scroll-area';
import { DayPicker } from 'react-day-picker';
import { Slot } from '@radix-ui/react-slot';
import * as AvatarPrimitive from '@radix-ui/react-avatar';
import * as SelectPrimitive from '@radix-ui/react-select';

// src/components/CalendarPlanner.tsx
var CalendarContext = createContext({});
var DEFAULT_WORKING_HOURS = {
  0: { from: 0, to: 0 },
  1: { from: 8, to: 17 },
  2: { from: 8, to: 17 },
  3: { from: 8, to: 17 },
  4: { from: 8, to: 17 },
  5: { from: 8, to: 17 },
  6: { from: 8, to: 12 }
};
var DEFAULT_VISIBLE_HOURS = { from: 7, to: 18 };
function CalendarProvider({
  children,
  users,
  events,
  initialDate,
  badgeVariant: initialBadgeVariant = "colored",
  initialWorkingHours = DEFAULT_WORKING_HOURS,
  initialVisibleHours = DEFAULT_VISIBLE_HOURS,
  onEventUpdate
}) {
  const [badgeVariant, setBadgeVariant] = useState(initialBadgeVariant);
  const [visibleHours, setVisibleHours] = useState(initialVisibleHours);
  const [workingHours, setWorkingHours] = useState(initialWorkingHours);
  const [selectedDate, setSelectedDateState] = useState(initialDate != null ? initialDate : /* @__PURE__ */ new Date());
  const [selectedUserId, setSelectedUserId] = useState("all");
  const [localEvents, setLocalEvents] = useState(events);
  const setSelectedDate = (date) => {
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
      onEventUpdate
    }),
    [
      selectedDate,
      selectedUserId,
      badgeVariant,
      users,
      visibleHours,
      workingHours,
      localEvents,
      onEventUpdate
    ]
  );
  return /* @__PURE__ */ jsx(CalendarContext.Provider, { value, children });
}
function useCalendar() {
  const context = useContext(CalendarContext);
  if (!context) throw new Error("useCalendar must be used within a CalendarProvider.");
  return context;
}
function CustomDragLayer() {
  const { isDragging } = useDragLayer((monitor) => ({
    isDragging: monitor.isDragging()
  }));
  if (!isDragging) return null;
  return null;
}
function DndProviderWrapper({ children }) {
  return /* @__PURE__ */ jsxs(DndProvider, { backend: HTML5Backend, children: [
    children,
    /* @__PURE__ */ jsx(CustomDragLayer, {})
  ] });
}
function YearViewDayCell({ date, events }) {
  const eventsForDate = events.filter((event) => isSameDay(parseISO(event.startDate), date));
  return /* @__PURE__ */ jsxs("div", { className: "flex h-6 items-center gap-1 rounded border p-1 text-xxs", children: [
    /* @__PURE__ */ jsx("span", { className: "inline-flex size-3 items-center justify-center rounded bg-muted text-[10px] font-semibold text-muted-foreground", children: date.getDate() }),
    eventsForDate.length > 0 && /* @__PURE__ */ jsx("span", { className: "h-1 w-1 rounded-full bg-primary" })
  ] });
}
function YearViewMonth({ month, events }) {
  const start = startOfMonth(month);
  const end = endOfMonth(month);
  const days = eachDayOfInterval({ start, end });
  const eventsInMonth = events.filter((event) => {
    const eventDate = parseISO(event.startDate);
    return isSameMonth(eventDate, month);
  });
  return /* @__PURE__ */ jsxs("div", { className: "rounded-lg border p-2", children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-2 text-sm font-semibold", children: [
      format(month, "MMMM yyyy"),
      " (",
      eventsInMonth.length,
      ")"
    ] }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-7 gap-1", children: days.map((day) => /* @__PURE__ */ jsx(YearViewDayCell, { date: day, events: eventsInMonth }, day.toISOString())) })
  ] });
}
function CalendarYearView({ allEvents }) {
  const { selectedDate } = useCalendar();
  const months = useMemo(() => {
    const yearStart = startOfYear(selectedDate);
    return Array.from({ length: 12 }, (_, i) => addMonths(yearStart, i));
  }, [selectedDate]);
  return /* @__PURE__ */ jsx("div", { className: "p-4", children: /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: months.map((month) => /* @__PURE__ */ jsx(YearViewMonth, { month, events: allEvents }, month.toString())) }) });
}
function cn(...inputs) {
  return twMerge(clsx(inputs));
}
function EventBullet({ color, className }) {
  const colorClass = color === "blue" ? "bg-blue-600" : color === "green" ? "bg-green-600" : color === "red" ? "bg-red-600" : color === "yellow" ? "bg-yellow-600" : color === "purple" ? "bg-purple-600" : color === "orange" ? "bg-orange-600" : "bg-neutral-600";
  return /* @__PURE__ */ jsx("span", { className: cn("inline-block size-1.5 rounded-full", colorClass, className) });
}

// src/hooks/useUpdateEvent.ts
function useUpdateEvent() {
  const { setLocalEvents, onEventUpdate } = useCalendar();
  const updateEvent = (event) => {
    const newEvent = {
      ...event,
      startDate: new Date(event.startDate).toISOString(),
      endDate: new Date(event.endDate).toISOString()
    };
    setLocalEvents((prev) => {
      const index = prev.findIndex((e) => e.id === event.id);
      if (index === -1) return prev;
      const next = [...prev.slice(0, index), newEvent, ...prev.slice(index + 1)];
      return next;
    });
    onEventUpdate == null ? void 0 : onEventUpdate(newEvent);
  };
  return { updateEvent };
}
var ItemTypes = {
  EVENT: "event"
};
function DraggableEvent({ event, children }) {
  const ref = useRef(null);
  const [{ isDragging }, drag, preview] = useDrag(() => ({
    type: ItemTypes.EVENT,
    item: () => {
      var _a, _b;
      const width = ((_a = ref.current) == null ? void 0 : _a.offsetWidth) || 0;
      const height = ((_b = ref.current) == null ? void 0 : _b.offsetHeight) || 0;
      return { event, children, width, height };
    },
    collect: (monitor) => ({ isDragging: monitor.isDragging() })
  }));
  useEffect(() => {
    preview(getEmptyImage(), { captureDraggingState: true });
  }, [preview]);
  drag(ref);
  return /* @__PURE__ */ jsx("div", { ref, className: cn(isDragging && "opacity-40"), children });
}
function DroppableDayCell({ cell, children }) {
  const { updateEvent } = useUpdateEvent();
  const [{ isOver, canDrop }, drop] = useDrop(
    () => ({
      accept: ItemTypes.EVENT,
      drop: (item) => {
        const droppedEvent = item.event;
        const eventStartDate = parseISO(droppedEvent.startDate);
        const eventEndDate = parseISO(droppedEvent.endDate);
        const eventDurationMs = differenceInMilliseconds(eventEndDate, eventStartDate);
        const newStartDate = new Date(cell.date);
        newStartDate.setHours(
          eventStartDate.getHours(),
          eventStartDate.getMinutes(),
          eventStartDate.getSeconds(),
          eventStartDate.getMilliseconds()
        );
        const newEndDate = new Date(newStartDate.getTime() + eventDurationMs);
        updateEvent({
          ...droppedEvent,
          startDate: newStartDate.toISOString(),
          endDate: newEndDate.toISOString()
        });
        return { moved: true };
      },
      collect: (monitor) => ({
        isOver: monitor.isOver(),
        canDrop: monitor.canDrop()
      })
    }),
    [cell.date, updateEvent]
  );
  return /* @__PURE__ */ jsx("div", { ref: drop, className: cn(isOver && canDrop && "bg-accent/50"), children });
}
var eventBadgeVariants = cva(
  "mx-1 flex size-auto h-6.5 select-none items-center justify-between gap-1.5 truncate whitespace-nowrap rounded-md border px-2 text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
  {
    variants: {
      color: {
        blue: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300 [&_.event-dot]:fill-blue-600",
        green: "border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-300 [&_.event-dot]:fill-green-600",
        red: "border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300 [&_.event-dot]:fill-red-600",
        yellow: "border-yellow-200 bg-yellow-50 text-yellow-700 dark:border-yellow-800 dark:bg-yellow-950 dark:text-yellow-300 [&_.event-dot]:fill-yellow-600",
        purple: "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-800 dark:bg-purple-950 dark:text-purple-300 [&_.event-dot]:fill-purple-600",
        orange: "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-800 dark:bg-orange-950 dark:text-orange-300 [&_.event-dot]:fill-orange-600",
        gray: "border-neutral-200 bg-neutral-50 text-neutral-900 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 [&_.event-dot]:fill-neutral-600",
        "blue-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-blue-600",
        "green-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-green-600",
        "red-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-red-600",
        "yellow-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-yellow-600",
        "purple-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-purple-600",
        "orange-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-orange-600",
        "gray-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-neutral-600"
      },
      multiDayPosition: {
        first: "relative z-10 mr-0 w-[calc(100%_-_3px)] rounded-r-none border-r-0 [&>span]:mr-2.5",
        middle: "relative z-10 mx-0 w-[calc(100%_+_1px)] rounded-none border-x-0",
        last: "ml-0 rounded-l-none border-l-0",
        none: ""
      }
    },
    defaultVariants: { color: "blue-dot" }
  }
);
function MonthEventBadge({ event, cellDate, eventCurrentDay, eventTotalDays, className, position: propPosition }) {
  const { badgeVariant } = useCalendar();
  const itemStart = startOfDay(parseISO(event.startDate));
  const itemEnd = endOfDay(parseISO(event.endDate));
  if (cellDate < itemStart || cellDate > itemEnd) return null;
  let position;
  if (propPosition) {
    position = propPosition;
  } else if (eventCurrentDay && eventTotalDays) {
    position = "none";
  } else if (isSameDay(itemStart, itemEnd)) {
    position = "none";
  } else if (isSameDay(cellDate, itemStart)) {
    position = "first";
  } else if (isSameDay(cellDate, itemEnd)) {
    position = "last";
  } else {
    position = "middle";
  }
  const renderBadgeText = ["first", "none"].includes(position);
  const color = badgeVariant === "dot" ? `${event.color}-dot` : event.color;
  const eventBadgeClasses = cn(eventBadgeVariants({ color, multiDayPosition: position, className }));
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (e.currentTarget instanceof HTMLElement) e.currentTarget.click();
    }
  };
  return /* @__PURE__ */ jsx(DraggableEvent, { event, children: /* @__PURE__ */ jsxs("div", { role: "button", tabIndex: 0, className: eventBadgeClasses, onKeyDown: handleKeyDown, children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 truncate", children: [
      !["middle", "last"].includes(position) && ["mixed", "dot"].includes(badgeVariant) && /* @__PURE__ */ jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", className: "event-dot shrink-0", children: /* @__PURE__ */ jsx("circle", { cx: "4", cy: "4", r: "4" }) }),
      renderBadgeText && /* @__PURE__ */ jsxs("p", { className: "flex-1 truncate font-semibold", children: [
        eventCurrentDay && /* @__PURE__ */ jsxs("span", { className: "text-xs", children: [
          "Day ",
          eventCurrentDay,
          " of ",
          eventTotalDays,
          " \u2022 ",
          ""
        ] }),
        event.title
      ] })
    ] }),
    renderBadgeText && /* @__PURE__ */ jsx("span", { children: format(new Date(event.startDate), "h:mm a") })
  ] }) });
}
function rangeText(view, date) {
  const formatString = "MMM d, yyyy";
  let start;
  let end;
  switch (view) {
    case "agenda":
      start = startOfMonth(date);
      end = endOfMonth(date);
      break;
    case "year":
      start = startOfYear(date);
      end = endOfYear(date);
      break;
    case "month":
      start = startOfMonth(date);
      end = endOfMonth(date);
      break;
    case "week":
      start = startOfWeek(date);
      end = endOfWeek(date);
      break;
    case "day":
      return format(date, formatString);
    default:
      return "Error while formatting ";
  }
  return `${format(start, formatString)} - ${format(end, formatString)}`;
}
function navigateDate(date, view, direction) {
  const operations = {
    agenda: direction === "next" ? addMonths : subMonths,
    year: direction === "next" ? addYears : subYears,
    month: direction === "next" ? addMonths : subMonths,
    week: direction === "next" ? addWeeks : subWeeks,
    day: direction === "next" ? addDays : subDays
  };
  return operations[view](date, 1);
}
function getEventsCount(events, date, view) {
  const compareFns = {
    agenda: isSameMonth,
    year: isSameYear,
    day: isSameDay,
    week: isSameWeek,
    month: isSameMonth
  };
  return events.filter((event) => compareFns[view](new Date(event.startDate), date)).length;
}
function getCurrentEvents(events) {
  const now = /* @__PURE__ */ new Date();
  return events.filter((event) => isWithinInterval(now, { start: parseISO(event.startDate), end: parseISO(event.endDate) })) || null;
}
function groupEvents(dayEvents) {
  const sortedEvents = dayEvents.sort((a, b) => parseISO(a.startDate).getTime() - parseISO(b.startDate).getTime());
  const groups = [];
  for (const event of sortedEvents) {
    const eventStart = parseISO(event.startDate);
    let placed = false;
    for (const group of groups) {
      const lastEventInGroup = group[group.length - 1];
      const lastEventEnd = parseISO(lastEventInGroup.endDate);
      if (eventStart >= lastEventEnd) {
        group.push(event);
        placed = true;
        break;
      }
    }
    if (!placed) groups.push([event]);
  }
  return groups;
}
function getEventBlockStyle(event, day, groupIndex, groupSize, visibleHoursRange) {
  const startDate = parseISO(event.startDate);
  const dayStart = new Date(day.setHours(0, 0, 0, 0));
  const eventStart = startDate < dayStart ? dayStart : startDate;
  const startMinutes = differenceInMinutes(eventStart, dayStart);
  let top;
  if (visibleHoursRange) {
    const visibleStartMinutes = visibleHoursRange.from * 60;
    const visibleEndMinutes = visibleHoursRange.to * 60;
    const visibleRangeMinutes = visibleEndMinutes - visibleStartMinutes;
    top = (startMinutes - visibleStartMinutes) / visibleRangeMinutes * 100;
  } else {
    top = startMinutes / 1440 * 100;
  }
  const width = 100 / groupSize;
  const left = groupIndex * width;
  return { top: `${top}%`, width: `${width}%`, left: `${left}%` };
}
function isWorkingHour(day, hour, workingHours) {
  const dayIndex = day.getDay();
  const dayHours = workingHours[dayIndex];
  return hour >= dayHours.from && hour < dayHours.to;
}
function getVisibleHours(visibleHours, singleDayEvents) {
  let earliestEventHour = visibleHours.from;
  let latestEventHour = visibleHours.to;
  singleDayEvents.forEach((event) => {
    const startHour = parseISO(event.startDate).getHours();
    const endTime = parseISO(event.endDate);
    const endHour = endTime.getHours() + (endTime.getMinutes() > 0 ? 1 : 0);
    if (startHour < earliestEventHour) earliestEventHour = startHour;
    if (endHour > latestEventHour) latestEventHour = endHour;
  });
  latestEventHour = Math.min(latestEventHour, 24);
  const hours = Array.from({ length: latestEventHour - earliestEventHour }, (_, i) => i + earliestEventHour);
  return { hours, earliestEventHour, latestEventHour };
}
function getCalendarCells(selectedDate) {
  const currentYear = selectedDate.getFullYear();
  const currentMonth = selectedDate.getMonth();
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayOfMonth = getFirstDayOfMonth(currentYear, currentMonth);
  const daysInPrevMonth = getDaysInMonth(currentYear, currentMonth - 1);
  const totalDays = firstDayOfMonth + daysInMonth;
  const prevMonthCells = Array.from({ length: firstDayOfMonth }, (_, i) => ({
    day: daysInPrevMonth - firstDayOfMonth + i + 1,
    currentMonth: false,
    date: new Date(currentYear, currentMonth - 1, daysInPrevMonth - firstDayOfMonth + i + 1)
  }));
  const currentMonthCells = Array.from({ length: daysInMonth }, (_, i) => ({
    day: i + 1,
    currentMonth: true,
    date: new Date(currentYear, currentMonth, i + 1)
  }));
  const nextMonthCells = Array.from({ length: (7 - totalDays % 7) % 7 }, (_, i) => ({
    day: i + 1,
    currentMonth: false,
    date: new Date(currentYear, currentMonth + 1, i + 1)
  }));
  return [...prevMonthCells, ...currentMonthCells, ...nextMonthCells];
}
function calculateMonthEventPositions(multiDayEvents, singleDayEvents, selectedDate) {
  const monthStart = startOfMonth(selectedDate);
  const monthEnd = endOfMonth(selectedDate);
  const eventPositions = {};
  const occupiedPositions = {};
  eachDayOfInterval({ start: monthStart, end: monthEnd }).forEach((day) => {
    occupiedPositions[day.toISOString()] = [false, false, false];
  });
  const sortedEvents = [
    ...multiDayEvents.sort((a, b) => {
      const aDuration = differenceInDays(parseISO(a.endDate), parseISO(a.startDate));
      const bDuration = differenceInDays(parseISO(b.endDate), parseISO(b.startDate));
      return bDuration - aDuration || parseISO(a.startDate).getTime() - parseISO(b.startDate).getTime();
    }),
    ...singleDayEvents.sort((a, b) => parseISO(a.startDate).getTime() - parseISO(b.startDate).getTime())
  ];
  sortedEvents.forEach((event) => {
    const eventStart = parseISO(event.startDate);
    const eventEnd = parseISO(event.endDate);
    const eventDays = eachDayOfInterval({
      start: eventStart < monthStart ? monthStart : eventStart,
      end: eventEnd > monthEnd ? monthEnd : eventEnd
    });
    let position = -1;
    for (let i = 0; i < 3; i++) {
      if (eventDays.every((day) => {
        const dayPositions = occupiedPositions[startOfDay(day).toISOString()];
        return dayPositions && !dayPositions[i];
      })) {
        position = i;
        break;
      }
    }
    if (position !== -1) {
      eventDays.forEach((day) => {
        const dayKey = startOfDay(day).toISOString();
        occupiedPositions[dayKey][position] = true;
      });
      eventPositions[event.id] = position;
    }
  });
  return eventPositions;
}
function getMonthCellEvents(date, events, eventPositions) {
  const eventsForDate = events.filter((event) => {
    const eventStart = parseISO(event.startDate);
    const eventEnd = parseISO(event.endDate);
    return date >= eventStart && date <= eventEnd || isSameDay(date, eventStart) || isSameDay(date, eventEnd);
  });
  return eventsForDate.map((event) => {
    var _a;
    return {
      ...event,
      position: (_a = eventPositions[event.id]) != null ? _a : -1,
      isMultiDay: event.startDate !== event.endDate
    };
  }).sort((a, b) => {
    if (a.isMultiDay && !b.isMultiDay) return -1;
    if (!a.isMultiDay && b.isMultiDay) return 1;
    return a.position - b.position;
  });
}
var MAX_VISIBLE_EVENTS = 3;
function DayCell({ cell, events, eventPositions }) {
  const { day, currentMonth, date } = cell;
  const cellEvents = useMemo(() => getMonthCellEvents(date, events, eventPositions), [date, events, eventPositions]);
  const isSunday = date.getDay() === 0;
  return /* @__PURE__ */ jsx(DroppableDayCell, { cell, children: /* @__PURE__ */ jsxs("div", { className: cn("flex h-full flex-col gap-1 border-l border-t py-1.5 lg:py-2", isSunday && "border-l-0"), children: [
    /* @__PURE__ */ jsx(
      "span",
      {
        className: cn(
          "h-6 px-1 text-xs font-semibold lg:px-2",
          !currentMonth && "opacity-20",
          isToday(date) && "flex w-6 translate-x-1 items-center justify-center rounded-full bg-primary px-0 font-bold text-primary-foreground"
        ),
        children: day
      }
    ),
    /* @__PURE__ */ jsx("div", { className: cn("flex h-6 gap-1 px-2 lg:h-[94px] lg:flex-col lg:gap-2 lg:px-0", !currentMonth && "opacity-50"), children: [0, 1, 2].map((position) => {
      const event = cellEvents.find((e) => e.position === position);
      const eventKey = event ? `event-${event.id}-${position}` : `empty-${position}`;
      return /* @__PURE__ */ jsx("div", { className: "lg:flex-1", children: event && /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(EventBullet, { className: "lg:hidden", color: event.color }),
        /* @__PURE__ */ jsx(MonthEventBadge, { className: "hidden lg:flex", event, cellDate: startOfDay(date) })
      ] }) }, eventKey);
    }) }),
    cellEvents.length > MAX_VISIBLE_EVENTS && /* @__PURE__ */ jsxs("p", { className: cn("h-4.5 px-1.5 text-xs font-semibold text-muted-foreground", !currentMonth && "opacity-50"), children: [
      /* @__PURE__ */ jsxs("span", { className: "sm:hidden", children: [
        "+",
        cellEvents.length - MAX_VISIBLE_EVENTS
      ] }),
      /* @__PURE__ */ jsxs("span", { className: "hidden sm:inline", children: [
        " ",
        cellEvents.length - MAX_VISIBLE_EVENTS,
        " more..."
      ] })
    ] })
  ] }) });
}
var WEEK_DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function CalendarMonthView({ singleDayEvents, multiDayEvents }) {
  const { selectedDate } = useCalendar();
  const allEvents = [...multiDayEvents, ...singleDayEvents];
  const cells = useMemo(() => getCalendarCells(selectedDate), [selectedDate]);
  const eventPositions = useMemo(
    () => calculateMonthEventPositions(multiDayEvents, singleDayEvents, selectedDate),
    [multiDayEvents, singleDayEvents, selectedDate]
  );
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-7 divide-x", children: WEEK_DAYS.map((day) => /* @__PURE__ */ jsx("div", { className: "flex items-center justify-center py-2", children: /* @__PURE__ */ jsx("span", { className: "text-xs font-medium text-muted-foreground", children: day }) }, day)) }),
    /* @__PURE__ */ jsx("div", { className: "grid grid-cols-7 overflow-hidden", children: cells.map((cell) => /* @__PURE__ */ jsx(DayCell, { cell, events: allEvents, eventPositions }, cell.date.toISOString())) })
  ] });
}
var ScrollArea = React5.forwardRef(
  ({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(ScrollAreaPrimitive.Root, { ref, className: cn("relative overflow-hidden", className), ...props, children: [
    /* @__PURE__ */ jsx(ScrollAreaPrimitive.Viewport, { className: "size-full rounded-[inherit]", children }),
    /* @__PURE__ */ jsx(ScrollBar, {}),
    /* @__PURE__ */ jsx(ScrollAreaPrimitive.Corner, {})
  ] })
);
ScrollArea.displayName = ScrollAreaPrimitive.Root.displayName;
var ScrollBar = React5.forwardRef(({ className, orientation = "vertical", ...props }, ref) => /* @__PURE__ */ jsx(
  ScrollAreaPrimitive.ScrollAreaScrollbar,
  {
    ref,
    orientation,
    className: cn(
      "flex touch-none select-none transition-colors",
      orientation === "vertical" && "h-full w-2.5 border-l border-l-transparent p-[1px]",
      orientation === "horizontal" && "h-2.5 flex-col border-t border-t-transparent p-[1px]",
      className
    ),
    ...props,
    children: /* @__PURE__ */ jsx(ScrollAreaPrimitive.ScrollAreaThumb, { className: "relative flex-1 rounded-full bg-border" })
  }
));
ScrollBar.displayName = ScrollAreaPrimitive.ScrollAreaScrollbar.displayName;
function CalendarAgendaView({ singleDayEvents, multiDayEvents }) {
  const { selectedDate } = useCalendar();
  const eventsByDay = useMemo(() => {
    const allDates = /* @__PURE__ */ new Map();
    singleDayEvents.forEach((event) => {
      var _a;
      const eventDate = parseISO(event.startDate);
      if (!isSameMonth(eventDate, selectedDate)) return;
      const dateKey = format(eventDate, "yyyy-MM-dd");
      if (!allDates.has(dateKey)) {
        allDates.set(dateKey, { date: startOfDay(eventDate), events: [], multiDayEvents: [] });
      }
      (_a = allDates.get(dateKey)) == null ? void 0 : _a.events.push(event);
    });
    multiDayEvents.forEach((event) => {
      var _a;
      const eventStart = parseISO(event.startDate);
      const eventEnd = parseISO(event.endDate);
      let currentDate = startOfDay(eventStart);
      const lastDate = endOfDay(eventEnd);
      while (currentDate <= lastDate) {
        if (isSameMonth(currentDate, selectedDate)) {
          const dateKey = format(currentDate, "yyyy-MM-dd");
          if (!allDates.has(dateKey)) {
            allDates.set(dateKey, { date: new Date(currentDate), events: [], multiDayEvents: [] });
          }
          (_a = allDates.get(dateKey)) == null ? void 0 : _a.multiDayEvents.push(event);
        }
        currentDate = new Date(currentDate.setDate(currentDate.getDate() + 1));
      }
    });
    return Array.from(allDates.values()).sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [singleDayEvents, multiDayEvents, selectedDate]);
  const hasAnyEvents = singleDayEvents.length > 0 || multiDayEvents.length > 0;
  return /* @__PURE__ */ jsx("div", { className: "h-[800px]", children: /* @__PURE__ */ jsx(ScrollArea, { className: "h-full", type: "always", children: /* @__PURE__ */ jsxs("div", { className: "space-y-6 p-4", children: [
    eventsByDay.map((dayGroup) => /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
      /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold", children: format(dayGroup.date, "EEEE, MMM d") }),
      /* @__PURE__ */ jsxs("div", { className: "space-y-2", children: [
        dayGroup.multiDayEvents.map((ev) => /* @__PURE__ */ jsx("div", { className: "rounded-md border p-2 text-sm", children: ev.title }, `m-${ev.id}`)),
        dayGroup.events.map((ev) => /* @__PURE__ */ jsx("div", { className: "rounded-md border p-2 text-sm", children: ev.title }, ev.id))
      ] })
    ] }, format(dayGroup.date, "yyyy-MM-dd"))),
    !hasAnyEvents && /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-center gap-2 py-20 text-muted-foreground", children: [
      /* @__PURE__ */ jsx(CalendarX2, { className: "size-10" }),
      /* @__PURE__ */ jsx("p", { className: "text-sm md:text-base", children: "No events scheduled for the selected month" })
    ] })
  ] }) }) });
}
var buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
        outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline"
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 rounded-md px-3 text-xs",
        lg: "h-10 rounded-md px-8",
        icon: "size-9"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "default"
    }
  }
);
var Button = React5.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ jsx(Comp, { className: cn(buttonVariants({ variant, size, className })), ref, ...props });
});
Button.displayName = "Button";
function SingleCalendar({ className, classNames, showOutsideDays = true, selected, ...props }) {
  const [currentMonth, setCurrentMonth] = React5.useState(selected instanceof Date ? selected : void 0);
  return /* @__PURE__ */ jsx(
    DayPicker,
    {
      selected,
      showOutsideDays,
      month: currentMonth,
      onMonthChange: setCurrentMonth,
      className: cn("p-3", className),
      classNames: {
        months: "flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0",
        month: "space-y-4",
        caption: "flex justify-center pt-1 relative items-center",
        caption_label: "text-sm font-medium",
        nav: "space-x-1 flex items-center",
        nav_button: cn(buttonVariants({ variant: "outline" }), "h-7 w-7 bg-transparent p-0 opacity-50 hover:opacity-100"),
        nav_button_previous: "absolute left-1",
        nav_button_next: "absolute right-1",
        table: "w-full border-collapse space-y-1",
        head_row: "flex",
        head_cell: "text-muted-foreground rounded-md w-8 font-normal text-[0.8rem]",
        row: "flex w-full mt-2",
        cell: cn(
          "relative p-0 text-center text-sm focus-within:relative focus-within:z-20 [&:has([aria-selected])]:bg-accent [&:has([aria-selected].day-outside)]:bg-accent/50 [&:has([aria-selected].day-range-end)]:rounded-r-md",
          "[&:has([aria-selected])]:rounded-md"
        ),
        day: cn(buttonVariants({ variant: "ghost" }), "h-8 w-8 p-0 font-normal aria-selected:opacity-100"),
        day_range_start: "day-range-start",
        day_range_end: "day-range-end",
        day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
        day_today: "bg-accent text-accent-foreground",
        day_outside: "day-outside text-muted-foreground aria-selected:bg-accent/50 aria-selected:text-muted-foreground",
        day_disabled: "text-muted-foreground opacity-50",
        day_range_middle: "aria-selected:bg-accent aria-selected:text-accent-foreground",
        day_hidden: "invisible",
        ...classNames
      },
      components: {
        IconLeft: ({ className: className2, ...props2 }) => /* @__PURE__ */ jsx(ChevronLeft, { className: cn("h-4 w-4", className2), ...props2 }),
        IconRight: ({ className: className2, ...props2 }) => /* @__PURE__ */ jsx(ChevronRight, { className: cn("h-4 w-4", className2), ...props2 })
      },
      ...props
    }
  );
}
SingleCalendar.displayName = "Calendar";
var calendarWeekEventCardVariants = cva(
  "flex select-none flex-col gap-0.5 truncate whitespace-nowrap rounded-md border px-2 py-1.5 text-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
  {
    variants: {
      color: {
        blue: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-300 [&_.event-dot]:fill-blue-600",
        green: "border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-300 [&_.event-dot]:fill-green-600",
        red: "border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300 [&_.event-dot]:fill-red-600",
        yellow: "border-yellow-200 bg-yellow-50 text-yellow-700 dark:border-yellow-800 dark:bg-yellow-950 dark:text-yellow-300 [&_.event-dot]:fill-yellow-600",
        purple: "border-purple-200 bg-purple-50 text-purple-700 dark:border-purple-800 dark:bg-purple-950 dark:text-purple-300 [&_.event-dot]:fill-purple-600",
        orange: "border-orange-200 bg-orange-50 text-orange-700 dark:border-orange-800 dark:bg-orange-950 dark:text-orange-300 [&_.event-dot]:fill-orange-600",
        gray: "border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 [&_.event-dot]:fill-neutral-600",
        "blue-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-blue-600",
        "green-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-green-600",
        "red-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-red-600",
        "orange-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-orange-600",
        "purple-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-purple-600",
        "yellow-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-yellow-600",
        "gray-dot": "bg-neutral-50 dark:bg-neutral-900 [&_.event-dot]:fill-neutral-600"
      }
    },
    defaultVariants: { color: "blue-dot" }
  }
);
function EventBlock({ event, className }) {
  const { badgeVariant } = useCalendar();
  const start = parseISO(event.startDate);
  const end = parseISO(event.endDate);
  const durationInMinutes = differenceInMinutes(end, start);
  const heightInPixels = durationInMinutes / 60 * 96 - 8;
  const color = badgeVariant === "dot" ? `${event.color}-dot` : event.color;
  const calendarWeekEventCardClasses = cn(
    calendarWeekEventCardVariants({ color, className }),
    durationInMinutes < 35 && "py-0 justify-center"
  );
  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (e.currentTarget instanceof HTMLElement) e.currentTarget.click();
    }
  };
  return /* @__PURE__ */ jsx(DraggableEvent, { event, children: /* @__PURE__ */ jsxs("div", { role: "button", tabIndex: 0, className: calendarWeekEventCardClasses, style: { height: `${heightInPixels}px` }, onKeyDown: handleKeyDown, children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 truncate", children: [
      ["mixed", "dot"].includes(badgeVariant) && /* @__PURE__ */ jsx("svg", { width: "8", height: "8", viewBox: "0 0 8 8", className: "event-dot shrink-0", children: /* @__PURE__ */ jsx("circle", { cx: "4", cy: "4", r: "4" }) }),
      /* @__PURE__ */ jsx("p", { className: "truncate font-semibold", children: event.title })
    ] }),
    durationInMinutes > 25 && /* @__PURE__ */ jsxs("p", { children: [
      format(start, "h:mm a"),
      " - ",
      format(end, "h:mm a")
    ] })
  ] }) });
}
function DroppableTimeBlock({ date, hour, minute, children }) {
  const { updateEvent } = useUpdateEvent();
  const [{ isOver, canDrop }, drop] = useDrop(
    () => ({
      accept: ItemTypes.EVENT,
      drop: (item) => {
        const droppedEvent = item.event;
        const eventStartDate = parseISO(droppedEvent.startDate);
        const eventEndDate = parseISO(droppedEvent.endDate);
        const eventDurationMs = differenceInMilliseconds(eventEndDate, eventStartDate);
        const newStartDate = new Date(date);
        newStartDate.setHours(hour, minute, 0, 0);
        const newEndDate = new Date(newStartDate.getTime() + eventDurationMs);
        updateEvent({
          ...droppedEvent,
          startDate: newStartDate.toISOString(),
          endDate: newEndDate.toISOString()
        });
        return { moved: true };
      },
      collect: (monitor) => ({
        isOver: monitor.isOver(),
        canDrop: monitor.canDrop()
      })
    }),
    [date, hour, minute, updateEvent]
  );
  return /* @__PURE__ */ jsx("div", { ref: drop, className: cn("h-[24px]", isOver && canDrop && "bg-accent/50"), children });
}
function CalendarTimeline({ firstVisibleHour, lastVisibleHour }) {
  const timelineRef = useRef(null);
  useEffect(() => {
    const updateTimelinePosition = () => {
      const now = /* @__PURE__ */ new Date();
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
    const intervalId = setInterval(updateTimelinePosition, 6e4);
    return () => clearInterval(intervalId);
  }, [firstVisibleHour, lastVisibleHour]);
  return /* @__PURE__ */ jsx("div", { ref: timelineRef, className: "pointer-events-none absolute left-0 right-0 top-0 z-10 border-b border-red-500" });
}
function DayViewMultiDayEventsRow({ selectedDate, multiDayEvents }) {
  const dayEvents = multiDayEvents.filter((event) => {
    const startDate = parseISO(event.startDate);
    const endDate = parseISO(event.endDate);
    return selectedDate >= startDate && selectedDate <= endDate;
  });
  return /* @__PURE__ */ jsx("div", { className: "flex gap-1 border-b p-1.5", children: dayEvents.map((event) => {
    const totalDays = differenceInDays(parseISO(event.endDate), parseISO(event.startDate)) + 1;
    const currentDay = differenceInDays(selectedDate, parseISO(event.startDate)) + 1;
    return /* @__PURE__ */ jsx(MonthEventBadge, { event, cellDate: selectedDate, eventCurrentDay: currentDay, eventTotalDays: totalDays }, event.id);
  }) });
}
function CalendarDayView({ singleDayEvents, multiDayEvents }) {
  const { selectedDate, setSelectedDate, users, visibleHours, workingHours } = useCalendar();
  const { hours, earliestEventHour, latestEventHour } = getVisibleHours(visibleHours, singleDayEvents);
  const currentEvents = getCurrentEvents(singleDayEvents);
  const dayEvents = singleDayEvents.filter((event) => {
    const eventDate = parseISO(event.startDate);
    return eventDate.getDate() === selectedDate.getDate() && eventDate.getMonth() === selectedDate.getMonth() && eventDate.getFullYear() === selectedDate.getFullYear();
  });
  const groupedEvents = groupEvents(dayEvents);
  return /* @__PURE__ */ jsxs("div", { className: "flex", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(DayViewMultiDayEventsRow, { selectedDate, multiDayEvents }),
        /* @__PURE__ */ jsxs("div", { className: "relative z-20 flex border-b", children: [
          /* @__PURE__ */ jsx("div", { className: "w-18" }),
          /* @__PURE__ */ jsxs("span", { className: "flex-1 border-l py-2 text-center text-xs font-medium text-muted-foreground", children: [
            format(selectedDate, "EE"),
            " ",
            /* @__PURE__ */ jsx("span", { className: "font-semibold text-foreground", children: format(selectedDate, "d") })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx(ScrollArea, { className: "h-[800px]", type: "always", children: /* @__PURE__ */ jsxs("div", { className: "flex", children: [
        /* @__PURE__ */ jsx("div", { className: "relative w-18", children: hours.map((hour, index) => /* @__PURE__ */ jsx("div", { className: "relative", style: { height: "96px" }, children: /* @__PURE__ */ jsx("div", { className: "absolute -top-3 right-2 flex h-6 items-center", children: index !== 0 && /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: format((/* @__PURE__ */ new Date()).setHours(hour, 0, 0, 0), "hh a") }) }) }, hour)) }),
        /* @__PURE__ */ jsxs("div", { className: "relative flex-1 border-l", children: [
          /* @__PURE__ */ jsxs("div", { className: "relative", children: [
            hours.map((hour, index) => {
              const isDisabled = !isWorkingHour(selectedDate, hour, workingHours);
              return /* @__PURE__ */ jsxs("div", { className: cn("relative", isDisabled && "bg-calendar-disabled-hour"), style: { height: "96px" }, children: [
                index !== 0 && /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-x-0 top-0 border-b" }),
                /* @__PURE__ */ jsx(DroppableTimeBlock, { date: selectedDate, hour, minute: 0, children: /* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 top-0 h-[24px] cursor-pointer transition-colors hover:bg-accent" }) }),
                /* @__PURE__ */ jsx(DroppableTimeBlock, { date: selectedDate, hour, minute: 15, children: /* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 top-[24px] h-[24px] cursor-pointer transition-colors hover:bg-accent" }) }),
                /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-x-0 top-1/2 border-b border-dashed" }),
                /* @__PURE__ */ jsx(DroppableTimeBlock, { date: selectedDate, hour, minute: 30, children: /* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 top-[48px] h-[24px] cursor-pointer transition-colors hover:bg-accent" }) }),
                /* @__PURE__ */ jsx(DroppableTimeBlock, { date: selectedDate, hour, minute: 45, children: /* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 top-[72px] h-[24px] cursor-pointer transition-colors hover:bg-accent" }) })
              ] }, hour);
            }),
            groupedEvents.map(
              (group, groupIndex) => group.map((event) => {
                let style = getEventBlockStyle(event, selectedDate, groupIndex, groupedEvents.length, {
                  from: earliestEventHour,
                  to: latestEventHour
                });
                const hasOverlap = groupedEvents.some(
                  (otherGroup, otherIndex) => otherIndex !== groupIndex && otherGroup.some(
                    (otherEvent) => areIntervalsOverlapping(
                      { start: parseISO(event.startDate), end: parseISO(event.endDate) },
                      { start: parseISO(otherEvent.startDate), end: parseISO(otherEvent.endDate) }
                    )
                  )
                );
                if (!hasOverlap) style = { ...style, width: "100%", left: "0%" };
                return /* @__PURE__ */ jsx("div", { className: "absolute p-1", style, children: /* @__PURE__ */ jsx(EventBlock, { event }) }, event.id);
              })
            )
          ] }),
          /* @__PURE__ */ jsx(CalendarTimeline, { firstVisibleHour: earliestEventHour, lastVisibleHour: latestEventHour })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hidden w-64 divide-y border-l md:block", children: [
      /* @__PURE__ */ jsx(SingleCalendar, { className: "mx-auto w-fit", mode: "single", selected: selectedDate, onSelect: setSelectedDate, initialFocus: true }),
      /* @__PURE__ */ jsxs("div", { className: "flex-1 space-y-3", children: [
        currentEvents.length > 0 ? /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2 px-4 pt-4", children: [
          /* @__PURE__ */ jsxs("span", { className: "relative mt-[5px] flex size-2.5", children: [
            /* @__PURE__ */ jsx("span", { className: "absolute inline-flex size-full animate-ping rounded-full bg-green-400 opacity-75" }),
            /* @__PURE__ */ jsx("span", { className: "relative inline-flex size-2.5 rounded-full bg-green-600" })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold text-foreground", children: "Happening now" })
        ] }) : /* @__PURE__ */ jsx("p", { className: "p-4 text-center text-sm italic text-muted-foreground", children: "No appointments or consultations at the moment" }),
        currentEvents.length > 0 && /* @__PURE__ */ jsx(ScrollArea, { className: "h-[422px] px-4", type: "always", children: /* @__PURE__ */ jsx("div", { className: "space-y-6 pb-4", children: currentEvents.map((event) => {
          const user = users.find((user2) => user2.id === event.user.id);
          return /* @__PURE__ */ jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsx("p", { className: "line-clamp-2 text-sm font-semibold", children: event.title }),
            user && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
              /* @__PURE__ */ jsx(User, { className: "size-3.5" }),
              /* @__PURE__ */ jsx("span", { className: "text-sm", children: user.name })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
              /* @__PURE__ */ jsx(Calendar, { className: "size-3.5" }),
              /* @__PURE__ */ jsx("span", { className: "text-sm", children: format(/* @__PURE__ */ new Date(), "MMM d, yyyy") })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1.5 text-muted-foreground", children: [
              /* @__PURE__ */ jsx(Clock, { className: "size-3.5" }),
              /* @__PURE__ */ jsxs("span", { className: "text-sm", children: [
                format(parseISO(event.startDate), "h:mm a"),
                " - ",
                format(parseISO(event.endDate), "h:mm a")
              ] })
            ] })
          ] }, event.id);
        }) }) })
      ] })
    ] })
  ] });
}
function WeekViewMultiDayEventsRow({ selectedDate, multiDayEvents }) {
  const weekStart = startOfWeek(selectedDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  const eventSpans = multiDayEvents.map((event) => {
    const start = parseISO(event.startDate);
    const end = parseISO(event.endDate);
    const span = [];
    weekDays.forEach((day) => {
      if (day >= start && day <= end) {
        let position = "middle";
        if (day.getTime() === start.setHours(0, 0, 0, 0)) position = "first";
        if (day.getTime() === end.setHours(0, 0, 0, 0)) position = "last";
        if (start.getTime() === end.getTime()) position = "none";
        span.push({ day, position });
      }
    });
    return { event, span };
  });
  return /* @__PURE__ */ jsx("div", { className: "flex flex-col gap-1 border-b p-1.5", children: eventSpans.map(({ event, span }) => /* @__PURE__ */ jsx("div", { className: "grid grid-cols-7 gap-1", children: span.map(({ day, position }) => /* @__PURE__ */ jsx("div", { className: "min-h-6", children: /* @__PURE__ */ jsx(MonthEventBadge, { event, cellDate: day, position }) }, `${event.id}-${day.toISOString()}`)) }, event.id)) });
}
function CalendarWeekView({ singleDayEvents, multiDayEvents }) {
  const { selectedDate, workingHours, visibleHours } = useCalendar();
  const { hours, earliestEventHour, latestEventHour } = getVisibleHours(visibleHours, singleDayEvents);
  const weekStart = startOfWeek(selectedDate);
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-center border-b py-4 text-sm text-muted-foreground sm:hidden", children: [
      /* @__PURE__ */ jsx("p", { children: "Weekly view is not available on smaller devices." }),
      /* @__PURE__ */ jsx("p", { children: "Please switch to daily or monthly view." })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hidden flex-col sm:flex", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx(WeekViewMultiDayEventsRow, { selectedDate, multiDayEvents }),
        /* @__PURE__ */ jsxs("div", { className: "relative z-20 flex border-b", children: [
          /* @__PURE__ */ jsx("div", { className: "w-18" }),
          /* @__PURE__ */ jsx("div", { className: "grid flex-1 grid-cols-7 divide-x border-l", children: weekDays.map((day, index) => /* @__PURE__ */ jsxs("span", { className: "py-2 text-center text-xs font-medium text-muted-foreground", children: [
            format(day, "EE"),
            " ",
            /* @__PURE__ */ jsx("span", { className: "ml-1 font-semibold text-foreground", children: format(day, "d") })
          ] }, index)) })
        ] })
      ] }),
      /* @__PURE__ */ jsx(ScrollArea, { className: "h-[736px]", type: "always", children: /* @__PURE__ */ jsxs("div", { className: "flex overflow-hidden", children: [
        /* @__PURE__ */ jsx("div", { className: "relative w-18", children: hours.map((hour, index) => /* @__PURE__ */ jsx("div", { className: "relative", style: { height: "96px" }, children: /* @__PURE__ */ jsx("div", { className: "absolute -top-3 right-2 flex h-6 items-center", children: index !== 0 && /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground", children: format((/* @__PURE__ */ new Date()).setHours(hour, 0, 0, 0), "hh a") }) }) }, hour)) }),
        /* @__PURE__ */ jsxs("div", { className: "relative flex-1 border-l", children: [
          /* @__PURE__ */ jsx("div", { className: "grid grid-cols-7 divide-x", children: weekDays.map((day, dayIndex) => {
            const dayEvents = singleDayEvents.filter((event) => isSameDay(parseISO(event.startDate), day) || isSameDay(parseISO(event.endDate), day));
            const groupedEvents = groupEvents(dayEvents);
            return /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              hours.map((hour, index) => {
                const isDisabled = !isWorkingHour(day, hour, workingHours);
                return /* @__PURE__ */ jsxs("div", { className: cn("relative", isDisabled && "bg-calendar-disabled-hour"), style: { height: "96px" }, children: [
                  index !== 0 && /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-x-0 top-0 border-b" }),
                  /* @__PURE__ */ jsx(DroppableTimeBlock, { date: day, hour, minute: 0, children: /* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 top-0 h-[24px] cursor-pointer transition-colors hover:bg-accent" }) }),
                  /* @__PURE__ */ jsx(DroppableTimeBlock, { date: day, hour, minute: 15, children: /* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 top-[24px] h-[24px] cursor-pointer transition-colors hover:bg-accent" }) }),
                  /* @__PURE__ */ jsx("div", { className: "pointer-events-none absolute inset-x-0 top-1/2 border-b border-dashed" }),
                  /* @__PURE__ */ jsx(DroppableTimeBlock, { date: day, hour, minute: 30, children: /* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 top-[48px] h-[24px] cursor-pointer transition-colors hover:bg-accent" }) }),
                  /* @__PURE__ */ jsx(DroppableTimeBlock, { date: day, hour, minute: 45, children: /* @__PURE__ */ jsx("div", { className: "absolute inset-x-0 top-[72px] h-[24px] cursor-pointer transition-colors hover:bg-accent" }) })
                ] }, hour);
              }),
              groupedEvents.map(
                (group, groupIndex) => group.map((event) => {
                  let style = getEventBlockStyle(event, day, groupIndex, groupedEvents.length, {
                    from: earliestEventHour,
                    to: latestEventHour
                  });
                  const hasOverlap = groupedEvents.some(
                    (otherGroup, otherIndex) => otherIndex !== groupIndex && otherGroup.some(
                      (otherEvent) => areIntervalsOverlapping(
                        { start: parseISO(event.startDate), end: parseISO(event.endDate) },
                        { start: parseISO(otherEvent.startDate), end: parseISO(otherEvent.endDate) }
                      )
                    )
                  );
                  if (!hasOverlap) style = { ...style, width: "100%", left: "0%" };
                  return /* @__PURE__ */ jsx("div", { className: "absolute p-1", style, children: /* @__PURE__ */ jsx(EventBlock, { event }) }, event.id);
                })
              )
            ] }, dayIndex);
          }) }),
          /* @__PURE__ */ jsx(CalendarTimeline, { firstVisibleHour: earliestEventHour, lastVisibleHour: latestEventHour })
        ] })
      ] }) })
    ] })
  ] });
}
var AvatarGroup = forwardRef(({ className, children, max = 1, spacing = 10, ...props }, ref) => {
  const avatarItems = Children.toArray(children);
  const renderContent = useMemo(() => {
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      avatarItems.slice(0, max).map((child, index) => {
        return cloneElement(child, {
          className: cn(child.props.className, "border-2 border-background"),
          style: { marginLeft: index === 0 ? 0 : -spacing, ...child.props.style }
        });
      }),
      avatarItems.length > max && /* @__PURE__ */ jsx(
        "div",
        {
          className: cn("relative flex items-center justify-center rounded-full border-2 border-background bg-muted", avatarItems[0].props.className),
          style: { marginLeft: -spacing },
          children: /* @__PURE__ */ jsxs("p", { children: [
            "+",
            avatarItems.length - max
          ] })
        }
      )
    ] });
  }, [avatarItems, max, spacing]);
  return /* @__PURE__ */ jsx("div", { ref, className: cn("relative flex", className), ...props, children: renderContent });
});
AvatarGroup.displayName = "AvatarGroup";
var Avatar = React5.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx(AvatarPrimitive.Root, { ref, className: cn("relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full", className), ...props })
);
Avatar.displayName = AvatarPrimitive.Root.displayName;
var AvatarImage = React5.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx(AvatarPrimitive.Image, { ref, className: cn("aspect-square h-full w-full", className), ...props })
);
AvatarImage.displayName = AvatarPrimitive.Image.displayName;
var AvatarFallback = React5.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx(AvatarPrimitive.Fallback, { ref, className: cn("flex h-full w-full items-center justify-center rounded-full bg-muted", className), ...props })
);
AvatarFallback.displayName = AvatarPrimitive.Fallback.displayName;
var Select = SelectPrimitive.Root;
var SelectValue = SelectPrimitive.Value;
var SelectTrigger = React5.forwardRef(
  ({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(
    SelectPrimitive.Trigger,
    {
      ref,
      className: cn(
        "flex h-9 w-full items-center justify-between whitespace-nowrap rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm ring-offset-background focus:outline-none focus:ring-1 focus:ring-ring disabled:cursor-not-allowed disabled:opacity-50 data-[placeholder]:text-muted-foreground [&>span]:line-clamp-1",
        className
      ),
      ...props,
      children: [
        children,
        /* @__PURE__ */ jsx(SelectPrimitive.Icon, { asChild: true, children: /* @__PURE__ */ jsx(ChevronDown, { className: "size-4 opacity-50" }) })
      ]
    }
  )
);
SelectTrigger.displayName = SelectPrimitive.Trigger.displayName;
var SelectScrollUpButton = React5.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(SelectPrimitive.ScrollUpButton, { ref, className: cn("flex cursor-default items-center justify-center py-1", className), ...props, children: /* @__PURE__ */ jsx(ChevronUp, { className: "size-4" }) }));
SelectScrollUpButton.displayName = SelectPrimitive.ScrollUpButton.displayName;
var SelectScrollDownButton = React5.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ jsx(SelectPrimitive.ScrollDownButton, { ref, className: cn("flex cursor-default items-center justify-center py-1", className), ...props, children: /* @__PURE__ */ jsx(ChevronDown, { className: "size-4" }) }));
SelectScrollDownButton.displayName = SelectPrimitive.ScrollDownButton.displayName;
var SelectContent = React5.forwardRef(
  ({ className, children, position = "popper", ...props }, ref) => /* @__PURE__ */ jsx(SelectPrimitive.Portal, { children: /* @__PURE__ */ jsxs(
    SelectPrimitive.Content,
    {
      ref,
      className: cn(
        "relative z-50 max-h-[--radix-select-content-available-height] min-w-[8rem] origin-[--radix-select-content-transform-origin] overflow-y-auto overflow-x-hidden rounded-md border bg-popover text-popover-foreground shadow-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2",
        position === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1",
        className
      ),
      position,
      ...props,
      children: [
        /* @__PURE__ */ jsx(SelectScrollUpButton, {}),
        /* @__PURE__ */ jsx(
          SelectPrimitive.Viewport,
          {
            className: cn("p-1", position === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)]"),
            children
          }
        ),
        /* @__PURE__ */ jsx(SelectScrollDownButton, {})
      ]
    }
  ) })
);
SelectContent.displayName = SelectPrimitive.Content.displayName;
var SelectLabel = React5.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx(SelectPrimitive.Label, { ref, className: cn("px-2 py-1.5 text-sm font-semibold", className), ...props })
);
SelectLabel.displayName = SelectPrimitive.Label.displayName;
var SelectItem = React5.forwardRef(
  ({ className, children, ...props }, ref) => /* @__PURE__ */ jsxs(
    SelectPrimitive.Item,
    {
      ref,
      className: cn(
        "relative flex w-full cursor-default select-none items-center rounded-sm py-1.5 pl-2 pr-8 text-sm outline-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
        className
      ),
      ...props,
      children: [
        /* @__PURE__ */ jsx("span", { className: "absolute right-2 flex size-3.5 items-center justify-center", children: /* @__PURE__ */ jsx(SelectPrimitive.ItemIndicator, { children: /* @__PURE__ */ jsx(Check, { className: "size-4" }) }) }),
        /* @__PURE__ */ jsx(SelectPrimitive.ItemText, { children })
      ]
    }
  )
);
SelectItem.displayName = SelectPrimitive.Item.displayName;
var SelectSeparator = React5.forwardRef(
  ({ className, ...props }, ref) => /* @__PURE__ */ jsx(SelectPrimitive.Separator, { ref, className: cn("-mx-1 my-1 h-px bg-muted", className), ...props })
);
SelectSeparator.displayName = SelectPrimitive.Separator.displayName;
function UserSelect() {
  const { users, selectedUserId, setSelectedUserId } = useCalendar();
  return /* @__PURE__ */ jsxs(Select, { value: selectedUserId, onValueChange: setSelectedUserId, children: [
    /* @__PURE__ */ jsx(SelectTrigger, { className: "flex-1 md:w-48", children: /* @__PURE__ */ jsx(SelectValue, {}) }),
    /* @__PURE__ */ jsxs(SelectContent, { align: "end", children: [
      /* @__PURE__ */ jsx(SelectItem, { value: "all", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsx(AvatarGroup, { max: 2, children: users.map((user) => {
          var _a;
          return /* @__PURE__ */ jsxs(Avatar, { className: "size-6 text-xxs", children: [
            /* @__PURE__ */ jsx(AvatarImage, { src: (_a = user.picturePath) != null ? _a : void 0, alt: user.name }),
            /* @__PURE__ */ jsx(AvatarFallback, { className: "text-xxs", children: user.name[0] })
          ] }, user.id);
        }) }),
        "All"
      ] }) }),
      users.map((user) => {
        var _a;
        return /* @__PURE__ */ jsx(SelectItem, { value: user.id, className: "flex-1", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxs(Avatar, { className: "size-6", children: [
            /* @__PURE__ */ jsx(AvatarImage, { src: (_a = user.picturePath) != null ? _a : void 0, alt: user.name }),
            /* @__PURE__ */ jsx(AvatarFallback, { className: "text-xxs", children: user.name[0] })
          ] }, user.id),
          /* @__PURE__ */ jsx("p", { className: "truncate", children: user.name })
        ] }) }, user.id);
      })
    ] })
  ] });
}
function TodayButton() {
  const { setSelectedDate } = useCalendar();
  const today = /* @__PURE__ */ new Date();
  const handleClick = () => setSelectedDate(today);
  return /* @__PURE__ */ jsxs(
    "button",
    {
      className: "flex size-14 flex-col items-start overflow-hidden rounded-lg border focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
      onClick: handleClick,
      children: [
        /* @__PURE__ */ jsx("p", { className: "flex h-6 w-full items-center justify-center bg-primary text-center text-xs font-semibold text-primary-foreground", children: formatDate(today, "MMM").toUpperCase() }),
        /* @__PURE__ */ jsx("p", { className: "flex w-full items-center justify-center text-lg font-bold", children: today.getDate() })
      ]
    }
  );
}
var badgeVariants = cva(
  "inline-flex items-center rounded-md border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground shadow hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground shadow hover:bg-destructive/80",
        outline: "text-foreground"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);
function Badge({ className, variant, ...props }) {
  return /* @__PURE__ */ jsx("div", { className: cn(badgeVariants({ variant }), className), ...props });
}
function DateNavigator({ view, events }) {
  const { selectedDate, setSelectedDate } = useCalendar();
  const month = formatDate(selectedDate, "MMMM");
  const year = selectedDate.getFullYear();
  const eventCount = useMemo(() => getEventsCount(events, selectedDate, view), [events, selectedDate, view]);
  const handlePrevious = () => setSelectedDate(navigateDate(selectedDate, view, "previous"));
  const handleNext = () => setSelectedDate(navigateDate(selectedDate, view, "next"));
  return /* @__PURE__ */ jsxs("div", { className: "space-y-0.5", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxs("span", { className: "text-lg font-semibold", children: [
        month,
        " ",
        year
      ] }),
      /* @__PURE__ */ jsxs(Badge, { variant: "outline", className: "px-1.5", children: [
        eventCount,
        " events"
      ] })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx(Button, { variant: "outline", className: "size-6.5 px-0 [&_svg]:size-4.5", onClick: handlePrevious, children: /* @__PURE__ */ jsx(ChevronLeft, {}) }),
      /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: rangeText(view, selectedDate) }),
      /* @__PURE__ */ jsx(Button, { variant: "outline", className: "size-6.5 px-0 [&_svg]:size-4.5", onClick: handleNext, children: /* @__PURE__ */ jsx(ChevronRight, {}) })
    ] })
  ] });
}
function CalendarHeader({ view, events, onViewChange, showAddButton = false, onAddClick }) {
  return /* @__PURE__ */ jsxs("div", { className: "flex flex-col gap-4 border-b p-4 lg:flex-row lg:items-center lg:justify-between", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsx(TodayButton, {}),
      /* @__PURE__ */ jsx(DateNavigator, { view, events })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-1.5 sm:flex-row sm:justify-between", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex w-full items-center gap-1.5", children: [
        /* @__PURE__ */ jsxs("div", { className: "inline-flex first:rounded-r-none last:rounded-l-none [&:not(:first-child):not(:last-child)]:rounded-none", children: [
          /* @__PURE__ */ jsx(Button, { "aria-label": "View by day", size: "icon", variant: view === "day" ? "default" : "outline", className: "rounded-r-none [&_svg]:size-5", onClick: () => onViewChange == null ? void 0 : onViewChange("day"), children: /* @__PURE__ */ jsx(List, { strokeWidth: 1.8 }) }),
          /* @__PURE__ */ jsx(Button, { "aria-label": "View by week", size: "icon", variant: view === "week" ? "default" : "outline", className: "-ml-px rounded-none [&_svg]:size-5", onClick: () => onViewChange == null ? void 0 : onViewChange("week"), children: /* @__PURE__ */ jsx(Columns, { strokeWidth: 1.8 }) }),
          /* @__PURE__ */ jsx(Button, { "aria-label": "View by month", size: "icon", variant: view === "month" ? "default" : "outline", className: "-ml-px rounded-none [&_svg]:size-5", onClick: () => onViewChange == null ? void 0 : onViewChange("month"), children: /* @__PURE__ */ jsx(Grid2x2, { strokeWidth: 1.8 }) }),
          /* @__PURE__ */ jsx(Button, { "aria-label": "View by year", size: "icon", variant: view === "year" ? "default" : "outline", className: "-ml-px rounded-none [&_svg]:size-5", onClick: () => onViewChange == null ? void 0 : onViewChange("year"), children: /* @__PURE__ */ jsx(Grid3x3, { strokeWidth: 1.8 }) }),
          /* @__PURE__ */ jsx(Button, { "aria-label": "View by agenda", size: "icon", variant: view === "agenda" ? "default" : "outline", className: "-ml-px rounded-l-none [&_svg]:size-5", onClick: () => onViewChange == null ? void 0 : onViewChange("agenda"), children: /* @__PURE__ */ jsx(CalendarRange, { strokeWidth: 1.8 }) })
        ] }),
        /* @__PURE__ */ jsx(UserSelect, {})
      ] }),
      showAddButton && /* @__PURE__ */ jsxs(Button, { className: "w-full sm:w-auto", onClick: onAddClick, children: [
        /* @__PURE__ */ jsx(Plus, {}),
        "Add Event"
      ] })
    ] })
  ] });
}
function CalendarBody({ view, events, onViewChange }) {
  const filteredEvents = useMemo(() => {
    return events;
  }, [events]);
  const singleDayEvents = filteredEvents.filter((event) => {
    const startDate = parseISO(event.startDate);
    const endDate = parseISO(event.endDate);
    return isSameDay(startDate, endDate);
  });
  const multiDayEvents = filteredEvents.filter((event) => {
    const startDate = parseISO(event.startDate);
    const endDate = parseISO(event.endDate);
    return !isSameDay(startDate, endDate);
  });
  const eventStartDates = useMemo(() => filteredEvents.map((event) => ({ ...event, endDate: event.startDate })), [filteredEvents]);
  return /* @__PURE__ */ jsxs("div", { className: "overflow-hidden rounded-xl border", children: [
    /* @__PURE__ */ jsx(CalendarHeader, { view, events: filteredEvents, onViewChange }),
    view === "day" && /* @__PURE__ */ jsx(CalendarDayView, { singleDayEvents, multiDayEvents }),
    view === "month" && /* @__PURE__ */ jsx(CalendarMonthView, { singleDayEvents, multiDayEvents }),
    view === "week" && /* @__PURE__ */ jsx(CalendarWeekView, { singleDayEvents, multiDayEvents }),
    view === "year" && /* @__PURE__ */ jsx(CalendarYearView, { allEvents: eventStartDates }),
    view === "agenda" && /* @__PURE__ */ jsx(CalendarAgendaView, { singleDayEvents, multiDayEvents })
  ] });
}
function CalendarPlanner({
  events,
  users,
  view: propView,
  onViewChange,
  initialDate,
  badgeVariant,
  initialWorkingHours,
  initialVisibleHours,
  onEventUpdate
}) {
  const [internalView, setInternalView] = useState(propView);
  const isControlled = typeof onViewChange === "function";
  const view = isControlled ? propView : internalView;
  const handleViewChange = (nextView) => {
    if (isControlled) onViewChange == null ? void 0 : onViewChange(nextView);
    else setInternalView(nextView);
  };
  const providerProps = useMemo(
    () => ({ users, events, initialDate, badgeVariant, initialWorkingHours, initialVisibleHours, onEventUpdate }),
    [users, events, initialDate, badgeVariant, initialWorkingHours, initialVisibleHours, onEventUpdate]
  );
  return /* @__PURE__ */ jsx(CalendarProvider, { ...providerProps, children: /* @__PURE__ */ jsx(DndProviderWrapper, { children: /* @__PURE__ */ jsx(CalendarBody, { view, events, onViewChange: handleViewChange }) }) });
}

export { CalendarPlanner };
