import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";
import "./Confirmation.css";

const Confirmation = () => {
  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const pendingBooking = JSON.parse(localStorage.getItem("pendingBooking") || "null");

  useEffect(() => {
    if (!user) navigate("/"); // redirect to login if not logged in
    if (!pendingBooking) navigate("/home"); // redirect if no booking
  }, [user, navigate, pendingBooking]);

  if (!pendingBooking) return null;

  const { event, seats, totalPrice } = pendingBooking;

  const handleProceedToPayment = () => {
    navigate("/payment");
  };

  return (
    <div className="confirmation-container">
      <h2>Confirmation </h2>
      <div className="confirmation-card">
        <img src={event.img} alt={event.title} />
        <div className="confirmation-details">
          <p><strong>Event:</strong> {event.title}</p>
          <p><strong>Location:</strong> {event.location}</p>
          <p><strong>Time:</strong> {event.time}</p>
          <p><strong>Seats:</strong> {seats.join(", ")}</p>
          <p><strong>Total Price:</strong> ₹{totalPrice}</p>

          <div style={{ marginTop: "20px" }}>
            <button className="back-btn" onClick={() => navigate(-1)}>Back</button>
            <button className="book-btn" onClick={handleProceedToPayment} style={{ marginLeft: "15px" }}>
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
