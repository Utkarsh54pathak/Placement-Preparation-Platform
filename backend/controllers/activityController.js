const ActivityLog = require('../models/ActivityLog');

// @desc    Get student activity for the year (for heatmap)
// @route   GET /api/activity/heatmap
// @access  Private/Student
exports.getActivityHeatmap = async (req, res) => {
  try {
    // Get activity for the last 365 days
    const oneYearAgo = new Date();
    oneYearAgo.setDate(oneYearAgo.getDate() - 365);
    const oneYearAgoString = oneYearAgo.toISOString().split('T')[0];

    const activities = await ActivityLog.find({
      studentId: req.user._id,
      date: { $gte: oneYearAgoString }
    }).sort({ date: 1 });

    res.json(activities);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get activity statistics
// @route   GET /api/activity/stats
// @access  Private/Student
exports.getActivityStats = async (req, res) => {
  try {
    const activities = await ActivityLog.find({ studentId: req.user._id });

    const totalSubmissions = activities.reduce(
      (sum, activity) => sum + activity.submissionsCount,
      0
    );

    const currentStreak = await calculateStreak(req.user._id);

    res.json({
      totalSubmissions,
      activeDays: activities.length,
      currentStreak
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Helper function to calculate current streak
async function calculateStreak(studentId) {
  const today = new Date();
  let streak = 0;
  let currentDate = new Date(today);

  while (true) {
    const dateString = currentDate.toISOString().split('T')[0];
    const activity = await ActivityLog.findOne({
      studentId,
      date: dateString
    });

    if (activity && activity.submissionsCount > 0) {
      streak++;
      currentDate.setDate(currentDate.getDate() - 1);
    } else {
      break;
    }
  }

  return streak;
}

module.exports = exports;
