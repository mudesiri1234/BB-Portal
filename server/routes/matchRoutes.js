const express = require("express");
const Donor = require("../models/donorModel");
const Request = require("../models/requestModel");

const router = express.Router();

// ✅ GET matches between requests & donors
router.get("/", async (req, res) => {
  try {
    const requests = await Request.find();
    const donors = await Donor.find();

    const matches = requests.map((req) => {
      const compatibleDonors = donors.filter(
        (d) => d.bloodGroup === req.bloodGroup
      );
      return { request: req, donors: compatibleDonors };
    });

    res.json(matches);
  } catch (err) {
    console.error("Error matching:", err);
    res.status(500).json({ error: "Server error while matching" });
  }
});

module.exports = router;
