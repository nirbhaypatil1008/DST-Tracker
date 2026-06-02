const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/problemsController');

router.get('/', ctrl.listProblems);
router.get('/:id', ctrl.getProblem);
router.post('/', ctrl.createProblem);
router.put('/:id', ctrl.updateProblem);
router.delete('/:id', ctrl.deleteProblem);

module.exports = router;
