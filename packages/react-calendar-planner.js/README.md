# react-calendar-planner.js

A customizable React calendar planner with day, week, month, year and agenda views. Supports drag-and-drop, mobile, and configurable working hours, visible hours, and badge variants.

## Install

```bash
npm install react-calendar-planner.js
```

Peer deps: `react`, `react-dom`. This library uses Tailwind CSS utility classes. For best results, use Tailwind in your app. Drag-and-drop requires an HTML5 backend (already included).

## Quick start

```tsx
import { CalendarPlanner, type IEvent, type IUser } from "react-calendar-planner.js";

const events: IEvent[] = [...];
const users: IUser[] = [...];

export default function App() {
  return (
    <CalendarPlanner
      events={events}
      users={users}
      view="month"
      onViewChange={(v) => console.log(v)}
      onEventUpdate={(e) => console.log("updated", e)}
    />
  );
}
```

## Props

- `events`: array of calendar events
- `users`: array of users
- `view`: one of `day | week | month | year | agenda`
- `onViewChange?`: controlled view change callback
- `initialDate?`: default is today
- `badgeVariant?`: `dot | colored | mixed` (default `colored`)
- `initialWorkingHours?`: per-day hour ranges
- `initialVisibleHours?`: visible hour range
- `onEventUpdate?`: called when a DnD move updates an event's start/end

## Styling

The component is Tailwind-first. Ensure your app has Tailwind set up, or adapt with your own CSS. Optional class `bg-calendar-disabled-hour` is used to mark non-working hours; you can replicate via a repeating-linear-gradient background.

## License

MIT