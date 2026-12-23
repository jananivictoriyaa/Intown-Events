import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { EventsContext } from "./EventsContext";
import "./EventDetails.css";

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { events } = useContext(EventsContext);

  const event = events.find((e) => e._id === id);

  if (!event) return <p>Event not found!</p>;

  // 🔹 Format "dd mm yyyy" → "dd-mm-yyyy"
  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    return dateStr.replace(/\s+/g, "-"); // replaces spaces with dashes
  };

  return (
    <div className="event-details-container">
      <div className="event-details-flex">
        {/* Image on the left */}
        <img
          src={event.img || "/images/default.jpg"}
          alt={event.title}
          className="event-details-img"
        />

        {/* Right side: text + buttons */}
        <div className="event-info-container">
          <div className="event-info">
            <h2>{event.title}</h2>
            <p><strong>Date:</strong> {formatDate(event.date)}</p>
            <p><strong>Time:</strong> {event.time || "N/A"}</p>
            <p><strong>Venue:</strong> {event.venue || "N/A"}</p>
            <p><strong>Location:</strong> {event.location || "N/A"}</p>
            <p><strong>Category:</strong> {event.category || "N/A"}</p>
            <p><strong>Description:</strong> {event.description || "N/A"}</p>
          </div>

          {/* Buttons at bottom of text */}
          <div className="buttons-container">
            <button className="event-btn" onClick={() => navigate(-1)}>
              Back
            </button>
            <button
              className="event-btn"
              onClick={() => navigate(`/booking/${event._id}`)}
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventDetails;
