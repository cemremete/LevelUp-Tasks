import { ref, onMounted, onUnmounted } from 'vue'
import { io } from 'socket.io-client'
import { useAuthStore } from '@/stores/auth'
import { useLeaderboardStore } from '@/stores/leaderboard'
import { useAchievementStore } from '@/stores/achievements'
import { useUIStore } from '@/stores/ui'

export function useWebSocket() {
  const socket = ref(null)
  const connected = ref(false)

  function connect() {
    const authStore = useAuthStore()
    const wsUrl = import.meta.env.VITE_WS_URL || window.location.origin
    
    // TODO: add reconnection logic with exponential backoff
    socket.value = io(wsUrl, {
      auth: {
        token: authStore.token
      },
      transports: ['websocket', 'polling']
    })

    socket.value.on('connect', () => {
      connected.value = true
      console.log('WebSocket connected')
      socket.value.emit('join_leaderboard')
    })

    socket.value.on('disconnect', () => {
      connected.value = false
      console.log('WebSocket disconnected')
    })

    socket.value.on('leaderboard_updated', () => {
      // FIXME: this refetches entire leaderboard, should just update changed entries
      const leaderboardStore = useLeaderboardStore()
      leaderboardStore.fetchGlobalLeaderboard()
    })

    socket.value.on('user_level_up', (data) => {
      const uiStore = useUIStore()
      uiStore.showToast(`${data.username} leveled up to ${data.level}!`, 'success')
    })

    socket.value.on('achievement_unlocked', (data) => {
      const authStore = useAuthStore()
      const achievementStore = useAchievementStore()
      const uiStore = useUIStore()

      // if it's our achievement, add it to the store
      if (data.userId === authStore.user?.id) {
        achievementStore.addUnlockedAchievement(data.achievement)
        uiStore.showToast(`Achievement unlocked: ${data.achievement.name}!`, 'success')
      }
    })
  }

  function disconnect() {
    if (socket.value) {
      socket.value.disconnect()
      socket.value = null
      connected.value = false
    }
  }

  function emit(event, data) {
    if (socket.value && connected.value) {
      socket.value.emit(event, data)
    }
  }

  onMounted(() => {
    connect()
  })

  onUnmounted(() => {
    disconnect()
  })

  return {
    socket,
    connected,
    connect,
    disconnect,
    emit
  }
}
