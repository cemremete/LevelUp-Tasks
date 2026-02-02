// xp calculation utilities (mirrors backend logic)

import { XP_VALUES, PRIORITY_BONUS } from './constants'

export function calculateTaskXP(difficulty, priority) {
  const baseXP = XP_VALUES[difficulty] || XP_VALUES.medium
  const bonus = PRIORITY_BONUS[priority] || 0
  return baseXP + bonus
}

export function calculateLevel(totalXP) {
  return Math.max(1, Math.floor(Math.sqrt(totalXP / 100)))
}

export function xpForLevel(level) {
  return 100 * level * level
}

export function xpToNextLevel(totalXP) {
  const currentLevel = calculateLevel(totalXP)
  const nextLevelXP = xpForLevel(currentLevel + 1)
  return nextLevelXP - totalXP
}

export function levelProgress(totalXP) {
  const currentLevel = calculateLevel(totalXP)
  const currentLevelXP = xpForLevel(currentLevel)
  const nextLevelXP = xpForLevel(currentLevel + 1)
  const progress = (totalXP - currentLevelXP) / (nextLevelXP - currentLevelXP)
  return Math.min(1, Math.max(0, progress))
}

export function getStreakMultiplier(streak) {
  if (streak >= 30) return 2.0
  if (streak >= 14) return 1.5
  if (streak >= 7) return 1.25
  if (streak >= 3) return 1.1
  return 1.0
}
