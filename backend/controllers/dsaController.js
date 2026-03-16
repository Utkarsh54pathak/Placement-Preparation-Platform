const DSAProblem = require('../models/DSAProblem');
const DSASubmission = require('../models/DSASubmission');
const ActivityLog = require('../models/ActivityLog');

// @desc    Create new DSA problem
// @route   POST /api/dsa
// @access  Private/Admin
exports.createDSAProblem = async (req, res) => {
  try {
    const { title, description, difficulty, tags } = req.body;

    const problem = await DSAProblem.create({
      title,
      description,
      difficulty,
      tags
    });

    res.status(201).json(problem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all DSA problems
// @route   GET /api/dsa
// @access  Private
exports.getAllDSAProblems = async (req, res) => {
  try {
    const problems = await DSAProblem.find().sort({ createdAt: -1 });
    res.json(problems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get DSA problem by ID
// @route   GET /api/dsa/:id
// @access  Private
exports.getDSAProblemById = async (req, res) => {
  try {
    const problem = await DSAProblem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    res.json(problem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Submit DSA solution
// @route   POST /api/dsa/submit
// @access  Private/Student
exports.submitDSASolution = async (req, res) => {
  try {
    const { problemId, code, language } = req.body;

    const problem = await DSAProblem.findById(problemId);

    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    const submission = await DSASubmission.create({
      studentId: req.user._id,
      problemId,
      code,
      language
    });

    // Update activity log
    const today = new Date().toISOString().split('T')[0];
    await ActivityLog.findOneAndUpdate(
      { studentId: req.user._id, date: today },
      { $inc: { submissionsCount: 1 } },
      { upsert: true, new: true }
    );

    res.status(201).json(submission);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get student's DSA submissions
// @route   GET /api/dsa/submissions/me
// @access  Private/Student
exports.getMyDSASubmissions = async (req, res) => {
  try {
    const submissions = await DSASubmission.find({ studentId: req.user._id })
      .populate('problemId', 'title difficulty')
      .sort({ submittedAt: -1 });

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all submissions for a problem (Admin)
// @route   GET /api/dsa/problem/:problemId/submissions
// @access  Private/Admin
exports.getProblemSubmissions = async (req, res) => {
  try {
    const submissions = await DSASubmission.find({ problemId: req.params.problemId })
      .populate('studentId', 'name email')
      .sort({ submittedAt: -1 });

    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get student progress
// @route   GET /api/dsa/progress
// @access  Private/Student
exports.getDSAProgress = async (req, res) => {
  try {
    const solvedProblems = await DSASubmission.distinct('problemId', {
      studentId: req.user._id
    });

    const problemsByDifficulty = await Promise.all(
      ['Easy', 'Medium', 'Hard'].map(async (difficulty) => {
        const total = await DSAProblem.countDocuments({ difficulty });
        const solved = await DSASubmission.distinct('problemId', {
          studentId: req.user._id
        }).then(async (problemIds) => {
          return await DSAProblem.countDocuments({
            _id: { $in: problemIds },
            difficulty
          });
        });

        return {
          difficulty,
          total,
          solved
        };
      })
    );

    res.json({
      totalSolved: solvedProblems.length,
      byDifficulty: problemsByDifficulty
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update DSA problem
// @route   PUT /api/dsa/:id
// @access  Private/Admin
exports.updateDSAProblem = async (req, res) => {
  try {
    const { title, description, difficulty, tags } = req.body;

    const problem = await DSAProblem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    problem.title = title || problem.title;
    problem.description = description || problem.description;
    problem.difficulty = difficulty || problem.difficulty;
    problem.tags = tags || problem.tags;

    const updatedProblem = await problem.save();
    res.json(updatedProblem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete DSA problem
// @route   DELETE /api/dsa/:id
// @access  Private/Admin
exports.deleteDSAProblem = async (req, res) => {
  try {
    const problem = await DSAProblem.findById(req.params.id);

    if (!problem) {
      return res.status(404).json({ message: 'Problem not found' });
    }

    await problem.deleteOne();
    res.json({ message: 'Problem removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
