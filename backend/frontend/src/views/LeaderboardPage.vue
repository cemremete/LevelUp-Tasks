<script setup>
import { ref, computed, onMounted } from 'vue'
import { useLeaderboardStore } from '@/stores/leaderboard'
import { useAuthStore } from '@/stores/auth'
import MainLayout from '@/components/layout/MainLayout.vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'

const leaderboardStore = useLeaderboardStore()
const authStore = useAuthStore()

const activeTab = ref('global')

const leaderboard = computed(() => 
  activeTab.value === 'global' 
    ? leaderboardStore.globalLeaderboard 
    : leaderboardStore.weeklyLeaderboard
)

function getRankBadge(rank) {
  if (rank === 1) return '🥇'
  if (rank === 2) return '🥈'
  if (rank === 3) return '🥉'
  return `#${rank}`
}

function getRankClass(rank) {
  if (rank === 1) return 'bg-yellow-500/20 border-yellow-500/50'
  if (rank === 2) return 'bg-gray-400/20 border-gray-400/50'
  if (rank === 3) return 'bg-orange-600/20 border-orange-600/50'
  return ''
}

function isCurrentUser(userId) {
  return authStore.user?.id === userId
}

async function switchTab(tab) {
  activeTab.value = tab
  if (tab === 'global') {
    await leaderboardStore.fetchGlobalLeaderboard()
  } else {
    await leaderboardStore.fetchWeeklyLeaderboard()
  }
}

onMounted(async () => {
  await leaderboardStore.fetchGlobalLeaderboard()
  if (authStore.isAuthenticated) {
    await leaderboardStore.fetchUserRank()
  }
})
</script>

<template>
  <MainLayout>
    <div class="max-w-4xl mx-auto">
      <!-- header -->
      <div class="text-center mb-8">
        <h1 class="font-heading text-4xl font-bold text-white mb-2">🏆 Leaderboard</h1>
        <p class="text-gray-400">See how you stack up against other players</p>
      </div>

      <!-- user rank card -->
      <GlassCard v-if="authStore.isAuthenticated && leaderboardStore.userRank" glow="cyan" class="mb-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
              {{ authStore.user?.username?.charAt(0).toUpperCase() }}
            </div>
            <div>
              <div class="text-white font-medium">{{ authStore.user?.username }}</div>
              <div class="text-gray-400 text-sm">Your current rank</div>
            </div>
          </div>
          <div class="text-right">
            <div class="text-3xl font-bold text-cyan-400 font-mono">#{{ leaderboardStore.userRank }}</div>
            <div class="text-gray-400 text-sm">{{ authStore.user?.totalXp?.toLocaleString() }} XP</div>
          </div>
        </div>
      </GlassCard>

      <!-- tabs -->
      <div class="flex gap-2 mb-6">
        <button
          :class="[
            'px-6 py-3 rounded-xl font-medium transition-colors',
            activeTab === 'global' 
              ? 'gradient-purple glow-purple text-white' 
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          ]"
          @click="switchTab('global')"
        >
          🌍 Global
        </button>
        <button
          :class="[
            'px-6 py-3 rounded-xl font-medium transition-colors',
            activeTab === 'weekly' 
              ? 'gradient-cyan glow-cyan text-gray-900' 
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          ]"
          @click="switchTab('weekly')"
        >
          📅 This Week
        </button>
      </div>

      <!-- leaderboard table -->
      <GlassCard padding="sm">
        <div v-if="leaderboardStore.loading" class="flex justify-center py-12">
          <LoadingSpinner size="lg" />
        </div>

        <div v-else-if="leaderboard.length === 0" class="text-center py-12 text-gray-400">
          No players yet. Be the first!
        </div>

        <div v-else class="divide-y divide-white/10">
          <div
            v-for="entry in leaderboard"
            :key="entry.userId"
            :class="[
              'flex items-center gap-4 p-4 transition-colors',
              isCurrentUser(entry.userId) ? 'bg-cyan-500/10 border-l-2 border-cyan-500' : 'hover:bg-white/5',
              getRankClass(entry.rank)
            ]"
          >
            <!-- rank -->
            <div class="w-12 text-center">
              <span :class="['text-xl font-bold', entry.rank <= 3 ? 'text-2xl' : 'text-gray-400']">
                {{ getRankBadge(entry.rank) }}
              </span>
            </div>

            <!-- avatar -->
            <div class="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
              {{ entry.username?.charAt(0).toUpperCase() }}
            </div>

            <!-- user info -->
            <div class="flex-1">
              <div :class="['font-medium', isCurrentUser(entry.userId) ? 'text-cyan-400' : 'text-white']">
                {{ entry.username }}
                <span v-if="isCurrentUser(entry.userId)" class="text-xs text-cyan-400 ml-2">(You)</span>
              </div>
              <div class="text-gray-400 text-sm">Level {{ entry.level }}</div>
            </div>

            <!-- streak -->
            <div v-if="entry.currentStreak > 0" class="text-orange-400 text-sm">
              🔥 {{ entry.currentStreak }}
            </div>

            <!-- xp -->
            <div class="text-right">
              <div class="text-green-400 font-mono font-bold">
                {{ activeTab === 'weekly' ? entry.weeklyXp?.toLocaleString() : entry.totalXp?.toLocaleString() }} XP
              </div>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  </MainLayout>
</template>
