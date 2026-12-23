import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { apiUrl } from "./api";
import "./UpcomingEvents.css";

const Sidebar = () => {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState([]);

  // 🟢 Fetch events from backend
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(apiUrl("/api/events"));
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error("Error fetching events:", err);
      }
    };
    fetchEvents();
  }, []);

  // 🗓️ Parse "dd mm yyyy" safely → Date object
  const parseDate = (dateStr) => {
    if (!dateStr) return new Date(NaN);
    const parts = dateStr.trim().split(" ");
    if (parts.length !== 3) return new Date(NaN);
    const [day, month, year] = parts.map(Number);
    return new Date(year, month - 1, day);
  };

  // 🎯 Events on selected date
  const eventsOnDate = events.filter((ev) => {
    const evDate = parseDate(ev.date);
    return (
      evDate.getFullYear() === selectedDate.getFullYear() &&
      evDate.getMonth() === selectedDate.getMonth() &&
      evDate.getDate() === selectedDate.getDate()
    );
  });

  return (
    <div className="sidebar">
<h3 style={{ fontSize: "20px", color: "red" }}>Event Calendar</h3>
      <Calendar
        onChange={setSelectedDate}
        value={selectedDate}
        className="custom-calendar"
        tileClassName={({ date, view }) => {
          if (view === "month") {
            const hasEvent = events.some((ev) => {
              const evDate = parseDate(ev.date);
              return (
                evDate.getFullYear() === date.getFullYear() &&
                evDate.getMonth() === date.getMonth() &&
                evDate.getDate() === date.getDate()
              );
            });
            return hasEvent ? "event-day" : null;
          }
          return null;
        }}
      />

      <div className="calendar-events-list">
        {eventsOnDate.length === 0 ? (
          <p>No events on this day.</p>
        ) : (
          eventsOnDate.map((ev) => (
            <div
              key={ev._id}
              className="calendar-event-card"
              onClick={() => navigate(`/event/${ev._id}`)}
            >
              {ev.img && (
                <img
                  src={ev.img}
                  alt={ev.title}
                  className="calendar-event-img"
                />
              )}
              <div className="calendar-event-info">
                <h4>{ev.title}</h4>
                <p>{ev.venue || ev.location}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Sidebar;
