import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { apiUrl } from "./api";
import "./Payment.css";

const Payment = ({ onTicketBooked }) => {
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("UPI");
  const [currentUser, setCurrentUser] = useState(null);
  const [pendingBooking, setPendingBooking] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [showToast, setShowToast] = useState(false);

  // Load pending booking and user data
  useEffect(() => {
    const booking = JSON.parse(localStorage.getItem("pendingBooking") || "null");
    setPendingBooking(booking);

    const fetchUser = async () => {
      try {
        const storedUser = JSON.parse(localStorage.getItem("user") || "null");
        if (!storedUser?._id) {
          navigate("/login");
          return;
        }

        const res = await fetch(apiUrl(`/api/users/me/${storedUser._id}`));
        const data = await res.json();

        if (res.ok) setCurrentUser(data);
        else {
          alert("Failed to fetch user data");
          navigate("/login");
        }
      } catch (err) {
        console.error("Error fetching user:", err);
        navigate("/login");
      } finally {
        setIsLoading(false);
      }
    };

    fetchUser();
  }, [navigate]);

  // Payment handling
  const handlePayment = async () => {
    if (!currentUser || !pendingBooking) return;
    setIsProcessing(true);

    try {
      const { event, seats, totalPrice } = pendingBooking;

      const res = await fetch(apiUrl("/api/tickets"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: currentUser._id,
          eventId: event._id,
          title: event.title,
          date: event.date || new Date().toLocaleDateString(),
          time: event.time,
          location: event.location,
          img: event.img,
          seats,
          totalPrice,
          paymentMethod,
        }),
      });

      const newTicket = await res.json();

      if (res.ok) {
        // show toast instead of alert
        setToastMessage("✅ Payment successful! Ticket booked.");
        setShowToast(true);

        // remove pending booking
        localStorage.removeItem("pendingBooking");

        // Notify parent component (if provided) to update tickets list
        if (onTicketBooked) onTicketBooked(newTicket);

        // auto-hide toast and navigate after short delay
        setTimeout(() => {
          setShowToast(false);
          navigate("/profile");
        }, 1400);
      } else {
        alert("Error saving ticket: " + (newTicket.message || "Unknown error"));
      }
    } catch (err) {
      console.error(err);
      alert("Something went wrong. Try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (isLoading) return <h2 style={{ textAlign: "center" }}>Loading user...</h2>;
  if (!pendingBooking) return <h2 style={{ textAlign: "center" }}>No pending booking found!</h2>;

  return (
    <div className="payment-container">
      {showToast && (
        <div
          style={{
            position: "fixed",
            bottom: 20,
            right: 20,
            background: "#28a745",
            color: "#fff",
            padding: "12px 16px",
            borderRadius: 8,
            boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
            zIndex: 9999,
          }}
        >
          {toastMessage}
        </div>
      )}
      <h2>Payment</h2>
      <div className="payment-summary">
        <p><strong>Event:</strong> {pendingBooking.event.title}</p>
        <p><strong>Seats:</strong> {pendingBooking.seats.join(", ")}</p>
        <p><strong>Total Price:</strong> ₹{pendingBooking.totalPrice}</p>
      </div>

      <div className="payment-options">
        <h3>Select Payment Method:</h3>
        <label>
          <input type="radio" value="UPI" checked={paymentMethod === "UPI"} onChange={e => setPaymentMethod(e.target.value)} /> UPI
        </label>
        <label>
          <input type="radio" value="Net Banking" checked={paymentMethod === "Net Banking"} onChange={e => setPaymentMethod(e.target.value)} /> Net Banking
        </label>
        <label>
          <input type="radio" value="Card" checked={paymentMethod === "Card"} onChange={e => setPaymentMethod(e.target.value)} /> Card
        </label>
      </div>

      <div className="payment-actions">
        <button className="back-btn" onClick={() => navigate(-1)}>Back</button>
        <button className="book-btn" onClick={handlePayment} style={{ marginLeft: "15px" }} disabled={!currentUser || isProcessing}>
          {isProcessing ? "Processing..." : "Confirm Payment"}
        </button>
      </div>
    </div>
  );
};

export default Payment;
