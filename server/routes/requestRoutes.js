const express = require("express");
const router = express.Router();
const Request = require("../models/requestModel");
const Notification = require("../models/notificationModel"); // ✅ Add this
const Donor = require("../models/donorModel"); // ✅ Add this

// POST /api/requests/add
router.post("/add", async (req, res) => {
  try {
    const { patientName, bloodGroup, location, contact } = req.body;
    if (!patientName || !bloodGroup || !location || !contact) {
      return res.status(400).json({ error: "All fields are required" });
    }
    const newReq = await Request.create({ patientName, bloodGroup, location, contact });
    res.status(201).json(newReq);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add request" });
  }
});

// GET /api/requests/all
router.get("/all", async (_req, res) => {
  try {
    const reqs = await Request.find().sort({ createdAt: -1 });
    res.json(reqs);
  } catch {
    res.status(500).json({ error: "Failed to fetch requests" });
  }
});

// ✅ UPDATED: Approve a request & notify donors
router.put("/approve/:id", async (req, res) => {
  try {
    const request = await Request.findByIdAndUpdate(
      req.params.id,
      { status: "approved" },
      { new: true }
    );

    if (!request) return res.status(404).json({ error: "Request not found" });

    // ✅ Find matching donors
    const donors = await Donor.find({
      bloodGroup: request.bloodGroup,
      location: request.location
    });

    // ✅ Create notifications for each matching donor
    for (let donor of donors) {
      await Notification.create({
        donorId: donor._id,
        message: `Patient ${request.patientName} needs ${request.bloodGroup} blood at ${request.location}. Contact: ${request.contact}`
      });
    }

    res.json({ success: true, request });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to approve request" });
  }
});

// ✅ Reject a request
router.put("/reject/:id", async (req, res) => {
  try {
    const updated = await Request.findByIdAndUpdate(
      req.params.id,
      { status: "rejected" },
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "Request not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Failed to reject request" });
  }
});

module.exports = router;
