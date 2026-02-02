const { prisma } = require('../config/database');
const { getToday, isSameDay, isDayBefore } = require('../utils/streakHelper');

async function updateStreak(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });

  const today = new Date(getToday());
  const lastActivity = user.lastActivityDate;

  let newStreak = user.currentStreak;
  let longestStreak = user.longestStreak;
  
  // HACK: timezone handling is messy, might need to fix this later

  if (isSameDay(lastActivity, today)) {
    // already counted today, no change
    return { 
      currentStreak: newStreak, 
      longestStreak,
      streakUpdated: false 
    };
  } else if (isDayBefore(lastActivity, today)) {
    // continue the streak!
    newStreak += 1;
    longestStreak = Math.max(longestStreak, newStreak);
  } else {
    // streak broken :(
    console.log(`Streak broken for user ${userId}, resetting to 1`);
    newStreak = 1;
  }

  await prisma.user.update({
    where: { id: userId },
    data: {
      currentStreak: newStreak,
      longestStreak,
      lastActivityDate: today
    }
  });

  return { 
    currentStreak: newStreak, 
    longestStreak,
    streakUpdated: true 
  };
}

async function recordDailyActivity(userId, tasksCompleted, xpEarned) {
  const today = new Date(getToday());

  // upsert daily activity record
  const activity = await prisma.dailyActivity.upsert({
    where: {
      userId_activityDate: {
        userId,
        activityDate: today
      }
    },
    update: {
      tasksCompleted: { increment: tasksCompleted },
      xpEarned: { increment: xpEarned }
    },
    create: {
      userId,
      activityDate: today,
      tasksCompleted,
      xpEarned
    }
  });

  return activity;
}

async function getStreakInfo(userId) {
  // TODO: cache this, it's called frequently
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      currentStreak: true,
      longestStreak: true,
      lastActivityDate: true
    }
  });

  // get last 30 days of activity for calendar view
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const activities = await prisma.dailyActivity.findMany({
    where: {
      userId,
      activityDate: { gte: thirtyDaysAgo }
    },
    orderBy: { activityDate: 'desc' }
  });

  return {
    currentStreak: user.currentStreak,
    longestStreak: user.longestStreak,
    lastActivityDate: user.lastActivityDate,
    recentActivity: activities
  };
}

module.exports = {
  updateStreak,
  recordDailyActivity,
  getStreakInfo
};
