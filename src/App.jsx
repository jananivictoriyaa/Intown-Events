import React, { useState, useEffect, useContext } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import EventCard from "./EventCard";
import EventDetails from "./EventDetails";
import Menu from "./Menu";
import Booking from "./Booking";
import Sidebar from "./Sidebar";
import Login from "./Login";
import SignUp from "./Sign-Up";
import Confirmation from "./Confirmation";
import Payment from "./Payment";
import ForgotPassword from "./ForgotPassword";
import AdminPanel from "./AdminPanel";
import ManageUsers from "./ManageUsers";
import UserHistory from "./UserHistory";
import UserProfile from "./UserProfile";
import { UserProvider } from "./UserContext";
import { EventsProvider, EventsContext } from "./EventsContext";

const AppContent = () => {
  const { events } = useContext(EventsContext);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [filterValues, setFilterValues] = useState({ search: "", city: "", date: "" });

  useEffect(() => {
    setFilteredEvents(events || []);
  }, [events]);

  // 🧠 Date-based filter helper
  const matchesDateFilter = (eventDateStr, filter) => {
    if (!filter) return true;

    const [day, month, year] = eventDateStr.split(" ").map(Number);
    const eventDate = new Date(year, month - 1, day);

    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);

    const weekEnd = new Date();
    weekEnd.setDate(today.getDate() + 7);

    switch (filter.toLowerCase()) {
      case "today":
        return eventDate.toDateString() === today.toDateString();
      case "tomorrow":
        return eventDate.toDateString() === tomorrow.toDateString();
      case "this week":
        return eventDate >= today && eventDate <= weekEnd;
      default:
        return true;
    }
  };

  // 🔎 Apply all filters
  const handleFilter = ({ search, city, date }) => {
    setFilterValues({ search, city, date });

    if (!search && !city && !date) {
      setFilteredEvents(events || []);
      return;
    }

    const filtered = (events || []).filter((event) => {
      let match = true;
      if (search)
        match = match && event.title?.toLowerCase().includes(search.toLowerCase());
      if (city)
        match = match && event.location?.toLowerCase() === city.toLowerCase();
      if (date)
        match = match && matchesDateFilter(event.date, date);
      return match;
    });

    setFilteredEvents(filtered);
  };

  // 🧩 Group filtered events by category
  const groupedEvents = (filteredEvents.length ? filteredEvents : events || []).reduce(
    (acc, event) => {
      const category = event.category || "Uncategorized";
      if (!acc[category]) acc[category] = [];
      acc[category].push(event);
      return acc;
    },
    {}
  );

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/manageusers" element={<ManageUsers />} />
        <Route path="/userhistory/:email" element={<UserHistory />} />

        {/* User Routes */}
        <Route
          path="/home"
          element={
            <div className="App">
              <Menu onFilter={handleFilter} filterValues={filterValues} />
              <div className="main-layout">
                <div className="content-area">
                  {Object.keys(groupedEvents).length === 0 ? (
                    <p>No events found.</p>
                  ) : (
                    Object.keys(groupedEvents).map((category, index) => (
                      <div key={index} className="category-section">
                        <h2 className="category-title">{category}</h2>
                        <div className="event-list">
                          {groupedEvents[category].map((event) => (
                            <EventCard key={event._id} event={event} />
                          ))}
                        </div>
                      </div>
                    ))
                  )}
                </div>
                <Sidebar events={events || []} />
              </div>
            </div>
          }
        />

        <Route path="/profile" element={<UserProfile />} />
        <Route path="/booking/:id" element={<Booking />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/event/:id" element={<EventDetails />} />

        <Route path="*" element={<h2 style={{ textAlign: "center" }}>Page not found</h2>} />
      </Routes>
    </Router>
  );
};

const App = () => (
  <UserProvider>
    <EventsProvider>
      <AppContent />
    </EventsProvider>
  </UserProvider>
);

export default App;
