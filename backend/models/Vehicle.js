// models/vehicle.js
const db = require('../config/db'); // your MySQL connection

const Vehicle = {
  // Get all vehicles
  getAll: (callback) => {
    const query = 'SELECT * FROM vehicle';
    db.query(query, callback);
  },

  // Get a vehicle by ID
  getById: (id, callback) => {
    const query = 'SELECT * FROM vehicle WHERE vehicle_id = ?';
    db.query(query, [id], callback);
  },

  // Create a new vehicle (manually generate vehicle_id)
  create: (vehicle, callback) => {
    const { registration_number, vehicle_type, capacity, purchase_date, depot_id } = vehicle;

    // Get max vehicle_id first
    db.query('SELECT MAX(vehicle_id) AS maxId FROM vehicle', (err, rows) => {
      if (err) return callback(err);

      const vehicle_id = (rows[0].maxId || 0) + 1;

      const query = 'INSERT INTO vehicle (vehicle_id, registration_number, vehicle_type, capacity, purchase_date, depot_id) VALUES (?, ?, ?, ?, ?, ?)';
      db.query(query, [vehicle_id, registration_number, vehicle_type, capacity, purchase_date, depot_id], callback);
    });
  },

  // Update a vehicle
  update: (id, vehicle, callback) => {
    const { registration_number, vehicle_type, capacity, purchase_date, depot_id } = vehicle;
    const query = 'UPDATE vehicle SET registration_number=?, vehicle_type=?, capacity=?, purchase_date=?, depot_id=? WHERE vehicle_id=?';
    db.query(query, [registration_number, vehicle_type, capacity, purchase_date, depot_id, id], callback);
  },

  // Delete a vehicle
  delete: (id, callback) => {
    const query = 'DELETE FROM vehicle WHERE vehicle_id = ?';
    db.query(query, [id], callback);
  }
};

module.exports = Vehicle;