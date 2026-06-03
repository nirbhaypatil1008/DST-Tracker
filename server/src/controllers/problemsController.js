const store = require('../store');

async function listProblems(req, res, next) {
  try {
    const problems = await store.listProblems();
    res.json(problems);
  } catch (err) {
    next(err);
  }
}

async function getProblem(req, res, next) {
  try {
    const { id } = req.params;
    const problem = await store.getProblem(id);
    if (!problem) return res.status(404).json({ error: 'Problem not found' });
    res.json(problem);
  } catch (err) {
    next(err);
  }
}

async function createProblem(req, res, next) {
  try {
    const { title, difficulty, category_id, description, constraints, examples, solution, time_complexity, space_complexity } = req.body;
    const problem = await store.createProblem({
      title,
      difficulty,
      category_id,
      description,
      constraints,
      examples,
      solution,
      time_complexity,
      space_complexity,
    });
    res.status(201).json(problem);
  } catch (err) {
    next(err);
  }
}

async function updateProblem(req, res, next) {
  try {
    const { id } = req.params;
    const fields = req.body;
    const updated = await store.updateProblem(id, fields);
    if (!updated) return res.status(404).json({ error: 'Problem not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function deleteProblem(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await store.deleteProblem(id);
    if (!deleted) return res.status(404).json({ error: 'Problem not found' });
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
