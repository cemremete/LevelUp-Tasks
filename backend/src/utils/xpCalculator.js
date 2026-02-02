const { 
  DIFFICULTY_MULTIPLIER, 
  PRIORITY_BONUS, 
  BASE_XP,
  MAX_STREAK_BONUS_DAYS,
  STREAK_BONUS_PER_DAY,
  XP_LEVEL_DIVISOR
} = require('../config/constants');

// calculate xp reward for a task
function calculateTaskXP(task, userStreak = 0) {
  let xp = BASE_XP;

  // difficulty multiplier
  const diffMult = DIFFICULTY_MULTIPLIER[task.difficulty] || 1;
  xp = xp * diffMult;

  // priority bonus
  const prioBonus = PRIORITY_BONUS[task.priority] || 0;
  xp = xp + prioBonus;

  // deadline bonus - closer deadline = more xp
  if (task.dueDate) {
    const hoursUntilDue = (new Date(task.dueDate) - new Date()) / (1000 * 60 * 60);
    if (hoursUntilDue > 0 && hoursUntilDue < 24) {
      xp += 15;
    } else if (hoursUntilDue > 0 && hoursUntilDue < 48) {
      xp += 10;
    } else if (hoursUntilDue > 0 && hoursUntilDue < 72) {
      xp += 5;
    }
  }

  // streak multiplier (capped at 60% bonus)
  const streakDays = Math.min(userStreak, MAX_STREAK_BONUS_DAYS);
  const streakMult = 1 + (streakDays * STREAK_BONUS_PER_DAY);
  xp = xp * streakMult;

  return Math.floor(xp);
}

// level = floor(sqrt(xp / 100))
function calculateLevel(totalXp) {
  const level = Math.floor(Math.sqrt(totalXp / XP_LEVEL_DIVISOR));
  return Math.max(1, level);
}

// xp needed to reach a specific level
function getXPForLevel(level) {
  return XP_LEVEL_DIVISOR * level * level;
}

// xp needed to reach next level from current xp
function getXPToNextLevel(currentXp) {
  const currentLevel = calculateLevel(currentXp);
  const nextLevelXp = getXPForLevel(currentLevel + 1);
  return nextLevelXp - currentXp;
}

// progress percentage to next level
function getLevelProgress(currentXp) {
  const currentLevel = calculateLevel(currentXp);
  const currentLevelXp = getXPForLevel(currentLevel);
  const nextLevelXp = getXPForLevel(currentLevel + 1);
  
  const progress = (currentXp - currentLevelXp) / (nextLevelXp - currentLevelXp);
  return Math.min(Math.max(progress, 0), 1);
}

module.exports = {
  calculateTaskXP,
  calculateLevel,
  getXPForLevel,
  getXPToNextLevel,
  getLevelProgress
};
