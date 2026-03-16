const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: String, // Format: YYYY-MM-DD
    required: true
  },
  submissionsCount: {
    type: Number,
    default: 0
  }
});

// Compound index to ensure one document per student per day
activityLogSchema.index({ studentId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('ActivityLog', activityLogSchema);
