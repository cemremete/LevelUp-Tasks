const leaderboardService = require('../services/leaderboardService');

async function getGlobalLeaderboard(req, res, next) {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const leaderboard = await leaderboardService.getGlobalLeaderboard(limit);
    res.json(leaderboard);
  } catch (err) {
    next(err);
  }
}

async function getWeeklyLeaderboard(req, res, next) {
  try {
    const limit = parseInt(req.query.limit) || 100;
    const leaderboard = await leaderboardService.getWeeklyLeaderboard(limit);
    res.json(leaderboard);
  } catch (err) {
    next(err);
  }
}

async function getUserRank(req, res, next) {
  try {
    const userId = req.params.userId || req.user.userId;
    const rank = await leaderboardService.getUserRank(userId);
    
    if (rank === null) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    res.json({ userId, rank });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getGlobalLeaderboard,
  getWeeklyLeaderboard,
  getUserRank
};
