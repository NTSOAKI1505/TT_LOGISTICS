const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const vehicleController = require('../controllers/vehicleController');

// 🚀 Routes
router.get('/', authMiddleware.protect, vehicleController.getAllVehicles);
router.get('/:id', authMiddleware.protect, vehicleController.getVehicleById);
router.post('/', authMiddleware.protect, authMiddleware.restrictTo('admin'), vehicleController.createVehicle);
router.put('/:id', authMiddleware.protect, authMiddleware.restrictTo('admin'), vehicleController.updateVehicle);
router.delete('/:id', authMiddleware.protect, authMiddleware.restrictTo('admin'), vehicleController.deleteVehicle);

module.exports = router;