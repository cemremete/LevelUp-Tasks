// all the achievements in the game
// probably should move this to db eventually but works for now
const ACHIEVEMENTS = [
  {
    name: 'First Steps',
    description: 'Complete your first task',
    icon: '🎯',
    rarity: 'common',
    xpReward: 50,
    conditionType: 'tasks_completed',
    conditionValue: 1
  },
  {
    name: 'Getting Started',
    description: 'Complete 10 tasks',
    icon: '✨',
    rarity: 'common',
    xpReward: 100,
    conditionType: 'tasks_completed',
    conditionValue: 10
  },
  {
    name: 'Task Master',
    description: 'Complete 100 tasks',
    icon: '💯',
    rarity: 'rare',
    xpReward: 500,
    conditionType: 'tasks_completed',
    conditionValue: 100
  },
  {
    name: 'Productivity Machine',
    description: 'Complete 500 tasks',
    icon: '🤖',
    rarity: 'epic',
    xpReward: 2000,
    conditionType: 'tasks_completed',
    conditionValue: 500
  },
  {
    name: 'Week Warrior',
    description: 'Maintain a 7-day streak',
    icon: '🔥',
    rarity: 'rare',
    xpReward: 200,
    conditionType: 'streak_days',
    conditionValue: 7
  },
  {
    name: 'Fortnight Fighter',
    description: 'Maintain a 14-day streak',
    icon: '⚡',
    rarity: 'rare',
    xpReward: 400,
    conditionType: 'streak_days',
    conditionValue: 14
  },
  {
    name: 'Monthly Master',
    description: 'Maintain a 30-day streak',
    icon: '🌟',
    rarity: 'epic',
    xpReward: 1000,
    conditionType: 'streak_days',
    conditionValue: 30
  },
  {
    name: 'Rising Star',
    description: 'Reach level 5',
    icon: '⭐',
    rarity: 'common',
    xpReward: 150,
    conditionType: 'level_reached',
    conditionValue: 5
  },
  {
    name: 'Leveling Up',
    description: 'Reach level 10',
    icon: '🌙',
    rarity: 'rare',
    xpReward: 500,
    conditionType: 'level_reached',
    conditionValue: 10
  },
  {
    name: 'Power Player',
    description: 'Reach level 20',
    icon: '💪',
    rarity: 'epic',
    xpReward: 1500,
    conditionType: 'level_reached',
    conditionValue: 20
  },
  {
    name: 'The Unstoppable',
    description: 'Reach level 25',
    icon: '👑',
    rarity: 'legendary',
    xpReward: 5000,
    conditionType: 'level_reached',
    conditionValue: 25
  },
  {
    name: 'Epic Slayer',
    description: 'Complete 10 epic difficulty tasks',
    icon: '⚔️',
    rarity: 'epic',
    xpReward: 750,
    conditionType: 'epic_tasks_completed',
    conditionValue: 10
  },
  {
    name: 'Urgent Hero',
    description: 'Complete 20 urgent priority tasks',
    icon: '🚨',
    rarity: 'rare',
    xpReward: 300,
    conditionType: 'urgent_tasks_completed',
    conditionValue: 20
  },
  {
    name: 'Early Bird',
    description: 'Complete a task before 6 AM',
    icon: '🌅',
    rarity: 'rare',
    xpReward: 200,
    conditionType: 'early_bird',
    conditionValue: 1
  },
  {
    name: 'Night Owl',
    description: 'Complete a task after midnight',
    icon: '🦉',
    rarity: 'rare',
    xpReward: 200,
    conditionType: 'night_owl',
    conditionValue: 1
  }
];

module.exports = { ACHIEVEMENTS };
