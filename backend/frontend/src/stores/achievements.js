import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useAchievementStore = defineStore('achievements', () => {
  const allAchievements = ref([])
  const userAchievements = ref([])
  const achievementProgress = ref([])
  const loading = ref(false)

  const unlockedCount = computed(() => userAchievements.value.length)
  const totalCount = computed(() => allAchievements.value.length)

  async function fetchAllAchievements() {
    try {
      const res = await api.get('/achievements')
      allAchievements.value = res.data
    } catch (err) {
      // console.log('Failed to fetch achievements')
    }
  }

  async function fetchUserAchievements() {
    try {
      const res = await api.get('/achievements/unlocked')
      userAchievements.value = res.data
    } catch (err) {
      // console.log('Failed to fetch user achievements')
    }
  }

  async function fetchProgress() {
    loading.value = true
    try {
      const res = await api.get('/achievements/progress')
      achievementProgress.value = res.data
    } catch (err) {
      // console.log('Failed to fetch achievement progress')
    } finally {
      loading.value = false
    }
  }

  function addUnlockedAchievement(achievement) {
    if (!userAchievements.value.find(a => a.id === achievement.id)) {
      userAchievements.value.unshift({
        ...achievement,
        unlockedAt: new Date().toISOString()
      })
    }
  }

  return {
    allAchievements,
    userAchievements,
    achievementProgress,
    loading,
    unlockedCount,
    totalCount,
    fetchAllAchievements,
    fetchUserAchievements,
    fetchProgress,
    addUnlockedAchievement
  }
})
