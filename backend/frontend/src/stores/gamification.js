import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'

export const useGamificationStore = defineStore('gamification', () => {
  const xpDetails = ref(null)
  const levelInfo = ref(null)
  const streakInfo = ref(null)
  const dailyQuest = ref(null)
  const loading = ref(false)

  async function fetchXpDetails() {
    try {
      const res = await api.get('/gamification/xp')
      xpDetails.value = res.data
    } catch (err) {
      // console.log('Failed to fetch XP details')
    }
  }

  async function fetchLevelInfo() {
    try {
      const res = await api.get('/gamification/level')
      levelInfo.value = res.data
    } catch (err) {
      // console.log('Failed to fetch level info')
    }
  }

  async function fetchStreakInfo() {
    try {
      const res = await api.get('/gamification/streak')
      streakInfo.value = res.data
    } catch (err) {
      // console.log('Failed to fetch streak info')
    }
  }

  async function fetchDailyQuest() {
    try {
      const res = await api.get('/gamification/daily-quest')
      dailyQuest.value = res.data
    } catch (err) {
      // console.log('Failed to fetch daily quest')
    }
  }

  async function fetchAll() {
    loading.value = true
    await Promise.all([
      fetchXpDetails(),
      fetchLevelInfo(),
      fetchStreakInfo(),
      fetchDailyQuest()
    ])
    loading.value = false
  }

  function updateXp(newXp, newLevel) {
    if (xpDetails.value) {
      xpDetails.value.totalXp = newXp
      xpDetails.value.level = newLevel
    }
    if (levelInfo.value) {
      levelInfo.value.totalXp = newXp
      levelInfo.value.level = newLevel
    }
  }

  function updateStreak(newStreak) {
    if (streakInfo.value) {
      streakInfo.value.currentStreak = newStreak
    }
  }

  return {
    xpDetails,
    levelInfo,
    streakInfo,
    dailyQuest,
    loading,
    fetchXpDetails,
    fetchLevelInfo,
    fetchStreakInfo,
    fetchDailyQuest,
    fetchAll,
    updateXp,
    updateStreak
  }
})
