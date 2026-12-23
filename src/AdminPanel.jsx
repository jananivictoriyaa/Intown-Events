import React, { useState, useEffect, useContext, useCallback } from "react";
import axios from "axios";

import AdminForm from "./AdminForm";
import AdminEventCard from "./AdminEventCard";
import ManageUsers from "./ManageUsers";
import EventBookings from "./EventBookings"; // ✅ new import
import { EventsContext } from "./EventsContext";
import "./AdminPanel.css";

const AdminPanel = () => {
  const { events, setEvents } = useContext(EventsContext);
  const [activeTab, setActiveTab] = useState("events");

  const [form, setForm] = useState({
    title: "",
    category: "",
    newCategory: "",
    date: "",
    time: "",
    location: "",
    venue: "",
    description: "",
    isPremium: false,
    isUpcoming: false,
    img: "",
  });

  const [categories, setCategories] = useState([]);
  const [editingIndex, setEditingIndex] = useState(null);

  // Fetch events
  const fetchEvents = useCallback(async () => {
    try {
      const res = await axios.get("/api/events");
      setEvents(res.data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  }, [setEvents]);

  useEffect(() => {
    fetchEvents();
  }, [fetchEvents]);

  // Update categories whenever events change
  useEffect(() => {
    const uniqueCategories = Array.from(new Set(events.map(ev => ev.category)));
    setCategories(uniqueCategories);
  }, [events]);

  // Reset form fields
  const resetForm = () => {
    setForm({
      title: "",
      category: "",
      newCategory: "",
      date: "",
      time: "",
      location: "",
      venue: "",
      description: "",
      isPremium: false,
      isUpcoming: false,
      img: "",
    });
    setEditingIndex(null);
  };

  // Edit event
  const handleEdit = (index) => {
    const ev = events[index];
    setForm({
      ...ev,
      date: ev.date ? new Date(ev.date).toISOString().split("T")[0] : "",
    });
    setEditingIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete event
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      try {
        await axios.delete(`/api/events/${id}`);
        await fetchEvents();
      } catch (err) {
        console.error("Delete error:", err);
      }
    }
  };

  // Add or update event
  const handleFormSubmit = async (newEvent) => {
    try {
      if (editingIndex !== null) {
        await axios.put(`/api/events/${events[editingIndex]._id}`, newEvent);
      } else {
        await axios.post("/api/events", newEvent);
      }
      await fetchEvents();
      resetForm();
    } catch (err) {
      console.error("Submit error:", err);
    }
  };

  return (
    <div className="admin-panel">
      <h2>Admin Panel</h2>

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          onClick={() => setActiveTab("events")}
          className={activeTab === "events" ? "active" : ""}
        >
          Manage Events
        </button>

        <button
          onClick={() => setActiveTab("users")}
          className={activeTab === "users" ? "active" : ""}
        >
          Manage Users
        </button>

        <button
          onClick={() => setActiveTab("bookings")}
          className={activeTab === "bookings" ? "active" : ""}
        >
          Event Bookings
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === "events" && (
        <div className="admin-main">
          <AdminForm
            form={form}
            setForm={setForm}
            categories={categories}
            editingIndex={editingIndex}
            setEditingIndex={setEditingIndex}
            onSubmit={handleFormSubmit}
          />

          {/* Display events category-wise */}
          {categories.map((category) => {
            const eventsInCategory = events.filter(ev => ev.category === category);
            return (
              <div key={category} className="category-group">
                <h3 className="category-title">{category}</h3>
                <div className="events-grid">
                  {eventsInCategory.map((ev) => (
                    <AdminEventCard
                      key={ev._id}
                      event={ev}
                      onEdit={() => handleEdit(events.findIndex(e => e._id === ev._id))}
                      onDelete={() => handleDelete(ev._id)}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === "users" && <ManageUsers />}

      {activeTab === "bookings" && <EventBookings />} {/* ✅ integrated here */}
    </div>
  );
};

export default AdminPanel;
