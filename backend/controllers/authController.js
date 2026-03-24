// controllers/authController.js
const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Sign JWT token
const signToken = (userId, role) =>
  jwt.sign({ id: userId, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

// ✅ Signup
exports.signup = async (req, res) => {
  try {
    const { firstName, lastName, email, password, passwordConfirm, role } = req.body;
    if (!firstName || !lastName || !email || !password || !passwordConfirm)
      return res.status(400).json({ message: "All fields are required" });

    if (password !== passwordConfirm)
      return res.status(400).json({ message: "Passwords do not match" });

    // Check if user exists
    const [existing] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (existing.length) return res.status(400).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 12);

    // Insert user
    const [result] = await db.query(
      "INSERT INTO users (firstName, lastName, email, password, role) VALUES (?, ?, ?, ?, ?)",
      [firstName, lastName, email, hashedPassword, role || "user"]
    );

    const token = signToken(result.insertId, role || "user");

    res.status(201).json({
      status: "success",
      token,
      user: { id: result.insertId, firstName, lastName, email, role: role || "user" },
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email and password required" });

    const [rows] = await db.query("SELECT * FROM users WHERE email = ?", [email]);
    if (!rows.length) return res.status(404).json({ message: "User not found" });

    const user = rows[0];
    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) return res.status(401).json({ message: "Invalid credentials" });

    const token = signToken(user.id, user.role);

    res.json({
      status: "success",
      token,
      user: { id: user.id, firstName: user.firstName, lastName: user.lastName, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Get current logged-in user
exports.getCurrentUser = async (req, res) => {
  try {
    res.json({ user: req.user });
  } catch (err) {
    console.error("GetCurrentUser error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Change password
exports.changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, newPasswordConfirm } = req.body;
    if (!currentPassword || !newPassword || !newPasswordConfirm)
      return res.status(400).json({ message: "All fields are required" });

    if (newPassword !== newPasswordConfirm)
      return res.status(400).json({ message: "New passwords do not match" });

    const [rows] = await db.query("SELECT password FROM users WHERE id = ?", [req.user.id]);
    if (!rows.length) return res.status(404).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(currentPassword, rows[0].password);
    if (!isMatch) return res.status(401).json({ message: "Current password is incorrect" });

    const hashedPassword = await bcrypt.hash(newPassword, 12);
    await db.query("UPDATE users SET password = ? WHERE id = ?", [hashedPassword, req.user.id]);

    res.status(200).json({ status: "success", message: "Password updated successfully" });
  } catch (err) {
    console.error("ChangePassword error:", err);
    res.status(500).json({ message: "Server error" });
  }
};