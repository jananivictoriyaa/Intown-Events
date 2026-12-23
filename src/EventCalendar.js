import React, { useState } from "react";
import Calendar from "react-calendar";
import 'react-calendar/dist/Calendar.css';
import './UpcomingEvents.css'; // optional custom styling

const EventCalendar = ({ events }) => {
  const [date, setDate] = useState(new Date());

  // Get events on selected date
  const eventsOnDate = events.filter(ev => {
    const eventDate = new Date(ev.date);
    return (
      eventDate.getFullYear() === date.getFullYear() &&
      eventDate.getMonth() === date.getMonth() &&
      eventDate.getDate() === date.getDate()
    );
  });

  return (
    <div className="calendar-section">
      <h3>Event Calendar</h3>
      <Calendar
        onChange={setDate}
        value={date}
      />
      <div className="calendar-events-list">
        {eventsOnDate.length === 0 ? (
          <p>No events on this day.</p>
        ) : (
          eventsOnDate.map(ev => (
            <div key={ev.id} className="calendar-event-card">
              {ev.img && <img src={ev.img} alt={ev.title} className="calendar-event-img" />}
              <div>
                <h4>{ev.title}</h4>
                <p>{ev.category}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default EventCalendar;
