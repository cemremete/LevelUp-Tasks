// format user object for api response (remove sensitive stuff)
function formatUser(user) {
  if (!user) return null;
  
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

// format task for response
function formatTask(task) {
  return {
    id: task.id,
    title: task.title,
    description: task.description,
    priority: task.priority,
    status: task.status,
    difficulty: task.difficulty,
    xpReward: task.xpReward,
    dueDate: task.dueDate,
    completedAt: task.completedAt,
    createdAt: task.createdAt,
    updatedAt: task.updatedAt
  };
}

// format leaderboard entry
function formatLeaderboardEntry(user, rank) {
  return {
    rank,
    userId: user.id,
    username: user.username,
    avatarUrl: user.avatarUrl,
    totalXp: user.totalXp,
    level: user.level,
    currentStreak: user.currentStreak
  };
}

module.exports = { formatUser, formatTask, formatLeaderboardEntry };
