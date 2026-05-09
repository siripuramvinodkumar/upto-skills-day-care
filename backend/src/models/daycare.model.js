const { pool } = require('../config/db');

const createDaycare = async ({ name, description, location, fees, admin_id }) => {
  const result = await pool.query(
    `INSERT INTO daycares (name, description, location, fees, admin_id)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [name, description, location, fees, admin_id]
  );
  return result.rows[0];
};

const getAllDaycares = async () => {
  const result = await pool.query(
    `SELECT * FROM daycares ORDER BY created_at DESC`
  );
  return result.rows;
};

const getDaycareById = async (id) => {
  const result = await pool.query(
    `SELECT * FROM daycares WHERE id = $1`,
    [id]
  );
  return result.rows[0];
};

const updateDaycareById = async (id, fields) => {
  const keys = Object.keys(fields);

  if (keys.length === 0) return null;

  const values = Object.values(fields);

  const setQuery = keys
    .map((key, index) => `${key} = $${index + 1}`)
    .join(', ');

  const query = `
    UPDATE daycares
    SET ${setQuery}
    WHERE id = $${keys.length + 1}
    RETURNING *;
  `;

  const result = await pool.query(query, [...values, id]);
  return result.rows[0];
};

const deleteDaycareById = async (id) => {
  const result = await pool.query(
    `DELETE FROM daycares
     WHERE id = $1
     RETURNING *`,
    [id]
  );

  return result.rows[0];
};

module.exports = {
  createDaycare,
  getAllDaycares,
  getDaycareById,
  updateDaycareById,
  deleteDaycareById
};