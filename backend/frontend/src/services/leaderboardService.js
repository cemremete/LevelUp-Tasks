// leaderboard utilities

export function getRankBadge(rank) {
  if (rank === 1) return '🥇'
  if (rank === 2) return '🥈'
  if (rank === 3) return '🥉'
  return `#${rank}`
}

export function getRankColor(rank) {
  if (rank === 1) return 'text-yellow-400 glow-orange'
  if (rank === 2) return 'text-gray-300'
  if (rank === 3) return 'text-orange-400'
  return 'text-white'
}

export function getRankGlow(rank) {
  if (rank === 1) return 'shadow-[0_0_20px_rgba(255,184,77,0.6)]'
  if (rank === 2) return 'shadow-[0_0_15px_rgba(192,192,192,0.4)]'
  if (rank === 3) return 'shadow-[0_0_15px_rgba(205,127,50,0.4)]'
  return ''
}
