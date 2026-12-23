import React from "react";
import { useNavigate } from "react-router-dom";

const EventCard = ({ event }) => {
  const navigate = useNavigate();

  if (!event || !event._id) return null; // safeguard

  return (
    <div
      className="event-card"
      onClick={() => navigate(`/event/${event._id}`)}
      style={{ position: "relative", cursor: "pointer" }}
    >
      <img src={event.img || "/images/default.jpg"} alt={event.title} className="event-image" />

      {/* Overlay title */}
      <div className="event-title-overlay">{event.title}</div>

      {/* Premium badge */}
      {event.isPremium && (
        <div
          style={{
            position: "absolute",
            top: "8px",
            right: "8px",
            background: "#ffcc00",
            color: "#000",
            padding: "2px 6px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: "bold",
            textTransform: "uppercase",
          }}
        >
          Premium
        </div>
      )}
    </div>
  );
};

export default EventCard;
