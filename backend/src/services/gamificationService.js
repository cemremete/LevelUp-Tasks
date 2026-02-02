const { prisma } = require('../config/database');
const { calculateLevel, getXPForLevel, getXPToNextLevel, getLevelProgress } = require('../utils/xpCalculator');

async function getXpDetails(userId) {
  // TODO: add caching here - this gets called a lot
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      totalXp: true,
      level: true
    }
  });

  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  const currentLevelXp = getXPForLevel(user.level);
  const nextLevelXp = getXPForLevel(user.level + 1);
  const xpToNext = getXPToNextLevel(user.totalXp);
  const progress = getLevelProgress(user.totalXp);
  
  console.log(`XP calc for user ${userId}: level ${user.level}, progress ${progress}`);

  return {
    totalXp: user.totalXp,
    level: user.level,
    currentLevelXp,
    nextLevelXp,
    xpToNextLevel: xpToNext,
    progressPercent: Math.round(progress * 100)
  };
}

async function getLevelInfo(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      totalXp: true,
      level: true
    }
  });

  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }

  // get xp breakdown by source (tasks, achievements)
  // TODO: optimize this - maybe combine into single query?
  const taskXp = await prisma.task.aggregate({
    where: { userId, status: 'completed' },
    _sum: { xpReward: true }
  });

  const achievementXp = await prisma.userAchievement.findMany({
    where: { userId },
    include: { achievement: true }
  });

  // calculate total xp from achievements
  const totalAchievementXp = achievementXp.reduce(
    (sum, ua) => sum + (ua.achievement.xpReward || 0), 
    0
  );
  
  // FIXME: this calculation might be off if achievements are deleted

  return {
    level: user.level,
    totalXp: user.totalXp,
    xpFromTasks: taskXp._sum.xpReward || 0,
    xpFromAchievements: totalAchievementXp,
    nextLevelAt: getXPForLevel(user.level + 1),
    progress: getLevelProgress(user.totalXp)
  };
}

async function getDailyQuest(userId) {
  // simple daily quest: complete 5 tasks
  // TODO: make quest types dynamic based on user level
  // TODO: store quest progress in database instead of calculating each time
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const completedToday = await prisma.task.count({
    where: {
      userId,
      status: 'completed',
      completedAt: { gte: today }
    }
  });

  const questTarget = 5;
  const currentProgress = Math.min(completedToday, questTarget);
  
  console.log(`Daily quest check: ${currentProgress}/${questTarget} tasks`);

  // calculate time until reset (midnight)
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const msUntilReset = tomorrow.getTime() - Date.now();

  return {
    name: 'Daily Warrior',
    description: 'Complete 5 tasks today',
    progress: currentProgress,
    target: questTarget,
    xpReward: 100,
    isComplete: currentProgress >= questTarget,
    resetsIn: msUntilReset
  };
}

module.exports = {
  getXpDetails,
  getLevelInfo,
  getDailyQuest
};
