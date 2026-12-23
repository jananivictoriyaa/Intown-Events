import React, { useState, useEffect } from "react";
import { jsPDF } from "jspdf";
import { apiUrl } from "./api";
import "./UserProfile.css";

const TicketsOverview = ({ userId, tickets: propTickets }) => {
  const [tickets, setTickets] = useState(propTickets || []);

  // Normalize today's date to midnight
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Parse "dd mm yyyy" format (with any separator)
  const parseTicketDate = (s) => {
    if (!s) return new Date(NaN);
    const parts = s.trim().split(/[-/.\s]/); // handles "01 11 2025" or "01-11-2025"
    if (parts.length === 3) {
      const [day, month, year] = parts.map((p) => parseInt(p, 10));
      const d = new Date(year, month - 1, day);
      d.setHours(0, 0, 0, 0);
      return d;
    }
    const fb = new Date(s);
    fb.setHours(0, 0, 0, 0);
    return fb;
  };

  // Fetch tickets if not provided as props
  useEffect(() => {
    if (propTickets) {
      setTickets(propTickets);
      return;
    }

    const fetchTickets = async () => {
      if (!userId) return;
      try {
        const res = await fetch(apiUrl(`/api/tickets/user/${userId}`));
        const data = await res.json();
        setTickets(data);
      } catch (err) {
        console.error("Error fetching tickets:", err);
      }
    };

    fetchTickets();
  }, [userId, propTickets]);

  // Generate PDF Ticket
  const generatePDF = (ticket) => {
    const doc = new jsPDF({ orientation: "portrait", unit: "pt", format: [400, 600] });

    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, 400, 600, "F");

    doc.setFillColor(229, 9, 20);
    doc.rect(0, 0, 400, 50, "F");
    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("Event Ticket", 200, 30, { align: "center" });

    if (ticket.img) {
  const imgType = ticket.img.endsWith(".png") ? "PNG" : "JPEG";

  const imgWidth = 170; // your chosen width
  const imgHeight = 150; // your chosen height

  const pageWidth = doc.internal.pageSize.getWidth();
  const xPos = (pageWidth - imgWidth) / 2; // centers the image

  doc.addImage(ticket.img, imgType, xPos, 60, imgWidth, imgHeight);
}

    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);
    doc.text(ticket.title, 200, 230, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);
    doc.text(`Date: ${ticket.date}`, 40, 255);
    doc.text(`Time: ${ticket.time}`, 40, 275);
    doc.text(`Location: ${ticket.location}`, 40, 295);
    doc.text(`Seats: ${ticket.seats?.join(", ") || "N/A"}`, 40, 315);
    doc.setFont("helvetica", "bold");
    doc.text(`Total Paid: Rs.${ticket.totalPrice}`, 40, 355);

    doc.setFont("helvetica", "italic");
    doc.setFontSize(11);
    doc.setTextColor(80, 80, 80);
    doc.text("Enjoy your event!", 200, 380, { align: "center" });

    doc.save(`ticket_${ticket.title.replace(/\s/g, "_")}.pdf`);
  };

  // Cancel Ticket
  const cancelTicket = async (ticketId) => {
    if (!window.confirm("Are you sure you want to cancel this ticket?")) return;

    try {
      const res = await fetch(apiUrl(`/api/tickets/cancel/${ticketId}`), {
        method: "PATCH",
      });
      const updatedTicket = await res.json();
      setTickets((prev) => prev.map((t) => (t._id === ticketId ? updatedTicket : t)));
      alert("Ticket cancelled successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to cancel ticket.");
    }
  };

  // Calculate time remaining
  const getTimeRemaining = (date) => {
    const total = date.getTime() - new Date().getTime();
    if (total <= 0) return null;
    
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    const hours = Math.floor((total % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((total % (1000 * 60 * 60)) / (1000 * 60));
    
    return `${days}d ${hours}h ${minutes}m`;
  };

  // Render Ticket Card
  const renderTicketCard = (ticket) => {
    const ticketDate = parseTicketDate(ticket.date);
    const timeLeft = getTimeRemaining(ticketDate);
    const isUpcoming = ticketDate >= today;

    return (
      <div className="ticket-card" key={ticket._id}>
        {ticket.img && <img className="ticket-img" src={ticket.img} alt={ticket.title} />}
        <div className="ticket-info">
          <h4>{ticket.title}</h4>
          <p><strong>Location:</strong> {ticket.location}</p>
          <p><strong>Date:</strong> {ticket.date}</p>
          <p><strong>Time:</strong> {ticket.time}</p>
          {timeLeft && <p><strong>Time Left:</strong> {timeLeft}</p>}
          <p><strong>Seats:</strong> {ticket.seats?.join(", ") || "N/A"}</p>
          <p className="ticket-price"><strong>Total:</strong> ₹{ticket.totalPrice}</p>

          <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
            <button className="ticket-btn" onClick={() => generatePDF(ticket)}>
              Download Ticket
            </button>
            {isUpcoming && ticket.status !== "Cancelled" && (
              <button
                className="ticket-btn cancel-btn"
                onClick={() => cancelTicket(ticket._id)}
              >
                Cancel Ticket
              </button>
            )}
          </div>
        </div>

        <div
          className="ticket-badge"
          style={{
            backgroundColor:
              ticket.status === "Cancelled"
                ? "#e50914" // red
                : isUpcoming
                ? "#28a745" // green
                : "#6c757d", // gray
            color: "#fff",
          }}
        >
          {ticket.status === "Cancelled"
            ? "Cancelled"
            : isUpcoming
            ? "Upcoming"
            : "Past"}
        </div>
      </div>
    );
  };

  // Separate tickets by date only (not status)
  const upcomingTickets = tickets.filter((t) => {
    const eventDate = parseTicketDate(t.date);
    return eventDate >= today;
  });

  const pastTickets = tickets.filter((t) => {
    const eventDate = parseTicketDate(t.date);
    return eventDate < today;
  });

  return (
    <div className="profile-section">
      <h3>🎟️ Tickets Overview</h3>

      {upcomingTickets.length > 0 && (
        <div>
          <h4>Upcoming Events</h4>
          {upcomingTickets.map(renderTicketCard)}
        </div>
      )}

      {pastTickets.length > 0 && (
        <div>
          <h4 style={{ marginTop: "20px" }}>Past Events</h4>
          {pastTickets.map(renderTicketCard)}
        </div>
      )}

      {upcomingTickets.length === 0 && pastTickets.length === 0 && (
        <p>No booked tickets yet.</p>
      )}
    </div>
  );
};

export default TicketsOverview;
