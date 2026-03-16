const express = require('express');
const router = express.Router();
const {
  getActivityHeatmap,
  getActivityStats
} = require('../controllers/activityController');
const { protect, student } = require('../middleware/auth');

router.get('/heatmap', protect, student, getActivityHeatmap);
router.get('/stats', protect, student, getActivityStats);

module.exports = router;
