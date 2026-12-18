const express = require('express');
const pool = require('../config/database');

const router = express.Router();

const requiredFields = ['first_name', 'last_name', 'email', 'department', 'position'];
const allowedFields = [...requiredFields, 'salary', 'hire_date'];

function validateEmployee(body) {
  const missing = requiredFields.filter((field) =>
    typeof body[field] !== 'string' || body[field].trim() === ''
  );

  if (missing.length) {
    return `Missing or invalid required fields: ${missing.join(', ')}`;
  }

  if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email)) {
    return 'A valid email address is required.';
  }

  if (body.salary !== undefined && body.salary !== null &&
      (body.salary === '' || !Number.isFinite(Number(body.salary)) || Number(body.salary) < 0)) {
    return 'Salary must be a non-negative number.';
  }

  return null;
}

// Keep the stats route before /:id so "stats" is not treated as an ID.
router.get('/stats/summary', async (req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*)::int AS total_employees,
        COUNT(DISTINCT department)::int AS total_departments,
        COALESCE(ROUND(AVG(salary), 2), 0)::float AS average_salary
      FROM employees
    `);
    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const search = (req.query.search || '').trim();
    const result = await pool.query(
      `SELECT * FROM employees
       WHERE first_name ILIKE $1 OR last_name ILIKE $1
          OR email ILIKE $1 OR department ILIKE $1
       ORDER BY id DESC`,
      [`%${search}%`]
    );
    res.json(result.rows);
  } catch (error) {
    next(error);
  }
});

router.get('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1) {
      return res.status(400).json({ error: 'Invalid employee ID.' });
    }
    const result = await pool.query('SELECT * FROM employees WHERE id = $1', [id]);
    if (!result.rowCount) return res.status(404).json({ error: 'Employee not found.' });
    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.post('/', async (req, res, next) => {
  const validationError = validateEmployee(req.body);
  if (validationError) return res.status(400).json({ error: validationError });

  try {
    const values = allowedFields.map((field) => {
      const value = req.body[field];
      return value === '' || value === undefined ? null :
        (field === 'salary' ? Number(value) : typeof value === 'string' ? value.trim() : value);
    });

    const result = await pool.query(
      `INSERT INTO employees
       (first_name, last_name, email, department, position, salary, hire_date)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      values
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.put('/:id', async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid employee ID.' });
  }

  const validationError = validateEmployee(req.body);
  if (validationError) return res.status(400).json({ error: validationError });

  try {
    const values = allowedFields.map((field) => {
      const value = req.body[field];
      return value === '' || value === undefined ? null :
        (field === 'salary' ? Number(value) : typeof value === 'string' ? value.trim() : value);
    });

    const result = await pool.query(
      `UPDATE employees SET
         first_name = $1, last_name = $2, email = $3, department = $4,
         position = $5, salary = $6, hire_date = $7, updated_at = NOW()
       WHERE id = $8 RETURNING *`,
      [...values, id]
    );

    if (!result.rowCount) return res.status(404).json({ error: 'Employee not found.' });
    res.json(result.rows[0]);
  } catch (error) {
    next(error);
  }
});

router.delete('/:id', async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Invalid employee ID.' });
  }

  try {
    const result = await pool.query('DELETE FROM employees WHERE id = $1 RETURNING id', [id]);
    if (!result.rowCount) return res.status(404).json({ error: 'Employee not found.' });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
});

module.exports = router;
