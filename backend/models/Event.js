const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    date: { type: String, required: true }, // dd mm yyyy format
    time: { type: String, required: true },
    venue:{ type: String, required: true },
    location: { type: String },
    category: { type: String, required: true },
    description: { type: String },
    isPremium: { type: Boolean, default: false },
    isUpcoming: { type: Boolean, default: false },
    img: { type: String },
  }
  // Removed timestamps
);

module.exports = mongoose.model("Event", eventSchema);
