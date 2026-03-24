// routes/authRoutes.js
const express = require("express");
const {
  signup,
  login,
  getCurrentUser,
  changePassword,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

// Public routes
router.post("/signup", signup);
router.post("/login", login);

// Protected routes
router.get("/me", protect, getCurrentUser);
router.patch("/change-password", protect, changePassword);

module.exports = router;