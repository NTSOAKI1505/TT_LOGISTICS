const db = require('../config/db');

const Driver = {
  // Insert into person
  createPerson: async (person) => {
    const { full_name, address, phone, date_of_birth } = person;
    const query = 'INSERT INTO person (full_name, address, phone, date_of_birth) VALUES (?, ?, ?, ?)';
    const [result] = await db.query(query, [full_name, address, phone, date_of_birth]);
    return result.insertId; // return person_id
  },

  // Insert into full_time_driver
  createFullTimeDriver: async (person_id, fullTimeData) => {
    const { employee_number, salary, hire_date } = fullTimeData;
    const query = 'INSERT INTO full_time_driver (person_id, employee_number, salary, hire_date) VALUES (?, ?, ?, ?)';
    return db.query(query, [person_id, employee_number, salary, hire_date]);
  },

  // Insert into contract_driver
  createContractDriver: async (person_id, contractData) => {
    const { contract_number, hourly_rate } = contractData;
    const query = 'INSERT INTO contract_driver (person_id, contract_number, hourly_rate) VALUES (?, ?, ?)';
    return db.query(query, [person_id, contract_number, hourly_rate]);
  },

  // Get all drivers (full_time + contract)
  getAll: async () => {
    const query = `
      SELECT p.person_id, p.full_name, p.address, p.phone, p.date_of_birth,
             f.employee_number, f.salary, f.hire_date,
             c.contract_number, c.hourly_rate
      FROM person p
      LEFT JOIN full_time_driver f ON p.person_id = f.person_id
      LEFT JOIN contract_driver c ON p.person_id = c.person_id
    `;
    const [rows] = await db.query(query);
    return rows;
  }
};

module.exports = Driver;