// backend/models/deliveryModel.js
const db = require("../config/db");

// Get all deliveries
exports.getAll = async () => {
  const [rows] = await db.promise().query("SELECT * FROM delivery");
  return rows;
};

// Get delivery by ID
exports.getById = async (id) => {
  const [rows] = await db.promise().query("SELECT * FROM delivery WHERE delivery_id = ?", [id]);
  return rows[0];
};

// Create delivery
exports.create = async (delivery) => {
  const { delivery_date, origin, destination, delivery_status, client_id, vehicle_id } = delivery;
  const [result] = await db.promise().query(
    "INSERT INTO delivery (delivery_date, origin, destination, delivery_status, client_id, vehicle_id) VALUES (?, ?, ?, ?, ?, ?)",
    [delivery_date, origin, destination, delivery_status, client_id, vehicle_id]
  );
  return result;
};

// Update delivery
exports.update = async (id, delivery) => {
  const { delivery_date, origin, destination, delivery_status, client_id, vehicle_id } = delivery;
  const [result] = await db.promise().query(
    "UPDATE delivery SET delivery_date=?, origin=?, destination=?, delivery_status=?, client_id=?, vehicle_id=? WHERE delivery_id=?",
    [delivery_date, origin, destination, delivery_status, client_id, vehicle_id, id]
  );
  return result;
};

// Delete delivery
exports.delete = async (id) => {
  const [result] = await db.promise().query("DELETE FROM delivery WHERE delivery_id=?", [id]);
  return result;
};