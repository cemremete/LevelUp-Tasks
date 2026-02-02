// socket event names - keeping them in one place
// easier to track what events we have

const EVENTS = {
  // client -> server
  JOIN_LEADERBOARD: 'join_leaderboard',
  LEAVE_LEADERBOARD: 'leave_leaderboard',
  TASK_COMPLETED: 'task_completed',

  // server -> client
  LEADERBOARD_UPDATED: 'leaderboard_updated',
  USER_LEVEL_UP: 'user_level_up',
  ACHIEVEMENT_UNLOCKED: 'achievement_unlocked',
  STREAK_MILESTONE: 'streak_milestone',
  XP_GAINED: 'xp_gained'
};

module.exports = { EVENTS };
