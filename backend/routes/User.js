const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ---------------- Signup ----------------
router.post("/signup", async (req, res) => {
  const { name, email, password, phone, city, avatar } = req.body;

  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "Email exists" });

    const newUser = new User({ name, email, password, phone, city, avatar });
    await newUser.save();

    res.status(201).json({ message: "User created successfully", _id: newUser._id });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- Login ----------------
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    // Admin login
    if (email === "admin@1234" && password === "1234") {
      return res.status(200).json({ name: "Admin", email, role: "admin" });
    }

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid email or password" });

    const isMatch = await user.comparePassword(password);
    if (!isMatch) return res.status(401).json({ message: "Invalid email or password" });

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      city: user.city,
      phone: user.phone,
      role: user.role,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- Get user by ID (for Payment.jsx) ----------------
router.get("/me/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.status(200).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      avatar: user.avatar,
      city: user.city,
      phone: user.phone,
      role: user.role,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

// ---------------- Get all users (for Admin Panel) ----------------

router.get("/", async (req, res) => {
  try {
    const users = await User.find({}, "name email phone city");
    res.status(200).json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ message: "Server error" });
  }
});


// PUT - update user info
router.put("/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updatedUser);
  } catch (err) {
    res.status(500).json({ error: "Failed to update user" });
  }
});
module.exports = router;
