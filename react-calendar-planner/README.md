# React Calendar Planner

A customizable, responsive React calendar component with multiple views (day, week, month, year, agenda) that can be easily integrated into any React application.

## Features

- 📅 **Multiple Views**: Day, Week, Month, Year, and Agenda views
- 📱 **Mobile Responsive**: Optimized layouts for mobile devices
- 🎨 **Customizable**: Theme support with CSS variables
- 🌍 **Internationalization**: Customizable locale settings
- 👥 **Multi-user Support**: Filter events by user
- 🎯 **Event Management**: Click handlers for events
- 🖱️ **Drag & Drop**: Support for event rescheduling (desktop)
- ⚡ **Performance**: Optimized rendering with React hooks
- 🎨 **Badge Variants**: Different event display styles (colored, dot, mixed)
- 💼 **Working Hours**: Highlight working hours in day/week views

## Installation

```bash
npm install react-calendar-planner
# or
yarn add react-calendar-planner
```

## Quick Start

```jsx
import React from 'react';
import { CalendarPlanner } from 'react-calendar-planner';
import 'react-calendar-planner/dist/styles.css'; // Import default styles

function App() {
  const events = [
    {
      id: 1,
      title: 'Team Meeting',
      startDate: '2024-01-15T10:00:00',
      endDate: '2024-01-15T11:00:00',
      color: 'blue',
      description: 'Weekly team sync'
    },
    {
      id: 2,
      title: 'Project Deadline',
      startDate: '2024-01-20T00:00:00',
      endDate: '2024-01-20T23:59:59',
      color: 'red'
    }
  ];

  const handleEventClick = (event) => {
    console.log('Event clicked:', event);
  };

  return (
    <CalendarPlanner
      events={events}
      defaultView="month"
      onEventClick={handleEventClick}
    />
  );
}

export default App;
```

## Props

### Main Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `events` | `CalendarEvent[]` | `[]` | Array of events to display |
| `view` | `CalendarView` | - | Current view (controlled) |
| `defaultView` | `CalendarView` | `'month'` | Initial view |
| `date` | `Date` | - | Current date (controlled) |
| `defaultDate` | `Date` | `new Date()` | Initial date |

### Customization Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `theme` | `CalendarTheme` | - | Custom theme colors |
| `locale` | `CalendarLocale` | English | Localization settings |
| `badgeVariant` | `'dot' \| 'colored' \| 'mixed'` | `'colored'` | Event display style |
| `workingHours` | `WorkingHours` | 8-17 M-F | Working hours configuration |
| `visibleHours` | `VisibleHours` | 7-18 | Visible hours in day/week view |

### Feature Flags

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `enableDragAndDrop` | `boolean` | `true` | Enable event drag & drop |
| `enableEventCreation` | `boolean` | `false` | Enable creating new events |
| `enableEventEditing` | `boolean` | `false` | Enable editing events |
| `showHeader` | `boolean` | `true` | Show calendar header |
| `showViewSwitcher` | `boolean` | `true` | Show view switcher |
| `showDateNavigator` | `boolean` | `true` | Show date navigation |
| `showTodayButton` | `boolean` | `true` | Show today button |
| `showUserFilter` | `boolean` | `true` | Show user filter dropdown |

### Event Handlers

| Prop | Type | Description |
|------|------|-------------|
| `onEventClick` | `(event: CalendarEvent) => void` | Event click handler |
| `onEventCreate` | `(event: Partial<CalendarEvent>) => void` | New event handler |
| `onEventUpdate` | `(event: CalendarEvent) => void` | Event update handler |
| `onEventDelete` | `(eventId: string \| number) => void` | Event delete handler |
| `onEventDrop` | `(eventId, newStart, newEnd) => void` | Event drop handler |
| `onDateChange` | `(date: Date) => void` | Date change handler |
| `onViewChange` | `(view: CalendarView) => void` | View change handler |
| `onUserChange` | `(userId: string \| 'all') => void` | User filter change handler |

### Mobile Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `mobileBreakpoint` | `number` | `768` | Mobile breakpoint (px) |
| `mobileView` | `CalendarView` | - | Specific view for mobile |
| `touchGestures` | `boolean` | `true` | Enable touch gestures |

## Types

### CalendarEvent

```typescript
interface CalendarEvent {
  id: string | number;
  startDate: string | Date;
  endDate: string | Date;
  title: string;
  color?: EventColor;
  description?: string;
  user?: User;
  [key: string]: any; // Custom properties
}
```

### User

```typescript
interface User {
  id: string;
  name: string;
  picturePath?: string | null;
}
```

### CalendarTheme

```typescript
interface CalendarTheme {
  primary?: string;
  primaryForeground?: string;
  secondary?: string;
  secondaryForeground?: string;
  background?: string;
  foreground?: string;
  muted?: string;
  mutedForeground?: string;
  accent?: string;
  accentForeground?: string;
  border?: string;
  input?: string;
  ring?: string;
  radius?: string;
}
```

### CalendarLocale

```typescript
interface CalendarLocale {
  weekDays?: string[];
  months?: string[];
  todayLabel?: string;
  agendaLabel?: string;
  noEventsLabel?: string;
  allDayLabel?: string;
}
```

## Examples

### With User Filtering

```jsx
const users = [
  { id: '1', name: 'John Doe', picturePath: '/avatars/john.jpg' },
  { id: '2', name: 'Jane Smith', picturePath: '/avatars/jane.jpg' }
];

const events = [
  {
    id: 1,
    title: 'John\'s Task',
    startDate: '2024-01-15T10:00:00',
    endDate: '2024-01-15T11:00:00',
    user: users[0]
  },
  {
    id: 2,
    title: 'Jane\'s Meeting',
    startDate: '2024-01-15T14:00:00',
    endDate: '2024-01-15T15:00:00',
    user: users[1]
  }
];

<CalendarPlanner
  events={events}
  users={users}
  showUserFilter={true}
/>
```

### Custom Theme

```jsx
const customTheme = {
  primary: '220 90% 56%',
  primaryForeground: '0 0% 100%',
  background: '0 0% 100%',
  foreground: '222 84% 5%',
  border: '214 32% 91%',
  radius: '0.5rem'
};

<CalendarPlanner
  events={events}
  theme={customTheme}
/>
```

### Localization

```jsx
const frenchLocale = {
  weekDays: ['Dim', 'Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam'],
  months: ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 
           'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'],
  todayLabel: 'Aujourd\'hui',
  agendaLabel: 'Agenda',
  noEventsLabel: 'Aucun événement',
  allDayLabel: 'Toute la journée'
};

<CalendarPlanner
  events={events}
  locale={frenchLocale}
/>
```

### Mobile-Specific View

```jsx
<CalendarPlanner
  events={events}
  defaultView="month"
  mobileView="agenda" // Use agenda view on mobile
  mobileBreakpoint={640} // Custom breakpoint
/>
```

### Working Hours Configuration

```jsx
const workingHours = {
  0: { from: 0, to: 0 },    // Sunday - closed
  1: { from: 9, to: 18 },   // Monday
  2: { from: 9, to: 18 },   // Tuesday
  3: { from: 9, to: 18 },   // Wednesday
  4: { from: 9, to: 18 },   // Thursday
  5: { from: 9, to: 17 },   // Friday
  6: { from: 10, to: 14 },  // Saturday - half day
};

<CalendarPlanner
  events={events}
  workingHours={workingHours}
  visibleHours={{ from: 8, to: 19 }}
/>
```

## Styling

The component uses Tailwind CSS classes and CSS variables for theming. You can override the default styles by:

1. **CSS Variables**: Override the CSS variables in your global CSS
2. **Class Names**: Pass custom class names via props
3. **Theme Prop**: Use the theme prop to set CSS variables programmatically

### CSS Variables

```css
:root {
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  --secondary: 210 40% 96.1%;
  --secondary-foreground: 222.2 47.4% 11.2%;
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --muted: 210 40% 96.1%;
  --muted-foreground: 215.4 16.3% 46.9%;
  --accent: 210 40% 96.1%;
  --accent-foreground: 222.2 47.4% 11.2%;
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  --ring: 222.2 84% 4.9%;
  --radius: 0.5rem;
}
```

### Custom Class Names

```jsx
<CalendarPlanner
  events={events}
  className="my-calendar"
  headerClassName="my-calendar-header"
  bodyClassName="my-calendar-body"
  eventClassName="my-calendar-event"
/>
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and feature requests, please use the [GitHub Issues](https://github.com/yourusername/react-calendar-planner/issues) page.