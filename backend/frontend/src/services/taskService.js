// task service - extra utilities
// main CRUD is in the store

export function getPriorityColor(priority) {
  const colors = {
    low: 'text-green-400',
    medium: 'text-yellow-400',
    high: 'text-orange-400',
    urgent: 'text-red-400'
  }
  return colors[priority] || 'text-gray-400'
}

export function getPriorityBgColor(priority) {
  const colors = {
    low: 'bg-green-500/20 border-green-500/50',
    medium: 'bg-yellow-500/20 border-yellow-500/50',
    high: 'bg-orange-500/20 border-orange-500/50',
    urgent: 'bg-red-500/20 border-red-500/50'
  }
  return colors[priority] || 'bg-gray-500/20'
}

export function getDifficultyStars(difficulty) {
  const stars = {
    easy: 1,
    medium: 2,
    hard: 3,
    epic: 4
  }
  return stars[difficulty] || 1
}

export function getDifficultyColor(difficulty) {
  const colors = {
    easy: 'text-green-400',
    medium: 'text-yellow-400',
    hard: 'text-orange-400',
    epic: 'text-purple-400'
  }
  return colors[difficulty] || 'text-gray-400'
}
