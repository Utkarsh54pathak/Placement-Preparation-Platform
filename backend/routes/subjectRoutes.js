const express = require('express');
const router = express.Router();
const {
  createSubject,
  getAllSubjects,
  getSubjectById,
  updateSubject,
  deleteSubject,
  getStudentProgress
} = require('../controllers/subjectController');
const { protect, admin, student } = require('../middleware/auth');

router.route('/')
  .get(protect, getAllSubjects)
  .post(protect, admin, createSubject);

router.get('/student/progress', protect, student, getStudentProgress);

router.route('/:id')
  .get(protect, getSubjectById)
  .put(protect, admin, updateSubject)
  .delete(protect, admin, deleteSubject);

module.exports = router;
