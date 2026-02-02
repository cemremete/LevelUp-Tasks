<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useXP } from '@/composables/useXP'
import NeonButton from '@/components/ui/NeonButton.vue'

const router = useRouter()
const authStore = useAuthStore()
const { totalXp, level, progressPercent, currentStreak } = useXP()

const user = computed(() => authStore.user)

function logout() {
  authStore.logout()
  router.push('/')
}
</script>

<template>
  <header class="sticky top-0 z-40 bg-cosmic-dark/80 backdrop-blur-md border-b border-white/10">
    <div class="flex items-center justify-between h-16 px-4 lg:px-6">
      <!-- logo -->
      <router-link to="/" class="flex items-center gap-2">
        <span class="text-2xl">🚀</span>
        <span class="font-heading font-bold text-xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          LevelUp
        </span>
      </router-link>

      <!-- center: user stats (only when logged in) -->
      <div v-if="authStore.isAuthenticated" class="hidden md:flex items-center gap-6">
        <!-- level badge -->
        <div class="flex items-center gap-2">
          <div class="w-10 h-10 rounded-full gradient-purple glow-purple flex items-center justify-center font-bold text-white">
            {{ level }}
          </div>
          <div class="text-sm">
            <div class="text-gray-400">Level</div>
            <div class="font-mono text-white">{{ totalXp.toLocaleString() }} XP</div>
          </div>
        </div>

        <!-- xp progress bar -->
        <div class="w-32">
          <div class="text-xs text-gray-400 mb-1">Next Level</div>
          <div class="h-2 bg-white/10 rounded-full overflow-hidden">
            <div 
              class="h-full gradient-cyan transition-all duration-500"
              :style="{ width: `${progressPercent}%` }"
            />
          </div>
        </div>

        <!-- streak -->
        <div v-if="currentStreak > 0" class="flex items-center gap-1 text-orange-400">
          <span class="text-xl">🔥</span>
          <span class="font-bold">{{ currentStreak }}</span>
          <span class="text-sm text-gray-400">day streak</span>
        </div>
      </div>

      <!-- right side -->
      <div class="flex items-center gap-4">
        <template v-if="authStore.isAuthenticated">
          <!-- user menu -->
          <div class="flex items-center gap-3">
            <router-link to="/dashboard" class="text-gray-400 hover:text-white transition-colors">
              Dashboard
            </router-link>
            <div class="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-sm">
              {{ user?.username?.charAt(0).toUpperCase() || '?' }}
            </div>
            <button 
              @click="logout"
              class="text-gray-400 hover:text-white transition-colors text-sm"
            >
              Logout
            </button>
          </div>
        </template>
        <template v-else>
          <router-link to="/login">
            <NeonButton variant="outline" size="sm">Login</NeonButton>
          </router-link>
          <router-link to="/register">
            <NeonButton variant="orange" size="sm">Sign Up</NeonButton>
          </router-link>
        </template>
      </div>
    </div>
  </header>
</template>
