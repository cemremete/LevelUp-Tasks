const express = require('express');
const router = express.Router();
const leaderboardController = require('../controllers/leaderboardController');
const { authenticateToken, optionalAuth } = require('../middleware/auth');

// global leaderboard is public
router.get('/global', optionalAuth, leaderboardController.getGlobalLeaderboard);
router.get('/weekly', optionalAuth, leaderboardController.getWeeklyLeaderboard);

// user rank requires auth
router.get('/rank', authenticateToken, leaderboardController.getUserRank);
router.get('/rank/:userId', optionalAuth, leaderboardController.getUserRank);

module.exports = router;
