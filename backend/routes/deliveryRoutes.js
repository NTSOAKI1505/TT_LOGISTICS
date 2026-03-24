// backend/routes/deliveryRoutes.js
const express = require("express");
const router = express.Router();
const deliveryController = require("../controllers/deliveryController");
const authMiddleware = require("../middleware/authMiddleware");

// Delivery routes
router.get("/", authMiddleware.protect, deliveryController.getAllDeliveries);
router.get("/:id", authMiddleware.protect, deliveryController.getDeliveryById);
router.post("/", authMiddleware.protect, authMiddleware.restrictTo("admin"), deliveryController.createDelivery);
router.put("/:id", authMiddleware.protect, authMiddleware.restrictTo("admin"), deliveryController.updateDelivery);
router.delete("/:id", authMiddleware.protect, authMiddleware.restrictTo("admin"), deliveryController.deleteDelivery);

module.exports = router;