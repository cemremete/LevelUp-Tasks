// gamification utilities

export function formatXP(xp) {
  if (xp >= 1000000) {
    return (xp / 1000000).toFixed(1) + 'M'
  }
  if (xp >= 1000) {
    return (xp / 1000).toFixed(1) + 'K'
  }
  return xp.toString()
}

export function getLevelTitle(level) {
  if (level >= 25) return 'Legend'
  if (level >= 20) return 'Master'
  if (level >= 15) return 'Expert'
  if (level >= 10) return 'Veteran'
  if (level >= 5) return 'Apprentice'
  return 'Novice'
}

export function getLevelColor(level) {
  if (level >= 25) return 'text-yellow-400' // gold
  if (level >= 20) return 'text-purple-400'
  if (level >= 15) return 'text-pink-400'
  if (level >= 10) return 'text-cyan-400'
  if (level >= 5) return 'text-green-400'
  return 'text-gray-400'
}

export function getStreakEmoji(streak) {
  if (streak >= 30) return '🔥🔥🔥'
  if (streak >= 14) return '🔥🔥'
  if (streak >= 7) return '🔥'
  if (streak >= 3) return '✨'
  return ''
}
