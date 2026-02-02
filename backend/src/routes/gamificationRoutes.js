const express = require('express');
const router = express.Router();
const gamificationController = require('../controllers/gamificationController');
const { authenticateToken } = require('../middleware/auth');

router.use(authenticateToken);

router.get('/xp', gamificationController.getXpDetails);
router.get('/level', gamificationController.getLevelInfo);
router.get('/streak', gamificationController.getStreakInfo);
router.get('/daily-quest', gamificationController.getDailyQuest);
router.post('/check-achievements', gamificationController.checkAchievements);

module.exports = router;
