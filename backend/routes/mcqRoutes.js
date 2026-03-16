const express = require('express');
const router = express.Router();
const {
  createMCQ,
  getMCQsBySubject,
  getMCQById,
  submitMCQ,
  updateMCQ,
  deleteMCQ
} = require('../controllers/mcqController');
const { protect, admin, student } = require('../middleware/auth');

router.post('/', protect, admin, createMCQ);
router.post('/submit', protect, student, submitMCQ);
router.get('/subject/:subjectId', protect, getMCQsBySubject);

router.route('/:id')
  .get(protect, getMCQById)
  .put(protect, admin, updateMCQ)
  .delete(protect, admin, deleteMCQ);

module.exports = router;
