<script setup>
import { computed, onMounted } from 'vue'
import { useTaskStore } from '@/stores/tasks'
import { useGamificationStore } from '@/stores/gamification'
import { useAuthStore } from '@/stores/auth'
import MainLayout from '@/components/layout/MainLayout.vue'
import GlassCard from '@/components/ui/GlassCard.vue'

const taskStore = useTaskStore()
const gamificationStore = useGamificationStore()
const authStore = useAuthStore()

const user = computed(() => authStore.user)
const stats = computed(() => taskStore.stats)
const levelInfo = computed(() => gamificationStore.levelInfo)
const streakInfo = computed(() => gamificationStore.streakInfo)

onMounted(() => {
  taskStore.fetchStats()
  gamificationStore.fetchAll()
})
</script>

<template>
  <MainLayout>
    <div class="max-w-5xl mx-auto">
      <!-- header -->
      <div class="text-center mb-8">
        <h1 class="font-heading text-4xl font-bold text-white mb-2">📊 Statistics</h1>
        <p class="text-gray-400">Track your productivity journey</p>
      </div>

      <!-- main stats grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <GlassCard glow="purple" class="text-center">
          <div class="text-4xl font-bold text-purple-400 font-mono">{{ user?.level || 1 }}</div>
          <div class="text-gray-400 text-sm mt-1">Current Level</div>
        </GlassCard>
        
        <GlassCard glow="cyan" class="text-center">
          <div class="text-4xl font-bold text-cyan-400 font-mono">{{ (user?.totalXp || 0).toLocaleString() }}</div>
          <div class="text-gray-400 text-sm mt-1">Total XP Earned</div>
        </GlassCard>
        
        <GlassCard glow="orange" class="text-center">
          <div class="text-4xl font-bold text-orange-400 font-mono flex items-center justify-center gap-1">
            🔥 {{ streakInfo?.currentStreak || 0 }}
          </div>
          <div class="text-gray-400 text-sm mt-1">Current Streak</div>
        </GlassCard>
        
        <GlassCard glow="green" class="text-center">
          <div class="text-4xl font-bold text-green-400 font-mono">{{ stats?.completed || 0 }}</div>
          <div class="text-gray-400 text-sm mt-1">Tasks Completed</div>
        </GlassCard>
      </div>

      <div class="grid lg:grid-cols-2 gap-6">
        <!-- task breakdown -->
        <GlassCard>
          <h2 class="font-heading text-lg font-bold text-white mb-4">Task Breakdown</h2>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-gray-400">Total Tasks</span>
              <span class="font-mono text-white">{{ stats?.total || 0 }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-gray-400">Completed</span>
              <span class="font-mono text-green-400">{{ stats?.completed || 0 }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-gray-400">Pending</span>
              <span class="font-mono text-yellow-400">{{ stats?.pending || 0 }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-gray-400">In Progress</span>
              <span class="font-mono text-cyan-400">{{ stats?.inProgress || 0 }}</span>
            </div>
            
            <!-- completion rate -->
            <div class="pt-4 border-t border-white/10">
              <div class="flex justify-between text-sm mb-2">
                <span class="text-gray-400">Completion Rate</span>
                <span class="text-purple-400 font-mono">
                  {{ stats?.total ? Math.round((stats.completed / stats.total) * 100) : 0 }}%
                </span>
              </div>
              <div class="h-3 bg-white/10 rounded-full overflow-hidden">
                <div 
                  class="h-full gradient-purple transition-all duration-500"
                  :style="{ width: `${stats?.total ? (stats.completed / stats.total) * 100 : 0}%` }"
                />
              </div>
            </div>
          </div>
        </GlassCard>

        <!-- streak info -->
        <GlassCard>
          <h2 class="font-heading text-lg font-bold text-white mb-4">Streak Stats</h2>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-gray-400">Current Streak</span>
              <span class="font-mono text-orange-400">🔥 {{ streakInfo?.currentStreak || 0 }} days</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-gray-400">Longest Streak</span>
              <span class="font-mono text-yellow-400">⭐ {{ streakInfo?.longestStreak || 0 }} days</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-gray-400">Tasks Today</span>
              <span class="font-mono text-green-400">{{ stats?.completedToday || 0 }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-gray-400">Tasks This Week</span>
              <span class="font-mono text-cyan-400">{{ stats?.completedThisWeek || 0 }}</span>
            </div>
          </div>
        </GlassCard>

        <!-- xp breakdown -->
        <GlassCard>
          <h2 class="font-heading text-lg font-bold text-white mb-4">XP Breakdown</h2>
          <div class="space-y-4">
            <div class="flex items-center justify-between">
              <span class="text-gray-400">XP from Tasks</span>
              <span class="font-mono text-green-400">{{ (levelInfo?.xpFromTasks || 0).toLocaleString() }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="text-gray-400">XP from Achievements</span>
              <span class="font-mono text-purple-400">{{ (levelInfo?.xpFromAchievements || 0).toLocaleString() }}</span>
            </div>
            <div class="flex items-center justify-between pt-4 border-t border-white/10">
              <span class="text-white font-medium">Total XP</span>
              <span class="font-mono text-cyan-400 font-bold">{{ (levelInfo?.totalXp || 0).toLocaleString() }}</span>
            </div>
          </div>
        </GlassCard>

        <!-- level progress -->
        <GlassCard>
          <h2 class="font-heading text-lg font-bold text-white mb-4">Level Progress</h2>
          <div class="flex items-center gap-4 mb-4">
            <div class="w-16 h-16 rounded-full gradient-purple glow-purple flex items-center justify-center text-2xl font-bold text-white">
              {{ user?.level || 1 }}
            </div>
            <div class="flex-1">
              <div class="text-white font-medium">Level {{ user?.level || 1 }}</div>
              <div class="text-gray-400 text-sm">{{ (levelInfo?.totalXp || 0).toLocaleString() }} / {{ (levelInfo?.nextLevelAt || 0).toLocaleString() }} XP</div>
            </div>
          </div>
          <div class="h-3 bg-white/10 rounded-full overflow-hidden">
            <div 
              class="h-full gradient-cyan transition-all duration-500"
              :style="{ width: `${(levelInfo?.progress || 0) * 100}%` }"
            />
          </div>
          <div class="text-right text-sm text-gray-400 mt-2">
            {{ Math.round((levelInfo?.progress || 0) * 100) }}% to next level
          </div>
        </GlassCard>
      </div>
    </div>
  </MainLayout>
</template>
