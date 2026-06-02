const db = require('../db');

async function listProblems(req, res, next) {
  try {
    const result = await db.query('SELECT p.*, c.name as category_name FROM problems p LEFT JOIN categories c ON p.category_id = c.id ORDER BY p.id DESC');
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
}

async function getProblem(req, res, next) {
  try {
    const { id } = req.params;
    const result = await db.query('SELECT p.*, c.name as category_name FROM problems p LEFT JOIN categories c ON p.category_id = c.id WHERE p.id = $1', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Problem not found' });
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

async function createProblem(req, res, next) {
  try {
    const { title, difficulty, category_id, description, constraints, examples, solution, time_complexity, space_complexity } = req.body;
    const result = await db.query(
      `INSERT INTO problems (title, difficulty, category_id, description, constraints, examples, solution, time_complexity, space_complexity)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [title, difficulty, category_id, description, constraints, examples, solution, time_complexity, space_complexity]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

async function updateProblem(req, res, next) {
  try {
    const { id } = req.params;
    const fields = req.body;
    const keys = Object.keys(fields);
    if (keys.length === 0) return res.status(400).json({ error: 'No fields to update' });
    const set = keys.map((k, i) => `${k}=$${i + 1}`).join(', ');
    const values = keys.map(k => fields[k]);
    values.push(id);
    const sql = `UPDATE problems SET ${set}, updated_at = now() WHERE id = $${values.length} RETURNING *`;
    const result = await db.query(sql, values);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Problem not found' });
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

async function deleteProblem(req, res, next) {
  try {
    const { id } = req.params;
    const result = await db.query('DELETE FROM problems WHERE id = $1 RETURNING *', [id]);
    if (result.rows.length === 0) return res.status(404).json({ error: 'Problem not found' });
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  listProblems,
  getProblem,
  createProblem,
  updateProblem,
  deleteProblem,
};
