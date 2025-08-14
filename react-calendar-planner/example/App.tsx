import React, { useState } from 'react';
import { CalendarPlanner, CalendarEvent, CalendarView } from '../src';

// Sample events data
const sampleEvents: CalendarEvent[] = [
  {
    id: 1,
    title: 'Team Meeting',
    startDate: new Date(2024, 0, 15, 10, 0),
    endDate: new Date(2024, 0, 15, 11, 0),
    color: 'blue',
    description: 'Weekly team sync meeting',
    user: { id: '1', name: 'John Doe' }
  },
  {
    id: 2,
    title: 'Project Deadline',
    startDate: new Date(2024, 0, 20, 0, 0),
    endDate: new Date(2024, 0, 20, 23, 59),
    color: 'red',
    description: 'Final project submission',
    user: { id: '2', name: 'Jane Smith' }
  },
  {
    id: 3,
    title: 'Client Presentation',
    startDate: new Date(2024, 0, 18, 14, 0),
    endDate: new Date(2024, 0, 18, 16, 0),
    color: 'green',
    description: 'Q1 results presentation',
    user: { id: '1', name: 'John Doe' }
  },
  {
    id: 4,
    title: 'Training Workshop',
    startDate: new Date(2024, 0, 22, 9, 0),
    endDate: new Date(2024, 0, 22, 17, 0),
    color: 'purple',
    description: 'React advanced patterns workshop',
    user: { id: '3', name: 'Bob Johnson' }
  },
  {
    id: 5,
    title: 'Multi-day Conference',
    startDate: new Date(2024, 0, 25, 8, 0),
    endDate: new Date(2024, 0, 27, 18, 0),
    color: 'orange',
    description: 'Annual tech conference',
    user: { id: '2', name: 'Jane Smith' }
  }
];

const users = [
  { id: '1', name: 'John Doe', picturePath: null },
  { id: '2', name: 'Jane Smith', picturePath: null },
  { id: '3', name: 'Bob Johnson', picturePath: null }
];

function App() {
  const [events, setEvents] = useState<CalendarEvent[]>(sampleEvents);
  const [view, setView] = useState<CalendarView>('month');
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleEventClick = (event: CalendarEvent) => {
    alert(`Event clicked: ${event.title}\n${event.description || 'No description'}`);
  };

  const handleEventCreate = (event: Partial<CalendarEvent>) => {
    console.log('Create new event:', event);
    // In a real app, you would make an API call here
  };

  const handleEventUpdate = (event: CalendarEvent) => {
    console.log('Update event:', event);
    setEvents(events.map(e => e.id === event.id ? event : e));
  };

  const handleEventDelete = (eventId: string | number) => {
    console.log('Delete event:', eventId);
    setEvents(events.filter(e => e.id !== eventId));
  };

  const handleEventDrop = (eventId: string | number, newStartDate: Date, newEndDate: Date) => {
    console.log('Event dropped:', { eventId, newStartDate, newEndDate });
    setEvents(events.map(e => {
      if (e.id === eventId) {
        return { ...e, startDate: newStartDate, endDate: newEndDate };
      }
      return e;
    }));
  };

  const handleDateChange = (date: Date) => {
    console.log('Date changed:', date);
    setSelectedDate(date);
  };

  const handleViewChange = (newView: CalendarView) => {
    console.log('View changed:', newView);
    setView(newView);
  };

  // Example of custom theme
  const customTheme = {
    primary: '220 90% 56%',
    primaryForeground: '0 0% 100%',
    background: '0 0% 100%',
    foreground: '222 84% 5%',
    border: '214 32% 91%',
    radius: '0.5rem'
  };

  // Example of custom locale (Spanish)
  const spanishLocale = {
    weekDays: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'],
    months: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
             'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
    todayLabel: 'Hoy',
    agendaLabel: 'Agenda',
    noEventsLabel: 'Sin eventos',
    allDayLabel: 'Todo el día'
  };

  return (
    <div className="App" style={{ padding: '20px', maxWidth: '1400px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '20px' }}>React Calendar Planner Example</h1>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={() => setView('day')}>Day View</button>
        <button onClick={() => setView('week')} style={{ marginLeft: '10px' }}>Week View</button>
        <button onClick={() => setView('month')} style={{ marginLeft: '10px' }}>Month View</button>
        <button onClick={() => setView('year')} style={{ marginLeft: '10px' }}>Year View</button>
        <button onClick={() => setView('agenda')} style={{ marginLeft: '10px' }}>Agenda View</button>
      </div>

      <CalendarPlanner
        events={events}
        users={users}
        view={view}
        date={selectedDate}
        onEventClick={handleEventClick}
        onEventCreate={handleEventCreate}
        onEventUpdate={handleEventUpdate}
        onEventDelete={handleEventDelete}
        onEventDrop={handleEventDrop}
        onDateChange={handleDateChange}
        onViewChange={handleViewChange}
        enableDragAndDrop={true}
        enableEventCreation={false}
        enableEventEditing={false}
        showHeader={true}
        showViewSwitcher={true}
        showDateNavigator={true}
        showTodayButton={true}
        showUserFilter={true}
        badgeVariant="colored"
        // theme={customTheme}
        // locale={spanishLocale}
        mobileBreakpoint={768}
        mobileView="agenda"
      />

      <div style={{ marginTop: '40px', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
        <h3>Features Demonstrated:</h3>
        <ul>
          <li>✅ Multiple views (Day, Week, Month, Year, Agenda)</li>
          <li>✅ Event click handling</li>
          <li>✅ User filtering</li>
          <li>✅ Mobile responsive design</li>
          <li>✅ Custom themes (uncomment theme prop to test)</li>
          <li>✅ Localization support (uncomment locale prop to test)</li>
          <li>✅ Working hours visualization (visible in day/week views)</li>
          <li>✅ Multi-day events support</li>
          <li>✅ Event colors and descriptions</li>
        </ul>
      </div>
    </div>
  );
}

export default App;