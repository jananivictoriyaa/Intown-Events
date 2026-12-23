import React, { useEffect, useState } from "react";
import { apiUrl } from "./api";
import "./EventBookings.css";

const EventBookings = () => {
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch(apiUrl("/api/admin/event-bookings"));
        const data = await res.json();
        setStats(data);
      } catch (err) {
        console.error("Error fetching booking stats:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  // ✅ Helper function to safely format date as dd-mm-yyyy
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";

    // If stored as "dd mm yyyy" or "dd/mm/yyyy"
    const parts = dateString.split(/[-/ ]/);
    if (parts.length === 3 && parts[0].length === 2) {
      return `${parts[0]}-${parts[1]}-${parts[2]}`;
    }

    // Otherwise, assume ISO format (2025-10-30)
    const d = new Date(dateString);
    if (isNaN(d)) return "Invalid Date";
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  if (loading) {
    return <p>Loading event stats...</p>;
  }

  return (
    <div className="admin-bookings">
      <h2>Event Booking Overview</h2>
      {stats.length > 0 ? (
        <table className="event-table">
          <thead>
            <tr>
              <th>Event</th>
              <th>Category</th>
              <th>Date</th>
              <th>Tickets Booked</th>
              <th>Total Capacity</th>
            </tr>
          </thead>
          <tbody>
            {stats.map((e) => (
              <tr key={e.eventId}>
                <td>{e.title}</td>
                <td>{e.category}</td>
                <td>{formatDate(e.date)}</td>
                <td>{e.totalBooked}</td>
                <td>{e.capacity}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No bookings yet.</p>
      )}
    </div>
  );
};

export default EventBookings;
