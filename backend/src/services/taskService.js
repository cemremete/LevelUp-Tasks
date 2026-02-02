const { prisma } = require('../config/database');
const { calculateTaskXP } = require('../utils/xpCalculator');
const { formatTask } = require('../utils/formatters');

async function createTask(userId, taskData) {
  // calculate xp reward based on difficulty and priority
  const xpReward = calculateTaskXP(taskData, 0);

  const task = await prisma.task.create({
    data: {
      userId,
      title: taskData.title,
      description: taskData.description || null,
      priority: taskData.priority || 'medium',
      difficulty: taskData.difficulty || 'medium',
      dueDate: taskData.dueDate ? new Date(taskData.dueDate) : null,
      xpReward
    }
  });

  return formatTask(task);
}

async function getTasksByUser(userId, filters = {}) {
  const where = { userId };

  if (filters.status) {
    where.status = filters.status;
  }

  if (filters.priority) {
    where.priority = filters.priority;
  }

  if (filters.difficulty) {
    where.difficulty = filters.difficulty;
  }

  // default sort by created date, newest first
  const orderBy = filters.sortBy === 'dueDate' 
    ? { dueDate: 'asc' }
    : filters.sortBy === 'priority'
    ? { priority: 'desc' }
    : filters.sortBy === 'xpReward'
    ? { xpReward: 'desc' }
    : { createdAt: 'desc' };

  const tasks = await prisma.task.findMany({
    where,
    orderBy
  });

  return tasks.map(formatTask);
}

async function getTaskById(taskId, userId) {
  const task = await prisma.task.findFirst({
    where: { 
      id: taskId,
      userId // make sure user owns this task
    }
  });

  if (!task) {
    const err = new Error('Task not found');
    err.statusCode = 404;
    throw err;
  }

  return formatTask(task);
}

async function updateTask(taskId, userId, updateData) {
  // first check if task exists and belongs to user
  const existing = await prisma.task.findFirst({
    where: { id: taskId, userId }
  });

  if (!existing) {
    const err = new Error('Task not found');
    err.statusCode = 404;
    throw err;
  }

  // recalculate xp if difficulty or priority changed
  let xpReward = existing.xpReward;
  if (updateData.difficulty || updateData.priority) {
    const taskForCalc = {
      ...existing,
      ...updateData
    };
    xpReward = calculateTaskXP(taskForCalc, 0);
  }

  const task = await prisma.task.update({
    where: { id: taskId },
    data: {
      ...updateData,
      xpReward,
      dueDate: updateData.dueDate ? new Date(updateData.dueDate) : undefined
    }
  });

  return formatTask(task);
}

async function deleteTask(taskId, userId) {
  const existing = await prisma.task.findFirst({
    where: { id: taskId, userId }
  });

  if (!existing) {
    const err = new Error('Task not found');
    err.statusCode = 404;
    throw err;
  }

  await prisma.task.delete({
    where: { id: taskId }
  });

  return { success: true };
}

async function completeTask(taskId, userId) {
  const task = await prisma.task.findFirst({
    where: { id: taskId, userId }
  });

  if (!task) {
    const err = new Error('Task not found');
    err.statusCode = 404;
    throw err;
  }

  if (task.status === 'completed') {
    const err = new Error('Task already completed');
    err.statusCode = 400;
    throw err;
  }

  const completedTask = await prisma.task.update({
    where: { id: taskId },
    data: {
      status: 'completed',
      completedAt: new Date()
    }
  });

  return {
    task: formatTask(completedTask),
    xpReward: completedTask.xpReward
  };
}

async function getTaskStats(userId) {
  const total = await prisma.task.count({ where: { userId } });
  const completed = await prisma.task.count({ 
    where: { userId, status: 'completed' } 
  });
  const pending = await prisma.task.count({ 
    where: { userId, status: 'pending' } 
  });
  const inProgress = await prisma.task.count({ 
    where: { userId, status: 'in_progress' } 
  });

  // tasks completed today
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const completedToday = await prisma.task.count({
    where: {
      userId,
      status: 'completed',
      completedAt: { gte: today }
    }
  });

  // tasks completed this week
  const weekAgo = new Date();
  weekAgo.setDate(weekAgo.getDate() - 7);
  const completedThisWeek = await prisma.task.count({
    where: {
      userId,
      status: 'completed',
      completedAt: { gte: weekAgo }
    }
  });

  return {
    total,
    completed,
    pending,
    inProgress,
    completedToday,
    completedThisWeek
  };
}

module.exports = {
  createTask,
  getTasksByUser,
  getTaskById,
  updateTask,
  deleteTask,
  completeTask,
  getTaskStats
};
