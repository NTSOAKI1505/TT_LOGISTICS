// controllers/driverController.js
const db = require('../config/db');

// ✅ Get all drivers
exports.getAllDrivers = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT p.*, 
             f.employee_number, f.salary, f.hire_date,
             c.contract_number, c.hourly_rate
      FROM person p
      LEFT JOIN full_time_driver f ON p.person_id = f.person_id
      LEFT JOIN contract_driver c ON p.person_id = c.person_id
    `);

    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ Get driver by ID
exports.getDriverById = async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await db.query(`
      SELECT p.*, 
             f.employee_number, f.salary, f.hire_date,
             c.contract_number, c.hourly_rate
      FROM person p
      LEFT JOIN full_time_driver f ON p.person_id = f.person_id
      LEFT JOIN contract_driver c ON p.person_id = c.person_id
      WHERE p.person_id = ?
    `, [id]);

    if (!rows.length) {
      return res.status(404).json({ message: 'Driver not found' });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ Create driver (handles FULL TIME + CONTRACT)
exports.createDriver = async (req, res) => {
  try {
    const {
      person_id,
      full_name,
      address,
      phone,
      date_of_birth,
      type,
      employee_number,
      salary,
      hire_date,
      contract_number,
      hourly_rate
    } = req.body;

    // 1️⃣ Insert into person
    await db.query(
      `INSERT INTO person (person_id, full_name, address, phone, date_of_birth)
       VALUES (?, ?, ?, ?, ?)`,
      [person_id, full_name, address, phone, date_of_birth]
    );

    // 2️⃣ Insert into subtype
    if (type === 'full_time') {
      await db.query(
        `INSERT INTO full_time_driver (person_id, employee_number, salary, hire_date)
         VALUES (?, ?, ?, ?)`,
        [person_id, employee_number, salary, hire_date]
      );
    } else if (type === 'contract') {
      await db.query(
        `INSERT INTO contract_driver (person_id, contract_number, hourly_rate)
         VALUES (?, ?, ?)`,
        [person_id, contract_number, hourly_rate]
      );
    }

    res.status(201).json({ message: 'Driver created successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

// ✅ Update driver
exports.updateDriver = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      full_name,
      address,
      phone,
      date_of_birth
    } = req.body;

    const [result] = await db.query(
      `UPDATE person 
       SET full_name=?, address=?, phone=?, date_of_birth=?
       WHERE person_id=?`,
      [full_name, address, phone, date_of_birth, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Driver not found' });
    }

    res.json({ message: 'Driver updated' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// ✅ Delete driver
exports.deleteDriver = async (req, res) => {
  try {
    const { id } = req.params;

    await db.query('DELETE FROM full_time_driver WHERE person_id=?', [id]);
    await db.query('DELETE FROM contract_driver WHERE person_id=?', [id]);

    const [result] = await db.query('DELETE FROM person WHERE person_id=?', [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Driver not found' });
    }

    res.json({ message: 'Driver deleted' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};