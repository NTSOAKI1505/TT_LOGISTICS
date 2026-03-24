// controllers/vehicleController.js
const Vehicle = require('../models/Vehicle');

// Get all vehicles
exports.getAllVehicles = (req, res) => {
  Vehicle.getAll((err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Server error' });
    }
    res.json(rows);
  });
};

// Get a single vehicle by ID
exports.getVehicleById = (req, res) => {
  const { id } = req.params;
  Vehicle.getById(id, (err, rows) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Server error' });
    }
    if (!rows.length) return res.status(404).json({ message: 'Vehicle not found' });
    res.json(rows[0]);
  });
};

// Create a new vehicle
exports.createVehicle = (req, res) => {
  const vehicleData = req.body;
  Vehicle.create(vehicleData, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Server error' });
    }
    res.status(201).json({ message: 'Vehicle added', vehicleId: result.insertId });
  });
};

// Update a vehicle
exports.updateVehicle = (req, res) => {
  const { id } = req.params;
  const vehicleData = req.body;
  Vehicle.update(id, vehicleData, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Server error' });
    }
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Vehicle not found' });
    res.json({ message: 'Vehicle updated' });
  });
};

// Delete a vehicle
exports.deleteVehicle = (req, res) => {
  const { id } = req.params;
  Vehicle.delete(id, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Server error' });
    }
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Vehicle not found' });
    res.json({ message: 'Vehicle deleted' });
  });
};