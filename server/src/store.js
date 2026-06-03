const db = require('./db');

const useDb = Boolean(process.env.DATABASE_URL);

const memory = {
  users: [],
  categories: [],
  problems: [],
  nextUserId: 1,
  nextCategoryId: 1,
  nextProblemId: 1,
};

function initMemory() {
  if (memory.categories.length > 0) return;
  const categories = ['Arrays','Strings','Linked List','Stack','Queue','Trees','Graphs','Dynamic Programming','Greedy','Backtracking'];
  for (const name of categories) {
    memory.categories.push({ id: memory.nextCategoryId++, name, description: '' });
  }
  memory.problems.push({
    id: memory.nextProblemId++,
    title: 'Two Sum',
    difficulty: 'Easy',
    category_id: memory.categories.find(c => c.name === 'Arrays')?.id || null,
    category_name: 'Arrays',
    description: 'Given an array of integers, return indices of the two numbers such that they add up to a specific target.',
    constraints: '2 <= nums.length <= 10^4',
    examples: 'Input: nums = [2,7,11,15], target = 9; Output: [0,1]',
    solution: 'Use a hashmap to find complement in one pass.',
    time_complexity: 'O(n)',
    space_complexity: 'O(n)',
    created_at: new Date().toISOString(),
  });
}

async function listProblems() {
  if (useDb) {
    const result = await db.query('SELECT p.*, c.name as category_name FROM problems p LEFT JOIN categories c ON p.category_id = c.id ORDER BY p.id DESC');
    return result.rows;
  }
  initMemory();
  return [...memory.problems].sort((a, b) => b.id - a.id);
}

async function getProblem(id) {
  if (useDb) {
    const result = await db.query('SELECT p.*, c.name as category_name FROM problems p LEFT JOIN categories c ON p.category_id = c.id WHERE p.id = $1', [id]);
    return result.rows[0] || null;
  }
  initMemory();
  return memory.problems.find(p => String(p.id) === String(id)) || null;
}

async function createProblem(problem) {
  if (useDb) {
    const result = await db.query(
      `INSERT INTO problems (title, difficulty, category_id, description, constraints, examples, solution, time_complexity, space_complexity)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [problem.title, problem.difficulty, problem.category_id, problem.description, problem.constraints, problem.examples, problem.solution, problem.time_complexity, problem.space_complexity]
    );
    return result.rows[0];
  }
  initMemory();
  const next = {
    id: memory.nextProblemId++,
    ...problem,
    created_at: new Date().toISOString(),
    category_name: memory.categories.find(c => c.id === problem.category_id)?.name || null,
  };
  memory.problems.push(next);
  return next;
}

async function updateProblem(id, fields) {
  if (useDb) {
    const keys = Object.keys(fields);
    if (keys.length === 0) return null;
    const set = keys.map((k, i) => `${k}=$${i + 1}`).join(', ');
    const values = keys.map(k => fields[k]);
    values.push(id);
    const sql = `UPDATE problems SET ${set}, updated_at = now() WHERE id = $${values.length} RETURNING *`;
    const result = await db.query(sql, values);
    return result.rows[0] || null;
  }
  initMemory();
  const problem = memory.problems.find(p => String(p.id) === String(id));
  if (!problem) return null;
  Object.assign(problem, fields);
  if (fields.category_id) {
    problem.category_name = memory.categories.find(c => c.id === fields.category_id)?.name || problem.category_name;
  }
  return problem;
}

async function deleteProblem(id) {
  if (useDb) {
    const result = await db.query('DELETE FROM problems WHERE id = $1 RETURNING *', [id]);
    return result.rows[0] || null;
  }
  initMemory();
  const index = memory.problems.findIndex(p => String(p.id) === String(id));
  if (index === -1) return null;
  return memory.problems.splice(index, 1)[0];
}

async function findUserByEmail(email) {
  if (useDb) {
    const result = await db.query('SELECT id, name, email, password_hash, role FROM users WHERE email = $1', [email]);
    return result.rows[0] || null;
  }
  initMemory();
  return memory.users.find(u => u.email === email) || null;
}

async function createUser(user) {
  if (useDb) {
    const result = await db.query(
      `INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4) RETURNING id, name, email, role, created_at`,
      [user.name || null, user.email, user.password_hash, user.role || 'student']
    );
    return result.rows[0];
  }
  initMemory();
  const nextUser = {
    id: memory.nextUserId++,
    name: user.name || null,
    email: user.email,
    password_hash: user.password_hash,
    role: user.role || 'student',
    created_at: new Date().toISOString(),
  };
  memory.users.push(nextUser);
  return nextUser;
}

module.exports = {
  listProblems,
  getProblem,
  createProblem,
  updateProblem,
  deleteProblem,
  findUserByEmail,
  createUser,
};
