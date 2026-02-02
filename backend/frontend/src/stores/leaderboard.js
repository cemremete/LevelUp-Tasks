import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/services/api'

export const useLeaderboardStore = defineStore('leaderboard', () => {
  const globalLeaderboard = ref([])
  const weeklyLeaderboard = ref([])
  const userRank = ref(null)
  const loading = ref(false)

  async function fetchGlobalLeaderboard(limit = 100) {
    loading.value = true
    try {
      const res = await api.get(`/leaderboard/global?limit=${limit}`)
      globalLeaderboard.value = res.data
    } catch (err) {
      // console.log('Failed to fetch global leaderboard')
    } finally {
      loading.value = false
    }
  }

  async function fetchWeeklyLeaderboard(limit = 100) {
    loading.value = true
    try {
      const res = await api.get(`/leaderboard/weekly?limit=${limit}`)
      weeklyLeaderboard.value = res.data
    } catch (err) {
      // console.log('Failed to fetch weekly leaderboard')
    } finally {
      loading.value = false
    }
  }

  async function fetchUserRank() {
    try {
      const res = await api.get('/leaderboard/rank')
      userRank.value = res.data.rank
    } catch (err) {
      // not logged in or error
      userRank.value = null
    }
  }

  function setLeaderboard(data) {
    globalLeaderboard.value = data
  }

  return {
    globalLeaderboard,
    weeklyLeaderboard,
    userRank,
    loading,
    fetchGlobalLeaderboard,
    fetchWeeklyLeaderboard,
    fetchUserRank,
    setLeaderboard
  }
})
