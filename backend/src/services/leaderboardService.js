const { prisma } = require('../config/database');
const { formatLeaderboardEntry } = require('../utils/formatters');

// cache for leaderboard - simple in-memory cache
// TODO: maybe use redis for this in production
let leaderboardCache = null;
let cacheTimestamp = null;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

async function getGlobalLeaderboard(limit = 100) {
  // check cache first
  if (leaderboardCache && cacheTimestamp && (Date.now() - cacheTimestamp < CACHE_TTL)) {
    return leaderboardCache.slice(0, limit);
  }

  const users = await prisma.user.findMany({
    orderBy: { totalXp: 'desc' },
    take: limit,
    select: {
      id: true,
      username: true,
      avatarUrl: true,
      totalXp: true,
      level: true,
      currentStreak: true
    }
  });

  const leaderboard = users.map((user, index) => 
    formatLeaderboardEntry(user, index + 1)
  );

  // update cache
  leaderboardCache = leaderboard;
  cacheTimestamp = Date.now();

  return leaderboard;
}

async function getWeeklyLeaderboard(limit = 100) {
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);

  // get xp earned in last 7 days from daily activities
  const weeklyXp = await prisma.dailyActivity.groupBy({
    by: ['userId'],
    where: {
      activityDate: { gte: weekAgo }
    },
    _sum: {
      xpEarned: true
    },
    orderBy: {
      _sum: {
        xpEarned: 'desc'
      }
    },
    take: limit
  });

  // get user details for each
  const userIds = weeklyXp.map(w => w.userId);
  const users = await prisma.user.findMany({
    where: { id: { in: userIds } },
    select: {
      id: true,
      username: true,
      avatarUrl: true,
      totalXp: true,
      level: true,
      currentStreak: true
    }
  });

  const userMap = new Map(users.map(u => [u.id, u]));

  return weeklyXp.map((entry, index) => {
    const user = userMap.get(entry.userId);
    return {
      rank: index + 1,
      userId: entry.userId,
      username: user?.username || 'Unknown',
      avatarUrl: user?.avatarUrl,
      weeklyXp: entry._sum.xpEarned || 0,
      totalXp: user?.totalXp || 0,
      level: user?.level || 1,
      currentStreak: user?.currentStreak || 0
    };
  });
}

async function getUserRank(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { totalXp: true }
  });

  if (!user) {
    return null;
  }

  // count users with more xp
  const usersAbove = await prisma.user.count({
    where: {
      totalXp: { gt: user.totalXp }
    }
  });

  return usersAbove + 1;
}

function invalidateCache() {
  leaderboardCache = null;
  cacheTimestamp = null;
}

module.exports = {
  getGlobalLeaderboard,
  getWeeklyLeaderboard,
  getUserRank,
  invalidateCache
};
