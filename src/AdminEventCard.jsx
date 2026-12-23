import React from "react";
import "./AdminPanel.css"; // Reuse the same CSS styles

const EventCard = ({ event, onEdit, onDelete }) => {
  return (
    <div className="admin-event-card">
      {/* Premium Badge */}
      {event.isPremium && <div className="premium-badge">Premium</div>}

      {/* Event Image */}
      <img src={event.img || "/images/default.jpg"} alt={event.title} />

      {/* Event Details */}
      <h4>{event.title}</h4>
      <p>
        <strong>Category:</strong> {event.category}
      </p>
      <p>
        <strong>Date:</strong> {event.date}
      </p>
      <p>
        <strong>Time:</strong> {event.time}
      </p>
      <p>
           <strong>Venue:</strong> {event.venue || "N/A"}

      </p>
      <p>
        <strong>Location:</strong> {event.location}
      </p>
      <p className="event-desc">
        {event.description?.length > 100
          ? event.description.substring(0, 100) + "..."
          : event.description}
      </p>

      {/* Action Buttons (Edit / Delete) */}
      {(onEdit || onDelete) && (
        <div className="actions">
          {onEdit && (
            <button className="edit" onClick={onEdit}>
              Edit
            </button>
          )}
          {onDelete && (
            <button className="delete" onClick={onDelete}>
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default EventCard;
