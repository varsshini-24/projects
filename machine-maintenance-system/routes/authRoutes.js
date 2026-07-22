const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

// ✅ Seed demo users (run once)
router.get("/seed", async (req, res) => {
  try {
    const demo = [
      { username: "admin", role: "Admin" },
      { username: "operator", role: "Operator" },
      { username: "tech", role: "Technician" }
    ];

    for (const u of demo) {
      const exists = await User.findOne({ username: u.username });
      if (!exists) {
        const passwordHash = await bcrypt.hash("1234", 10);
        await User.create({ username: u.username, passwordHash, role: u.role });
      }
    }

    res.json({ message: "Seeded demo users: admin/operator/tech (password 1234)" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ✅ Login
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ message: "username and password required" });

    const user = await User.findOne({ username: username.toLowerCase() });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { userId: user._id, username: user.username, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "lax"
    });

    res.json({ message: "Login success", role: user.role, username: user.username });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// ✅ Logout
router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out" });
});

module.exports = router;
