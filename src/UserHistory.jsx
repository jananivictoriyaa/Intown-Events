// src/components/Admin/UserHistory.jsx
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { apiUrl } from "./api";
import "./UserHistory.css";

const UserHistory = () => {
  const { email } = useParams(); // email as user identifier
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Fetch user list from backend and then fetch tickets for that user
    const fetchData = async () => {
      try {
        const res = await fetch(apiUrl("/api/users"));
        const users = await res.json();
        const foundUser = users.find((u) => u.email === email);
        setUser(foundUser);

        if (foundUser) {
          const tRes = await fetch(apiUrl(`/api/tickets/user/${foundUser._id}`));
          const tickets = await tRes.json();
          // normalize to previous booking shape where possible
          const mapped = tickets.map(t => ({
            eventTitle: t.title,
            date: t.date,
            time: t.time,
            status: t.status,
          }));
          setBookings(mapped);
        }
      } catch (err) {
        console.error("Error fetching user history:", err);
      }
    };

    fetchData();
  }, [email]);

  const currentDate = new Date();
  const past = bookings.filter((b) => new Date(b.date) < currentDate);
  const upcoming = bookings.filter((b) => new Date(b.date) >= currentDate);

  return (
    <div className="user-history">
      {user ? (
        <>
          <h2>{user.name} — Booking History</h2>
          <Link to="/manageusers" className="back-link">← Back to Users</Link>

          <div className="history-section">
            <h3>Upcoming Events</h3>
            {upcoming.length > 0 ? (
              <ul>
                {upcoming.map((b, idx) => (
                  <li key={idx}>
                    <strong>{b.eventTitle}</strong> — {b.date} @ {b.time}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No upcoming events.</p>
            )}
          </div>

          <div className="history-section">
            <h3>Past Events</h3>
            {past.length > 0 ? (
              <ul>
                {past.map((b, idx) => (
                  <li key={idx}>
                    <strong>{b.eventTitle}</strong> — {b.date} @ {b.time}
                  </li>
                ))}
              </ul>
            ) : (
              <p>No past events.</p>
            )}
          </div>
        </>
      ) : (
        <p>User not found.</p>
      )}
    </div>
  );
};

export default UserHistory;
