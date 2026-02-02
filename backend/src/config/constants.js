// xp multipliers - tweaked these a bunch to feel right
const DIFFICULTY_MULTIPLIER = {
  easy: 1,
  medium: 2.5,
  hard: 5,
  epic: 10
};

const PRIORITY_BONUS = {
  low: 0,
  medium: 5,
  high: 10,
  urgent: 20
};

// base xp for completing any task
const BASE_XP = 10;

// max streak bonus is 60% (2% per day, capped at 30 days)
const MAX_STREAK_BONUS_DAYS = 30;
const STREAK_BONUS_PER_DAY = 0.02;

// level formula: level = floor(sqrt(xp / 100))
// so level 10 needs 10000 xp, level 25 needs 62500 xp
const XP_LEVEL_DIVISOR = 100;

module.exports = {
  DIFFICULTY_MULTIPLIER,
  PRIORITY_BONUS,
  BASE_XP,
  MAX_STREAK_BONUS_DAYS,
  STREAK_BONUS_PER_DAY,
  XP_LEVEL_DIVISOR
};
