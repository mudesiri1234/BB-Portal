const express = require("express");
const router = express.Router();
const Donor = require("../models/donorModel");

router.get("/test", (req, res) => {
  res.send("✅ Donor routes working");
});


// Donor Registration
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, bloodGroup, location, contact } = req.body;

    if (!name || !email || !password || !bloodGroup || !location || !contact) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // ✅ Check duplicate by email
    const existing = await Donor.findOne({ email });
    if (existing) {
      return res.status(400).json({ error: "Email already registered" });
    }

    const newDonor = new Donor({
      name,
      email,
      password,   // will be hashed automatically by donorModel pre-save hook
      bloodGroup,
      location,
      contact,
    });

    await newDonor.save();
    res.status(201).json({ success: true, message: "Donor registered successfully!" });
  } catch (err) {
    console.error("Error in donor registration:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// Donor Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const donor = await Donor.findOne({ email });
    if (!donor) {
      return res.status(400).json({ error: "Donor not found" });
    }

    const isMatch = await donor.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ error: "Invalid password" });
    }

    res.json({ success: true, message: "Login successful", donorId: donor._id });
  } catch (err) {
    console.error("Error in donor login:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ NEW: Get all donors (for admin dashboard)
router.get("/all", async (req, res) => {
  try {
    const donors = await Donor.find().sort({ createdAt: -1 });
    res.json(donors);
  } catch (err) {
    console.error("Error fetching donors:", err);
    res.status(500).json({ error: "Failed to fetch donors" });
  }
});

module.exports = router;
