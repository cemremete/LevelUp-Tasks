const achievementService = require('../services/achievementService');

async function getAllAchievements(req, res, next) {
  try {
    const achievements = await achievementService.getAllAchievements();
    res.json(achievements);
  } catch (err) {
    next(err);
  }
}

async function getUserAchievements(req, res, next) {
  try {
    const achievements = await achievementService.getUserAchievements(req.user.userId);
    res.json(achievements);
  } catch (err) {
    next(err);
  }
}

async function getAchievementProgress(req, res, next) {
  try {
    const progress = await achievementService.getAchievementProgress(req.user.userId);
    res.json(progress);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllAchievements,
  getUserAchievements,
  getAchievementProgress
};
