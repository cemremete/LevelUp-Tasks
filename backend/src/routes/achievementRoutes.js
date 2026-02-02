const express = require('express');
const router = express.Router();
const achievementController = require('../controllers/achievementController');
const { authenticateToken, optionalAuth } = require('../middleware/auth');

// all achievements list is public
router.get('/', optionalAuth, achievementController.getAllAchievements);

// user-specific routes require auth
router.get('/unlocked', authenticateToken, achievementController.getUserAchievements);
router.get('/progress', authenticateToken, achievementController.getAchievementProgress);

module.exports = router;
