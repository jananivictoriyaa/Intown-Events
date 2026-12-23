import React, { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import { apiUrl } from "./api";

const UpcomingEventsContainer = () => {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await fetch(apiUrl("/api/events/upcoming"));
        const data = await res.json();
        setEvents(data);
      } catch (err) {
        console.error("Error fetching upcoming events:", err);
      }
    };
    fetchEvents();
  }, []);

  return <Sidebar events={events} />;
};

export default UpcomingEventsContainer;
