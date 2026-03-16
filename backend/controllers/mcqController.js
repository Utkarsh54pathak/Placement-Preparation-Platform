const MCQ = require('../models/MCQ');
const MCQSubmission = require('../models/MCQSubmission');
const ActivityLog = require('../models/ActivityLog');

// @desc    Create new MCQ
// @route   POST /api/mcqs
// @access  Private/Admin
exports.createMCQ = async (req, res) => {
  try {
    const { subjectId, question, optionA, optionB, optionC, optionD, correctAnswer } = req.body;

    const mcq = await MCQ.create({
      subjectId,
      question,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer
    });

    res.status(201).json(mcq);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get MCQs by subject
// @route   GET /api/mcqs/subject/:subjectId
// @access  Private
exports.getMCQsBySubject = async (req, res) => {
  try {
    const mcqs = await MCQ.find({ subjectId: req.params.subjectId });
    
    // Don't send correct answer to students
    if (req.user.role === 'student') {
      const mcqsWithoutAnswer = mcqs.map(mcq => ({
        _id: mcq._id,
        subjectId: mcq.subjectId,
        question: mcq.question,
        optionA: mcq.optionA,
        optionB: mcq.optionB,
        optionC: mcq.optionC,
        optionD: mcq.optionD
      }));
      return res.json(mcqsWithoutAnswer);
    }

    res.json(mcqs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single MCQ
// @route   GET /api/mcqs/:id
// @access  Private
exports.getMCQById = async (req, res) => {
  try {
    const mcq = await MCQ.findById(req.params.id);

    if (!mcq) {
      return res.status(404).json({ message: 'MCQ not found' });
    }

    // Don't send correct answer to students
    if (req.user.role === 'student') {
      const mcqWithoutAnswer = {
        _id: mcq._id,
        subjectId: mcq.subjectId,
        question: mcq.question,
        optionA: mcq.optionA,
        optionB: mcq.optionB,
        optionC: mcq.optionC,
        optionD: mcq.optionD
      };
      return res.json(mcqWithoutAnswer);
    }

    res.json(mcq);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit MCQ answer
// @route   POST /api/mcqs/submit
// @access  Private/Student
exports.submitMCQ = async (req, res) => {
  try {
    const { mcqId, selectedAnswer } = req.body;

    const mcq = await MCQ.findById(mcqId);

    if (!mcq) {
      return res.status(404).json({ message: 'MCQ not found' });
    }

    const isCorrect = mcq.correctAnswer === selectedAnswer;

    // Check if already submitted
    const existingSubmission = await MCQSubmission.findOne({
      studentId: req.user._id,
      mcqId: mcqId
    });

    let submission;

    if (existingSubmission) {
      existingSubmission.selectedAnswer = selectedAnswer;
      existingSubmission.isCorrect = isCorrect;
      existingSubmission.attemptedAt = Date.now();
      submission = await existingSubmission.save();
    } else {
      submission = await MCQSubmission.create({
        studentId: req.user._id,
        mcqId,
        subjectId: mcq.subjectId,
        selectedAnswer,
        isCorrect
      });
    }

    // Update activity log
    const today = new Date().toISOString().split('T')[0];
    await ActivityLog.findOneAndUpdate(
      { studentId: req.user._id, date: today },
      { $inc: { submissionsCount: 1 } },
      { upsert: true, new: true }
    );

    res.json({
      isCorrect,
      correctAnswer: mcq.correctAnswer,
      submission
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update MCQ
// @route   PUT /api/mcqs/:id
// @access  Private/Admin
exports.updateMCQ = async (req, res) => {
  try {
    const { question, optionA, optionB, optionC, optionD, correctAnswer } = req.body;

    const mcq = await MCQ.findById(req.params.id);

    if (!mcq) {
      return res.status(404).json({ message: 'MCQ not found' });
    }

    mcq.question = question || mcq.question;
    mcq.optionA = optionA || mcq.optionA;
    mcq.optionB = optionB || mcq.optionB;
    mcq.optionC = optionC || mcq.optionC;
    mcq.optionD = optionD || mcq.optionD;
    mcq.correctAnswer = correctAnswer || mcq.correctAnswer;

    const updatedMCQ = await mcq.save();
    res.json(updatedMCQ);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete MCQ
// @route   DELETE /api/mcqs/:id
// @access  Private/Admin
exports.deleteMCQ = async (req, res) => {
  try {
    const mcq = await MCQ.findById(req.params.id);

    if (!mcq) {
      return res.status(404).json({ message: 'MCQ not found' });
    }

    await mcq.deleteOne();
    res.json({ message: 'MCQ removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
