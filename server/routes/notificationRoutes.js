const express = require("express");
const router = express.Router();
const Notification = require("../models/notificationModel");

// Get notifications for a donor
router.get("/:donorId", async (req, res) => {
  try {
    const notes = await Notification.find({ donorId: req.params.donorId })
      .sort({ createdAt: -1 });
    res.json(notes);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch notifications" });
  }
});

// Mark as read
router.put("/:id/read", async (req, res) => {
  try {
    const updated = await Notification.findByIdAndUpdate(
      req.params.id,
      { isRead: true },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to update notification" });
  }
});

module.exports = router;
