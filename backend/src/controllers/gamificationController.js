const gamificationService = require('../services/gamificationService');
const streakService = require('../services/streakService');
const achievementService = require('../services/achievementService');

async function getXpDetails(req, res, next) {
  try {
    const details = await gamificationService.getXpDetails(req.user.userId);
    res.json(details);
  } catch (err) {
    next(err);
  }
}

async function getLevelInfo(req, res, next) {
  try {
    const info = await gamificationService.getLevelInfo(req.user.userId);
    res.json(info);
  } catch (err) {
    next(err);
  }
}

async function getStreakInfo(req, res, next) {
  try {
    const info = await streakService.getStreakInfo(req.user.userId);
    res.json(info);
  } catch (err) {
    next(err);
  }
}

async function getDailyQuest(req, res, next) {
  try {
    const quest = await gamificationService.getDailyQuest(req.user.userId);
    res.json(quest);
  } catch (err) {
    next(err);
  }
}

async function checkAchievements(req, res, next) {
  try {
    const newUnlocks = await achievementService.checkAndUnlockAchievements(
      req.user.userId
    );
    res.json({ newUnlocks });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getXpDetails,
  getLevelInfo,
  getStreakInfo,
  getDailyQuest,
  checkAchievements
};
