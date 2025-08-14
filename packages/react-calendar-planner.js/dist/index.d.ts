import * as react_jsx_runtime from 'react/jsx-runtime';

type TCalendarView = "day" | "week" | "month" | "year" | "agenda";
type TEventColor = "blue" | "green" | "red" | "yellow" | "purple" | "orange" | "gray";
type TBadgeVariant = "dot" | "colored" | "mixed";
type TWorkingHours = {
    [key: number]: {
        from: number;
        to: number;
    };
};
type TVisibleHours = {
    from: number;
    to: number;
};

interface IUser {
    id: string;
    name: string;
    picturePath: string | null;
}
interface IEvent {
    id: number;
    startDate: string;
    endDate: string;
    title: string;
    color: TEventColor;
    description: string;
    user: IUser;
}

interface CalendarPlannerProps {
    events: IEvent[];
    users: IUser[];
    view: TCalendarView;
    onViewChange?: (view: TCalendarView) => void;
    initialDate?: Date;
    badgeVariant?: TBadgeVariant;
    initialWorkingHours?: TWorkingHours;
    initialVisibleHours?: TVisibleHours;
    onEventUpdate?: (event: IEvent) => void;
}
declare function CalendarPlanner({ events, users, view: propView, onViewChange, initialDate, badgeVariant, initialWorkingHours, initialVisibleHours, onEventUpdate, }: CalendarPlannerProps): react_jsx_runtime.JSX.Element;

export { CalendarPlanner, type CalendarPlannerProps, type IEvent, type IUser, type TBadgeVariant, type TCalendarView, type TEventColor, type TVisibleHours, type TWorkingHours };
