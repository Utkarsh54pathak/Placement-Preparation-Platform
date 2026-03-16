const Note = require('../models/Note');

// @desc    Create new note
// @route   POST /api/notes
// @access  Private/Admin
exports.createNote = async (req, res) => {
  try {
    const { subjectId, title, content, fileUrl } = req.body;

    const note = await Note.create({
      subjectId,
      title,
      content,
      fileUrl
    });

    res.status(201).json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get notes by subject
// @route   GET /api/notes/subject/:subjectId
// @access  Private
exports.getNotesBySubject = async (req, res) => {
  try {
    const notes = await Note.find({ subjectId: req.params.subjectId })
      .sort({ uploadedAt: -1 });

    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get note by ID
// @route   GET /api/notes/:id
// @access  Private
exports.getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    res.json(note);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update note
// @route   PUT /api/notes/:id
// @access  Private/Admin
exports.updateNote = async (req, res) => {
  try {
    const { title, content, fileUrl } = req.body;

    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    note.title = title || note.title;
    note.content = content || note.content;
    note.fileUrl = fileUrl || note.fileUrl;

    const updatedNote = await note.save();
    res.json(updatedNote);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete note
// @route   DELETE /api/notes/:id
// @access  Private/Admin
exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);

    if (!note) {
      return res.status(404).json({ message: 'Note not found' });
    }

    await note.deleteOne();
    res.json({ message: 'Note removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
