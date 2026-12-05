const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");

const donorRoutes = require("./routes/donorRoutes");
const requestRoutes = require("./routes/requestRoutes");
const matchRoutes = require("./routes/matchRoutes");
const adminRoutes = require("./routes/adminRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
// import donor & request models for matching

const app = express();
const Donor = require("./models/donorModel");
const Request = require("./models/requestModel");
// middleware
app.use(cors());
app.use(express.json());

// db (adjust URI to your db.js if you have one)
mongoose
  .connect("mongodb://127.0.0.1:27017/newbloodbank", { dbName: "newbloodbank" })
  .then(() => console.log("MongoDB connected"))
  .catch((e) => console.error("Mongo error:", e.message));

// routes
app.use("/api/donors", donorRoutes);
app.use("/api/requests", requestRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/notifications", require("./routes/notificationRoutes"));


// ------------------- NEW MATCHING API -------------------
app.get("/api/match", async (req, res) => {
  try {
    const donors = await Donor.find();
    const requests = await Request.find();

    const matches = requests.map((req) => {
      const availableDonors = donors.filter(
        (d) =>
          d.bloodGroup === req.bloodGroup &&
          d.location.toLowerCase() === req.location.toLowerCase()
      );
      return {
        request: req,
        donors: availableDonors
      };
    });

    res.json(matches);
  } catch (err) {
    console.error("Error in /api/match:", err);
    res.status(500).json({ error: "Server error while matching" });
  }
});

// (optional) serve the client if you want via express
app.use(express.static(path.join(__dirname, "..", "client")));

const PORT = 5000;
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`)
);
