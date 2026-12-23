const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");

// ✅ POST: Create a new ticket
router.post("/", async (req, res) => {
  try {
    // Force newly created tickets to have status 'Upcoming' regardless of incoming payload
    // to avoid clients accidentally creating cancelled tickets.
    const ticketData = { ...req.body, status: "Upcoming" };
    const ticket = new Ticket(ticketData);
    const savedTicket = await ticket.save();
    res.status(201).json(savedTicket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET: Get booked seats for an event
router.get("/event/:eventId", async (req, res) => {
  try {
    const { eventId } = req.params;

    // Exclude cancelled tickets so seats from cancelled tickets become available again
    const tickets = await Ticket.find({ eventId, status: { $ne: "Cancelled" } });

    // Flatten seats from all non-cancelled tickets
    const bookedSeats = tickets.flatMap((t) => t.seats || []);

    // Deduplicate
    const uniqueSeats = Array.from(new Set(bookedSeats));

    res.status(200).json(uniqueSeats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET: Get tickets for a user (updated path)
router.get("/user/:userId", async (req, res) => {
  try {
    const tickets = await Ticket.find({ userId: req.params.userId }).sort({ createdAt: -1 });
    res.json(tickets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ PATCH: Cancel a ticket
router.patch("/cancel/:ticketId", async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.ticketId);
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });

    ticket.status = "Cancelled";
    const updatedTicket = await ticket.save();
    res.json(updatedTicket);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
