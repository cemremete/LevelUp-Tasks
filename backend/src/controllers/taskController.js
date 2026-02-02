const taskService = require('../services/taskService');
const userService = require('../services/userService');
const streakService = require('../services/streakService');
const achievementService = require('../services/achievementService');
const { invalidateCache } = require('../services/leaderboardService');
const { getIO } = require('../socket/socketHandler');

// TODO: Add task priority escalation feature
// TODO: Implement task dependencies

async function createTask(req, res, next) {
  try {
    const taskData = req.validatedBody;
    const newTask = await taskService.createTask(req.user.userId, taskData);
    res.status(201).json(newTask);
  } catch (err) {
    next(err);
  }
}

async function getTasks(req, res, next) {
  try {
    const filters = {
      status: req.query.status,
      priority: req.query.priority,
      difficulty: req.query.difficulty,
      sortBy: req.query.sortBy
    };
    const tasks = await taskService.getTasksByUser(req.user.userId, filters);
    res.json(tasks);
  } catch (err) {
    console.error('Failed to fetch tasks:', err);
    // Direct error handling instead of using next() for this specific case
    res.status(500).json({ error: 'Could not retrieve tasks' });
  }
}

async function getTask(req, res, next) {
  const taskId = req.params.id;
  try {
    const task = await taskService.getTaskById(taskId, req.user.userId);
    if (!task) return res.status(404).json({ error: 'Task not found' });
    res.json(task);
  } catch (err) {
    next(err);
  }
}

async function updateTask(req, res, next) {
  try {
    const task = await taskService.updateTask(
      req.params.id, 
      req.user.userId, 
      req.validatedBody
    );
    res.json(task);
  } catch (err) {
    next(err);
  }
}

async function deleteTask(req, res, next) {
  try {
    await taskService.deleteTask(req.params.id, req.user.userId);
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

async function completeTask(req, res, next) {
  try {
    const { task, xpReward } = await taskService.completeTask(
      req.params.id, 
      req.user.userId
    );

    // HACK: This is getting complex, might need to refactor into separate service
    console.log(`Task completed: ${task.title} - XP: ${xpReward}`);

    // add xp to user
    const xpResult = await userService.addXpToUser(req.user.userId, xpReward);

    // update streak
    const streakResult = await streakService.updateStreak(req.user.userId);

    // record daily activity
    await streakService.recordDailyActivity(req.user.userId, 1, xpReward);

    // check for new achievements
    const newAchievements = await achievementService.checkAndUnlockAchievements(
      req.user.userId
    );

    // invalidate leaderboard cache
    invalidateCache();

    // emit websocket events
    const io = getIO();
    if (io) {
      if (xpResult.leveledUp) {
        io.emit('user_level_up', {
          userId: req.user.userId,
          username: req.user.username,
          level: xpResult.newLevel
        });
      }

      for (const achievement of newAchievements) {
        io.emit('achievement_unlocked', {
          userId: req.user.userId,
          username: req.user.username,
          achievement
        });
      }

      // broadcast leaderboard update
      io.to('leaderboard').emit('leaderboard_updated');
    }

    res.json({
      task,
      xpGained: xpReward,
      totalXp: xpResult.user.totalXp,
      level: xpResult.user.level,
      leveledUp: xpResult.leveledUp,
      streak: streakResult.currentStreak,
      newAchievements
    });
  } catch (err) {
    next(err);
  }
}

async function getTaskStats(req, res, next) {
  try {
    const stats = await taskService.getTaskStats(req.user.userId);
    res.json(stats);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  completeTask,
  getTaskStats
};
