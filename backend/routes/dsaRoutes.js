const express = require('express');
const router = express.Router();
const {
  createDSAProblem,
  getAllDSAProblems,
  getDSAProblemById,
  submitDSASolution,
  getMyDSASubmissions,
  getProblemSubmissions,
  getDSAProgress,
  updateDSAProblem,
  deleteDSAProblem
} = require('../controllers/dsaController');
const { protect, admin, student } = require('../middleware/auth');

router.route('/')
  .get(protect, getAllDSAProblems)
  .post(protect, admin, createDSAProblem);

router.post('/submit', protect, student, submitDSASolution);
router.get('/submissions/me', protect, student, getMyDSASubmissions);
router.get('/progress', protect, student, getDSAProgress);
router.get('/problem/:problemId/submissions', protect, admin, getProblemSubmissions);

router.route('/:id')
  .get(protect, getDSAProblemById)
  .put(protect, admin, updateDSAProblem)
  .delete(protect, admin, deleteDSAProblem);

module.exports = router;
