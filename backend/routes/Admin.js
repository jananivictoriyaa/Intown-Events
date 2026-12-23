const express = require("express");
const router = express.Router();
const Ticket = require("../models/Ticket");
const Event = require("../models/Event");

// 💡 Define a single uniform seating capacity
const UNIFORM_CAPACITY = 119;

// 📊 Route: Get total tickets booked per event + total capacity
router.get("/event-bookings", async (req, res) => {
  try {
    const stats = await Ticket.aggregate([
      {
        $group: {
          _id: "$eventId",
          totalBooked: { $sum: { $size: "$seats" } }, // count total booked seats
        },
      },
      {
        $lookup: {
          from: "events",
          localField: "_id",
          foreignField: "_id",
          as: "eventDetails",
        },
      },
      { $unwind: "$eventDetails" },
      {
        $project: {
          _id: 0,
          eventId: "$eventDetails._id",
          title: "$eventDetails.title",
          category: "$eventDetails.category",
          date: "$eventDetails.date",
          totalBooked: 1,
        },
      },
      { $sort: { date: 1 } },
    ]);

    // Add uniform capacity
    const enrichedStats = stats.map((e) => ({
      ...e,
      capacity: UNIFORM_CAPACITY,
    }));

    res.json(enrichedStats);
  } catch (error) {
    console.error("Error fetching event booking stats:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
