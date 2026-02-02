import { computed } from 'vue'
import { useGamificationStore } from '@/stores/gamification'
import { useAuthStore } from '@/stores/auth'

export function useXP() {
  const gamificationStore = useGamificationStore()
  const authStore = useAuthStore()

  const totalXp = computed(() => 
    gamificationStore.xpDetails?.totalXp || authStore.user?.totalXp || 0
  )

  const level = computed(() => 
    gamificationStore.xpDetails?.level || authStore.user?.level || 1
  )

  const progressPercent = computed(() => 
    gamificationStore.xpDetails?.progressPercent || 0
  )

  const xpToNextLevel = computed(() => 
    gamificationStore.xpDetails?.xpToNextLevel || 100
  )

  const currentStreak = computed(() => 
    gamificationStore.streakInfo?.currentStreak || authStore.user?.currentStreak || 0
  )

  // calculate level from xp (same formula as backend)
  function calculateLevel(xp) {
    return Math.max(1, Math.floor(Math.sqrt(xp / 100)))
  }

  // xp needed for a specific level
  function xpForLevel(lvl) {
    return 100 * lvl * lvl
  }

  return {
    totalXp,
    level,
    progressPercent,
    xpToNextLevel,
    currentStreak,
    calculateLevel,
    xpForLevel
  }
}
