import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { EventsContext } from "./EventsContext";
import { UserContext } from "./UserContext";
import { apiUrl } from "./api";
import "./Booking.css";

const Booking = () => {
  const { events } = useContext(EventsContext);
  const { user } = useContext(UserContext);
  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) navigate("/");
  }, [user, navigate]);

  const event = events.find((ev) => ev._id === id);

  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);

  const layoutConfig = {
    rows: 7,
    cols: 15,
    vipRows: [1, 2],
    aisleCols: [5, 10],
    seatPrice: { vip: 300, regular: 100 },
  };

  const { rows, cols, vipRows, aisleCols, seatPrice } = layoutConfig;

  useEffect(() => {
    if (!event) return;
    let mounted = true;

    const fetchBookedSeats = async () => {
      try {
        const res = await fetch(apiUrl(`/api/tickets/event/${event._id}`));
        const data = await res.json();
        if (!mounted) return;
        setBookedSeats(data || []);
      } catch (err) {
        console.error("Error fetching booked seats:", err);
      }
    };

    fetchBookedSeats();
    const interval = setInterval(fetchBookedSeats, 5000);
    window.addEventListener("focus", fetchBookedSeats);

    return () => {
      mounted = false;
      clearInterval(interval);
      window.removeEventListener("focus", fetchBookedSeats);
    };
  }, [event]);

  const handleSeatClick = (row, col) => {
    const seatId = `${String.fromCharCode(64 + row)}${col}`;
    if (bookedSeats.includes(seatId)) return;
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((id) => id !== seatId) : [...prev, seatId]
    );
  };

  useEffect(() => {
    const price = selectedSeats.reduce((sum, id) => {
      const row = id.charCodeAt(0) - 64;
      return sum + (vipRows.includes(row) ? seatPrice.vip : seatPrice.regular);
    }, 0);
    setTotalPrice(price);
  }, [selectedSeats, vipRows, seatPrice]);

  const handleConfirmBooking = async () => {
    if (selectedSeats.length === 0) return alert("Please select seats!");
    try {
      const res = await fetch(apiUrl(`/api/tickets/event/${event._id}`));
      const latestBooked = await res.json();
      const conflicts = selectedSeats.filter((s) => latestBooked.includes(s));

      if (conflicts.length > 0) {
        const remaining = selectedSeats.filter((s) => !conflicts.includes(s));
        setSelectedSeats(remaining);
        setTotalPrice(
          remaining.reduce((sum, id) => {
            const row = id.charCodeAt(0) - 64;
            return sum + (vipRows.includes(row) ? seatPrice.vip : seatPrice.regular);
          }, 0)
        );
        return alert(`The following seats were just booked: ${conflicts.join(", ")}`);
      }

      localStorage.setItem(
        "pendingBooking",
        JSON.stringify({ event, seats: selectedSeats, totalPrice })
      );
      navigate("/confirmation");
    } catch (err) {
      console.error("Error confirming booking:", err);
      alert("Unable to confirm booking. Try again.");
    }
  };

  if (!event) return <h2 style={{ textAlign: "center" }}>Event not found!</h2>;

  return (
    <div className="booking-wrapper">
      <div className="booking-container">
        {/* LEFT SIDE */}
        <div className="booking-left">
          <div className="booking-header">
            <img src={event.img} alt={event.title} className="booking-img" />
            <div className="booking-details">
              <h2>{event.title}</h2>
              <p><strong>Location:</strong> {event.location}</p>
              <p><strong>Time:</strong> {event.time}</p>
              <p><strong>Category:</strong> {event.category}</p>
            </div>
          </div>

          <div className="booking-summary">
            <p><strong>Selected Seats:</strong> {selectedSeats.join(", ")}</p>
            <p><strong>Total Price:</strong> ₹{totalPrice}</p>
          </div>

          <div className="booking-actions">
            <button className="back-btn" onClick={() => navigate(-1)}>Back</button>
            <button className="book-btn" onClick={handleConfirmBooking}>
              Confirm Booking
            </button>
          </div>
        </div>

        {/* DIVIDER */}
        <div className="booking-divider"></div>

        {/* RIGHT SIDE */}
        <div className="booking-right">
          <div className="screen-field">STAGE / FIELD</div>

          <div className="seat-grid">
            {[...Array(rows)].map((_, rowIndex) => (
              <div key={rowIndex} className="seat-row">
                {[...Array(cols)].map((_, colIndex) => {
                  const row = rowIndex + 1;
                  const col = colIndex + 1;
                  const seatId = `${String.fromCharCode(64 + row)}${col}`;
                  const isBooked = bookedSeats.includes(seatId);
                  const isSelected = selectedSeats.includes(seatId);
                  const isVIP = vipRows.includes(row);
                  const isAisle = aisleCols.includes(col);

                  let seatClass = "seat";
                  if (isAisle) seatClass = "seat aisle";
                  else if (isBooked) seatClass = "seat booked";
                  else if (isSelected) seatClass = "seat selected";
                  else if (isVIP) seatClass = "seat vip";

                  return (
                    <div
                      key={seatId}
                      className={seatClass}
                      onClick={() => !isAisle && handleSeatClick(row, col)}
                    >
                      {!isAisle && seatId}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          {/* LEGEND BELOW SEATS */}
          <div className="legend-container">
            <div className="legend-item">
              <div className="legend-color" style={{ borderColor: "#ffcc00" }}></div>
              <span>VIP</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ borderColor: "#e50914" }}></div>
              <span>Selected</span>
            </div>
            <div className="legend-item">
              <div className="legend-color" style={{ borderColor: "gray" }}></div>
              <span>Booked</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
