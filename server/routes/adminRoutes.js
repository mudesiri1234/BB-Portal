const express = require("express");
const router = express.Router();

// Hardcoded admin (for demo purpose)
// Later, this can be moved into DB if you want multiple admins
const ADMIN_USER = {
  username: "admin",
  password: "admin123"  // ⚠️ For demo only, use bcrypt in real apps
};

// POST /api/admin/login
router.post("/login", (req, res) => {
  const { username, password } = req.body;

  if (username === ADMIN_USER.username && password === ADMIN_USER.password) {
    return res.json({ success: true, message: "Login successful" });
  } else {
    return res.status(401).json({ success: false, error: "Invalid credentials" });
  }
});

module.exports = router;
