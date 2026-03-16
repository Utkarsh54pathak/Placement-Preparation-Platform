const express = require('express');
const router = express.Router();
const {
  createNote,
  getNotesBySubject,
  getNoteById,
  updateNote,
  deleteNote
} = require('../controllers/noteController');
const { protect, admin } = require('../middleware/auth');

router.post('/', protect, admin, createNote);
router.get('/subject/:subjectId', protect, getNotesBySubject);

router.route('/:id')
  .get(protect, getNoteById)
  .put(protect, admin, updateNote)
  .delete(protect, admin, deleteNote);

module.exports = router;
