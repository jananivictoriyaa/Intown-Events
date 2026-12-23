// server.js
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
const allowedOrigins = process.env.CORS_ORIGIN
  ? process.env.CORS_ORIGIN.split(",").map((origin) => origin.trim())
  : "*";

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

// Connect to MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

// Import routes
const userRoutes = require("./routes/User");
const eventRoutes = require("./routes/Event");
// bookingRoutes removed: Booking collection consolidated into tickets
const ticketRoutes = require("./routes/Ticket"); // <-- added
//admin js
const adminRoutes = require("./routes/Admin");

// Use routes
app.use("/api/users", userRoutes);
app.use("/api/events", eventRoutes);
// bookingRoutes removed: no longer mounting /api/booking
app.use("/api/tickets", ticketRoutes); // <-- added
app.use("/api/admin", adminRoutes);


// Test route
app.get("/", (req, res) => res.send("Backend is running"));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
