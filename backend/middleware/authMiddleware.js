// middleware/authMiddleware.js
const jwt = require("jsonwebtoken");
const db = require("../config/db");

// ✅ Protect routes
exports.protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) return res.status(401).json({ message: "Not authorized, no token" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const [rows] = await db.query(
      "SELECT id, firstName, lastName, email, role FROM users WHERE id = ?",
      [decoded.id]
    );

    if (!rows.length) return res.status(404).json({ message: "User not found" });

    req.user = rows[0]; // attach user to request
    next();
  } catch (err) {
    console.error("Auth middleware error:", err);
    res.status(401).json({ message: "Not authorized, token failed" });
  }
};

// ✅ Role-based authorization
exports.restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "You do not have permission" });
    }
    next();
  };
};