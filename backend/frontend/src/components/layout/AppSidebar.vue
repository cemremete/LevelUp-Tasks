<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useTaskStore } from '@/stores/tasks'
import { useXP } from '@/composables/useXP'

const route = useRoute()
const taskStore = useTaskStore()
const { totalXp, level, currentStreak } = useXP()

const navItems = [
  { path: '/dashboard', icon: '🏠', label: 'Dashboard' },
  { path: '/tasks', icon: '✅', label: 'My Tasks' },
  { path: '/leaderboard', icon: '🏆', label: 'Leaderboard' },
  { path: '/achievements', icon: '🏅', label: 'Achievements' },
  { path: '/stats', icon: '📊', label: 'Statistics' },
  { path: '/settings', icon: '⚙️', label: 'Settings' },
]

const isActive = (path) => route.path === path

const completedToday = computed(() => taskStore.stats?.completedToday || 0)
</script>

<template>
  <aside class="w-64 bg-cosmic-darker/50 border-r border-white/10 min-h-screen p-4">
    <!-- navigation -->
    <nav class="space-y-1">
      <router-link
        v-for="item in navItems"
        :key="item.path"
        :to="item.path"
        :class="[
          'flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200',
          isActive(item.path) 
            ? 'bg-purple-500/20 text-white border-l-2 border-purple-500' 
            : 'text-gray-400 hover:text-white hover:bg-white/5'
        ]"
      >
        <span class="text-xl">{{ item.icon }}</span>
        <span class="font-medium">{{ item.label }}</span>
      </router-link>
    </nav>

    <!-- quick stats widget -->
    <div class="mt-8 p-4 glass-card rounded-xl">
      <h3 class="text-sm font-semibold text-gray-400 mb-3">Today's Progress</h3>
      <div class="space-y-3">
        <div class="flex justify-between items-center">
          <span class="text-gray-400 text-sm">Tasks Done</span>
          <span class="font-mono text-cyan-400">{{ completedToday }}</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-gray-400 text-sm">Total XP</span>
          <span class="font-mono text-green-400">{{ totalXp.toLocaleString() }}</span>
        </div>
        <div class="flex justify-between items-center">
          <span class="text-gray-400 text-sm">Level</span>
          <span class="font-mono text-purple-400">{{ level }}</span>
        </div>
        <div v-if="currentStreak > 0" class="flex justify-between items-center">
          <span class="text-gray-400 text-sm">Streak</span>
          <span class="font-mono text-orange-400">🔥 {{ currentStreak }}</span>
        </div>
      </div>
    </div>
  </aside>
</template>
