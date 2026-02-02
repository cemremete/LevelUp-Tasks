<script setup>
import { computed, onMounted } from 'vue'
import { useTaskStore } from '@/stores/tasks'
import { useGamificationStore } from '@/stores/gamification'
import { useAuthStore } from '@/stores/auth'
import MainLayout from '@/components/layout/MainLayout.vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import NeonButton from '@/components/ui/NeonButton.vue'
import { useXP } from '@/composables/useXP'

const taskStore = useTaskStore()
const gamificationStore = useGamificationStore()
const authStore = useAuthStore()
const { totalXp, level, progressPercent, currentStreak } = useXP()

const user = computed(() => authStore.user)
const pendingTasks = computed(() => taskStore.pendingTasks.slice(0, 5))
const dailyQuest = computed(() => gamificationStore.dailyQuest)

onMounted(() => {
  gamificationStore.fetchDailyQuest()
})
</script>

<template>
  <MainLayout>
    <div class="max-w-6xl mx-auto">
      <!-- welcome header -->
      <div class="mb-8">
        <h1 class="font-heading text-3xl font-bold text-white mb-2">
          Welcome back, {{ user?.username || 'Adventurer' }}! 👋
        </h1>
        <p class="text-gray-400">Ready to level up today?</p>
      </div>

      <!-- stats grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <GlassCard glow="purple">
          <div class="text-center">
            <div class="text-4xl font-bold text-purple-400 font-mono">{{ level }}</div>
            <div class="text-gray-400 text-sm mt-1">Current Level</div>
          </div>
        </GlassCard>
        
        <GlassCard glow="cyan">
          <div class="text-center">
            <div class="text-4xl font-bold text-cyan-400 font-mono">{{ totalXp.toLocaleString() }}</div>
            <div class="text-gray-400 text-sm mt-1">Total XP</div>
          </div>
        </GlassCard>
        
        <GlassCard glow="orange">
          <div class="text-center">
            <div class="text-4xl font-bold text-orange-400 font-mono flex items-center justify-center gap-1">
              <span>🔥</span> {{ currentStreak }}
            </div>
            <div class="text-gray-400 text-sm mt-1">Day Streak</div>
          </div>
        </GlassCard>
        
        <GlassCard glow="green">
          <div class="text-center">
            <div class="text-4xl font-bold text-green-400 font-mono">{{ taskStore.stats?.completedToday || 0 }}</div>
            <div class="text-gray-400 text-sm mt-1">Tasks Today</div>
          </div>
        </GlassCard>
      </div>

      <div class="grid lg:grid-cols-3 gap-6">
        <!-- main content -->
        <div class="lg:col-span-2 space-y-6">
          <!-- level progress -->
          <GlassCard>
            <h2 class="font-heading text-lg font-bold text-white mb-4">Level Progress</h2>
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 rounded-full gradient-purple glow-purple flex items-center justify-center text-2xl font-bold text-white">
                {{ level }}
              </div>
              <div class="flex-1">
                <div class="flex justify-between text-sm mb-2">
                  <span class="text-gray-400">Progress to Level {{ level + 1 }}</span>
                  <span class="text-cyan-400 font-mono">{{ progressPercent }}%</span>
                </div>
                <div class="h-3 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    class="h-full gradient-cyan transition-all duration-500"
                    :style="{ width: `${progressPercent}%` }"
                  />
                </div>
              </div>
            </div>
          </GlassCard>

          <!-- pending tasks -->
          <GlassCard>
            <div class="flex items-center justify-between mb-4">
              <h2 class="font-heading text-lg font-bold text-white">Pending Tasks</h2>
              <router-link to="/tasks">
                <NeonButton variant="outline" size="sm">View All</NeonButton>
              </router-link>
            </div>
            
            <div v-if="pendingTasks.length === 0" class="text-center py-8">
              <div class="text-4xl mb-2">🎉</div>
              <p class="text-gray-400">All caught up! Create a new task to earn XP.</p>
            </div>
            
            <div v-else class="space-y-3">
              <div 
                v-for="task in pendingTasks" 
                :key="task.id"
                class="flex items-center justify-between p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-colors"
              >
                <div class="flex items-center gap-3">
                  <div class="w-2 h-2 rounded-full" :class="{
                    'bg-green-400': task.priority === 'low',
                    'bg-yellow-400': task.priority === 'medium',
                    'bg-orange-400': task.priority === 'high',
                    'bg-red-400': task.priority === 'urgent'
                  }"/>
                  <span class="text-white">{{ task.title }}</span>
                </div>
                <span class="text-green-400 font-mono text-sm">+{{ task.xpReward }} XP</span>
              </div>
            </div>
          </GlassCard>
        </div>

        <!-- sidebar -->
        <div class="space-y-6">
          <!-- daily quest -->
          <GlassCard glow="pink">
            <h2 class="font-heading text-lg font-bold text-white mb-4">🎯 Daily Quest</h2>
            <div v-if="dailyQuest">
              <p class="text-gray-300 mb-3">{{ dailyQuest.description }}</p>
              <div class="flex justify-between text-sm mb-2">
                <span class="text-gray-400">Progress</span>
                <span class="text-pink-400 font-mono">{{ dailyQuest.progress }}/{{ dailyQuest.target }}</span>
              </div>
              <div class="h-2 bg-white/10 rounded-full overflow-hidden mb-3">
                <div 
                  class="h-full gradient-pink transition-all duration-500"
                  :style="{ width: `${(dailyQuest.progress / dailyQuest.target) * 100}%` }"
                />
              </div>
              <div class="flex items-center justify-between">
                <span class="text-green-400 font-mono text-sm">+{{ dailyQuest.xpReward }} XP</span>
                <span v-if="dailyQuest.isComplete" class="text-green-400 text-sm">✓ Complete!</span>
              </div>
            </div>
            <div v-else class="text-gray-400 text-sm">Loading quest...</div>
          </GlassCard>

          <!-- quick actions -->
          <GlassCard>
            <h2 class="font-heading text-lg font-bold text-white mb-4">Quick Actions</h2>
            <div class="space-y-3">
              <router-link to="/tasks" class="block">
                <NeonButton variant="orange" class="w-full">+ New Task</NeonButton>
              </router-link>
              <router-link to="/leaderboard" class="block">
                <NeonButton variant="outline" class="w-full">View Leaderboard</NeonButton>
              </router-link>
              <router-link to="/achievements" class="block">
                <NeonButton variant="outline" class="w-full">My Achievements</NeonButton>
              </router-link>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  </MainLayout>
</template>
