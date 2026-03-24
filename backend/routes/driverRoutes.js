const express = require('express');
const router = express.Router();
const driverController = require('../controllers/driverController');
const authMiddleware = require('../middleware/authMiddleware');

// Routes
router.get('/', authMiddleware.protect, driverController.getAllDrivers);
router.get('/:id', authMiddleware.protect, driverController.getDriverById);
router.post('/', authMiddleware.protect, authMiddleware.restrictTo('admin'), driverController.createDriver);
router.put('/:id', authMiddleware.protect, authMiddleware.restrictTo('admin'), driverController.updateDriver);
router.delete('/:id', authMiddleware.protect, authMiddleware.restrictTo('admin'), driverController.deleteDriver);

module.exports = router;