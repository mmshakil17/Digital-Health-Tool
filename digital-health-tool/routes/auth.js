const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

// Dummy user store
let users = [];

// Register route
router.post("/register", (req, res) => {
  const { username, password } = req.body;

  // Check if user already exists
  const existingUser = users.find(user => user.username === username);
  if (existingUser) {
    return res.status(400).json({ error: "User already exists" });
  }

  const newUser = {
    id: users.length + 1,
    username,
    password, // ⚠ In production, always hash this!
  };

  users.push(newUser);
  return res.status(201).json({ message: "User registered" });
});

// Login route
router.post("/login", (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);

  if (user) {
    const token = jwt.sign(
      { id: user.id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    return res.json({ token });
  }

  return res.status(401).json({ error: "Invalid credentials" });
});

module.exports = router;