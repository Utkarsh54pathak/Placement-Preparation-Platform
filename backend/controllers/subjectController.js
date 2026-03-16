const Subject = require('../models/Subject');
const MCQ = require('../models/MCQ');
const MCQSubmission = require('../models/MCQSubmission');

// @desc    Create new subject
// @route   POST /api/subjects
// @access  Private/Admin
exports.createSubject = async (req, res) => {
  try {
    const { name, description } = req.body;

    const subject = await Subject.create({
      name,
      description,
      adminId: req.user._id
    });

    res.status(201).json(subject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all subjects
// @route   GET /api/subjects
// @access  Private
exports.getAllSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find().populate('adminId', 'name email');
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get subject by ID
// @route   GET /api/subjects/:id
// @access  Private
exports.getSubjectById = async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id).populate('adminId', 'name email');
    
    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    res.json(subject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update subject
// @route   PUT /api/subjects/:id
// @access  Private/Admin
exports.updateSubject = async (req, res) => {
  try {
    const { name, description } = req.body;

    const subject = await Subject.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    subject.name = name || subject.name;
    subject.description = description || subject.description;

    const updatedSubject = await subject.save();
    res.json(updatedSubject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete subject
// @route   DELETE /api/subjects/:id
// @access  Private/Admin
exports.deleteSubject = async (req, res) => {
  try {
    const subject = await Subject.findById(req.params.id);

    if (!subject) {
      return res.status(404).json({ message: 'Subject not found' });
    }

    await subject.deleteOne();
    res.json({ message: 'Subject removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get student progress for all subjects
// @route   GET /api/subjects/student/progress
// @access  Private/Student
exports.getStudentProgress = async (req, res) => {
  try {
    const subjects = await Subject.find();
    
    const progressData = await Promise.all(
      subjects.map(async (subject) => {
        const totalMCQs = await MCQ.countDocuments({ subjectId: subject._id });
        
        const solvedMCQs = await MCQSubmission.distinct('mcqId', {
          studentId: req.user._id,
          subjectId: subject._id,
          isCorrect: true
        });

        return {
          subject: {
            _id: subject._id,
            name: subject.name,
            description: subject.description
          },
          totalQuestions: totalMCQs,
          solvedQuestions: solvedMCQs.length,
          progress: totalMCQs > 0 ? Math.round((solvedMCQs.length / totalMCQs) * 100) : 0
        };
      })
    );

    res.json(progressData);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
