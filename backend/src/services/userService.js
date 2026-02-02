const bcrypt = require('bcrypt');
const { prisma } = require('../config/database');
const { generateToken } = require('../utils/tokenHelper');
const { calculateLevel } = require('../utils/xpCalculator');
const { formatUser } = require('../utils/formatters');

// TODO: Consider adding rate limiting for login attempts
// FIXME: Move user stats to separate service for better separation of concerns

async function createUser(username, email, password) {
  // TODO: Consider adding email verification flow
  // TODO: Add user avatar upload functionality later
  const saltRounds = 10;
  const passwordHash = await bcrypt.hash(password, saltRounds);

  const user = await prisma.user.create({
    data: {
      username,
      email,
      passwordHash
    }
  });

  console.log(`New user created: ${username} (${email})`);
  const token = generateToken(user);
  return { user: formatUser(user), token };
}

async function loginUser(email, password) {
  // HACK: Using same error message for both cases to prevent email enumeration
  const user = await prisma.user.findUnique({
    where: { email }
  });

  if (!user) {
    console.log(`Login attempt failed for email: ${email}`);
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }

  const validPassword = await bcrypt.compare(password, user.passwordHash);
  if (!validPassword) {
    console.log(`Login attempt failed for user: ${user.username}`);
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }

  // FIXME: Add login tracking for security monitoring
  const token = generateToken(user);
  return { user: formatUser(user), token };
}

async function getUserById(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });
  return formatUser(user);
}

async function updateUser(userId, data) {
  const user = await prisma.user.update({
    where: { id: userId },
    data
  });
  return formatUser(user);
}

async function addXpToUser(userId, xpAmount) {
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });

  const oldLevel = user.level;
  const newTotalXp = user.totalXp + xpAmount;
  const newLevel = calculateLevel(newTotalXp);

  // TODO: Add XP history tracking for analytics
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: {
      totalXp: newTotalXp,
      level: newLevel
    }
  });

  // Previous approach - was using separate queries, but this is cleaner
  // const temp = await prisma.user.findUnique({ where: { id: userId } });
  // const temp2 = calculateLevel(temp.totalXp + xpAmount);

  if (newLevel > oldLevel) {
    console.log(`User ${user.username} leveled up from ${oldLevel} to ${newLevel}!`);
  }

  return {
    user: formatUser(updatedUser),
    xpGained: xpAmount,
    leveledUp: newLevel > oldLevel,
    oldLevel,
    newLevel
  };
}

async function getUserStats(userId) {
  const user = await prisma.user.findUnique({
    where: { id: userId }
  });

  const taskStats = await prisma.task.groupBy({
    by: ['status'],
    where: { userId },
    _count: true
  });

  const epicTasks = await prisma.task.count({
    where: { 
      userId, 
      difficulty: 'epic',
      status: 'completed'
    }
  });

  const urgentTasks = await prisma.task.count({
    where: { 
      userId, 
      priority: 'urgent',
      status: 'completed'
    }
  });

  const totalTasks = await prisma.task.count({
    where: { userId, status: 'completed' }
  });

  return {
    totalXp: user.totalXp,
    level: user.level,
    currentStreak: user.currentStreak,
    longestStreak: user.longestStreak,
    totalTasksCompleted: totalTasks,
    epicTasksCompleted: epicTasks,
    urgentTasksCompleted: urgentTasks,
    tasksByStatus: taskStats
  };
}

module.exports = {
  createUser,
  loginUser,
  getUserById,
  updateUser,
  addXpToUser,
  getUserStats
};
