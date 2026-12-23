const express = require("express");
const router = express.Router();
const Event = require("../models/Event");

// Utility function to format a date to dd mm yyyy
const formatDate = (dateInput) => {
  const d = new Date(dateInput);
  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
};

// Utility function to parse dd mm yyyy → Date
const parseDate = (dateStr) => {
  const [day, month, year] = dateStr.split(" ").map(Number);
  return new Date(year, month - 1, day);
};

// ---------------- GET all events ----------------
router.get("/", async (req, res) => {
  try {
    const events = await Event.find();
    res.json(events);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ---------------- GET upcoming events (isUpcoming = true + future date) ----------------
router.get("/upcoming", async (req, res) => {
  try {
    const today = new Date();
    const events = await Event.find({ isUpcoming: true });

    const upcomingEvents = events
      .filter((ev) => parseDate(ev.date) >= today)
      .sort((a, b) => parseDate(a.date) - parseDate(b.date));

    res.status(200).json(upcomingEvents);
  } catch (err) {
    console.error("Error fetching upcoming events:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- POST new event ----------------
router.post("/", async (req, res) => {
  try {
    const { date, ...rest } = req.body;

    const newEvent = new Event({
      ...rest,
      date: formatDate(date), // store as dd mm yyyy
    });

    const savedEvent = await newEvent.save();
    res.status(201).json(savedEvent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ---------------- PUT update event ----------------
router.put("/:id", async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (updateData.date) {
      updateData.date = formatDate(updateData.date);
    }

    const updatedEvent = await Event.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    res.json(updatedEvent);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ---------------- DELETE event ----------------
router.delete("/:id", async (req, res) => {
  try {
    await Event.findByIdAndDelete(req.params.id);
    res.json({ message: "Event deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
