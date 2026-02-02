const { prisma } = require('../config/database');
const { ACHIEVEMENTS } = require('../config/achievements');

async function seedAchievements() {
  // insert all achievements if they don't exist
  for (const achievement of ACHIEVEMENTS) {
    await prisma.achievement.upsert({
      where: { name: achievement.name },
      update: {},
      create: achievement
    });
  }
}

async function getAllAchievements() {
  return await prisma.achievement.findMany({
    orderBy: [
      { rarity: 'asc' },
      { conditionValue: 'asc' }
    ]
  });
}

async function getUserAchievements(userId) {
  const userAchievements = await prisma.userAchievement.findMany({
    where: { userId },
    include: { achievement: true },
    orderBy: { unlockedAt: 'desc' }
  });

  return userAchievements.map(ua => ({
    ...ua.achievement,
    unlockedAt: ua.unlockedAt
  }));
}

async function checkAndUnlockAchievements(userId) {
  // TODO: this function is getting called too often, maybe debounce it?
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });

  // get user stats
  const totalTasks = await prisma.task.count({
    where: { userId, status: 'completed' }
  });
  
  console.log(`Checking achievements for user ${userId}, total tasks: ${totalTasks}`);

  const epicTasks = await prisma.task.count({
    where: { userId, difficulty: 'epic', status: 'completed' }
  });

  const urgentTasks = await prisma.task.count({
    where: { userId, priority: 'urgent', status: 'completed' }
  });

  // check for early bird / night owl
  // HACK: this logic is a bit wonky, need to check all tasks not just last one
  const lastCompletedTask = await prisma.task.findFirst({
    where: { userId, status: 'completed' },
    orderBy: { completedAt: 'desc' }
  });

  let isEarlyBird = false;
  let isNightOwl = false;
  if (lastCompletedTask?.completedAt) {
    const completedHour = new Date(lastCompletedTask.completedAt).getHours();
    isEarlyBird = completedHour < 6;
    isNightOwl = completedHour >= 0 && completedHour < 5;
  }
  
  // tried checking last 10 tasks but it was too slow
  // const recentTasks = await prisma.task.findMany({
  //   where: { userId, status: 'completed' },
  //   orderBy: { completedAt: 'desc' },
  //   take: 10
  // });

  // get already unlocked achievements
  const unlockedIds = await prisma.userAchievement.findMany({
    where: { userId },
    select: { achievementId: true }
  });
  const unlockedSet = new Set(unlockedIds.map(u => u.achievementId));

  // get all achievements from db
  const allAchievements = await prisma.achievement.findMany();

  const newUnlocks = [];

  // TODO: batch these achievement checks somehow
  for (const achievement of allAchievements) {
    if (unlockedSet.has(achievement.id)) continue;

    let shouldUnlock = false;

    switch (achievement.conditionType) {
      case 'tasks_completed':
        shouldUnlock = totalTasks >= achievement.conditionValue;
        break;
      case 'streak_days':
        shouldUnlock = user.currentStreak >= achievement.conditionValue;
        break;
      case 'level_reached':
        shouldUnlock = user.level >= achievement.conditionValue;
        break;
      case 'epic_tasks_completed':
        shouldUnlock = epicTasks >= achievement.conditionValue;
        break;
      case 'urgent_tasks_completed':
        shouldUnlock = urgentTasks >= achievement.conditionValue;
        break;
      case 'early_bird':
        shouldUnlock = isEarlyBird;
        break;
      case 'night_owl':
        shouldUnlock = isNightOwl;
        break;
    }

    if (shouldUnlock) {
      await prisma.userAchievement.create({
        data: {
          userId,
          achievementId: achievement.id
        }
      });

      // award xp bonus
      await prisma.user.update({
        where: { id: userId },
        data: {
          totalXp: { increment: achievement.xpReward }
        }
      });

      newUnlocks.push(achievement);
    }
  }

  return newUnlocks;
}

async function getAchievementProgress(userId) {
  // this is basically a duplicate of checkAndUnlockAchievements
  // TODO: refactor to share logic between these two functions
  
  // Fetch all data in parallel to avoid N+1 queries
  const [user, taskCounts, allAchievements, userAchievements] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId }
    }),
    prisma.task.groupBy({
      by: ['difficulty', 'priority'],
      where: { userId, status: 'completed' },
      _count: true
    }),
    prisma.achievement.findMany(),
    prisma.userAchievement.findMany({
      where: { userId }
    })
  ]);

  // Calculate totals from grouped results
  const totalTasks = taskCounts.reduce((sum, group) => sum + group._count, 0);
  const epicTasks = taskCounts
    .filter(g => g.difficulty === 'epic')
    .reduce((sum, group) => sum + group._count, 0);
  const urgentTasks = taskCounts
    .filter(g => g.priority === 'urgent')
    .reduce((sum, group) => sum + group._count, 0);

  const unlockedSet = new Set(userAchievements.map(ua => ua.achievementId));

  return allAchievements.map(achievement => {
    let current = 0;
    let target = achievement.conditionValue || 1;

    switch (achievement.conditionType) {
      case 'tasks_completed':
        current = totalTasks;
        break;
      case 'streak_days':
        current = user.currentStreak;
        break;
      case 'level_reached':
        current = user.level;
        break;
      case 'epic_tasks_completed':
        current = epicTasks;
        break;
      case 'urgent_tasks_completed':
        current = urgentTasks;
        break;
      default:
        current = unlockedSet.has(achievement.id) ? 1 : 0;
        target = 1;
    }

    return {
      ...achievement,
      unlocked: unlockedSet.has(achievement.id),
      progress: Math.min(current, target),
      target
    };
  });
}

module.exports = {
  seedAchievements,
  getAllAchievements,
  getUserAchievements,
  checkAndUnlockAchievements,
  getAchievementProgress
};
