<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAchievementStore } from '@/stores/achievements'
import MainLayout from '@/components/layout/MainLayout.vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue'

const achievementStore = useAchievementStore()

const filter = ref('all')

const filteredAchievements = computed(() => {
  const achievements = achievementStore.achievementProgress
  if (filter.value === 'all') return achievements
  if (filter.value === 'unlocked') return achievements.filter(a => a.unlocked)
  if (filter.value === 'locked') return achievements.filter(a => !a.unlocked)
  return achievements.filter(a => a.rarity === filter.value)
})

function getRarityColor(rarity) {
  const colors = {
    common: 'text-green-400 border-green-400/50 bg-green-500/10',
    rare: 'text-blue-400 border-blue-400/50 bg-blue-500/10',
    epic: 'text-purple-400 border-purple-400/50 bg-purple-500/10',
    legendary: 'text-yellow-400 border-yellow-400/50 bg-yellow-500/10'
  }
  return colors[rarity] || colors.common
}

function getRarityGlow(rarity) {
  const glows = {
    common: '',
    rare: 'shadow-[0_0_15px_rgba(96,165,250,0.3)]',
    epic: 'shadow-[0_0_20px_rgba(168,85,247,0.4)]',
    legendary: 'shadow-[0_0_25px_rgba(250,204,21,0.5)] animate-pulse-glow'
  }
  return glows[rarity] || ''
}

onMounted(() => {
  achievementStore.fetchProgress()
})
</script>

<template>
  <MainLayout>
    <div class="max-w-5xl mx-auto">
      <!-- header -->
      <div class="text-center mb-8">
        <h1 class="font-heading text-4xl font-bold text-white mb-2">🏅 Achievements</h1>
        <p class="text-gray-400">
          Unlocked {{ achievementStore.unlockedCount }} of {{ achievementStore.totalCount }} achievements
        </p>
      </div>

      <!-- stats bar -->
      <GlassCard class="mb-6">
        <div class="flex items-center justify-between">
          <div class="flex items-center gap-8">
            <div>
              <div class="text-2xl font-bold text-white">{{ achievementStore.unlockedCount }}</div>
              <div class="text-gray-400 text-sm">Unlocked</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-gray-500">{{ achievementStore.totalCount - achievementStore.unlockedCount }}</div>
              <div class="text-gray-400 text-sm">Remaining</div>
            </div>
          </div>
          <div class="w-48">
            <div class="h-3 bg-white/10 rounded-full overflow-hidden">
              <div 
                class="h-full gradient-purple transition-all duration-500"
                :style="{ width: `${(achievementStore.unlockedCount / achievementStore.totalCount) * 100}%` }"
              />
            </div>
            <div class="text-right text-sm text-gray-400 mt-1">
              {{ Math.round((achievementStore.unlockedCount / achievementStore.totalCount) * 100) }}%
            </div>
          </div>
        </div>
      </GlassCard>

      <!-- filters -->
      <div class="flex flex-wrap gap-2 mb-6">
        <button
          v-for="f in ['all', 'unlocked', 'locked', 'common', 'rare', 'epic', 'legendary']"
          :key="f"
          :class="[
            'px-4 py-2 rounded-xl text-sm font-medium transition-colors capitalize',
            filter === f 
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50' 
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          ]"
          @click="filter = f"
        >
          {{ f }}
        </button>
      </div>

      <!-- achievements grid -->
      <div v-if="achievementStore.loading" class="flex justify-center py-12">
        <LoadingSpinner size="lg" />
      </div>

      <div v-else class="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        <GlassCard
          v-for="achievement in filteredAchievements"
          :key="achievement.id"
          :class="[
            'relative transition-all duration-300',
            achievement.unlocked ? getRarityGlow(achievement.rarity) : 'opacity-60 grayscale'
          ]"
        >
          <!-- icon -->
          <div class="text-5xl mb-3 text-center">
            {{ achievement.icon || '🏅' }}
          </div>

          <!-- name -->
          <h3 class="text-lg font-bold text-white text-center mb-1">
            {{ achievement.name }}
          </h3>

          <!-- description -->
          <p class="text-gray-400 text-sm text-center mb-3">
            {{ achievement.description }}
          </p>

          <!-- rarity badge -->
          <div class="flex justify-center mb-3">
            <span :class="['text-xs px-3 py-1 rounded-full border capitalize', getRarityColor(achievement.rarity)]">
              {{ achievement.rarity }}
            </span>
          </div>

          <!-- progress or unlock status -->
          <div v-if="achievement.unlocked" class="text-center">
            <span class="text-green-400 text-sm">✓ Unlocked</span>
          </div>
          <div v-else class="space-y-2">
            <div class="flex justify-between text-sm">
              <span class="text-gray-400">Progress</span>
              <span class="text-cyan-400 font-mono">{{ achievement.progress }}/{{ achievement.target }}</span>
            </div>
            <div class="h-2 bg-white/10 rounded-full overflow-hidden">
              <div 
                class="h-full gradient-cyan transition-all duration-500"
                :style="{ width: `${(achievement.progress / achievement.target) * 100}%` }"
              />
            </div>
          </div>

          <!-- xp reward -->
          <div class="text-center mt-3">
            <span class="text-green-400 font-mono text-sm">+{{ achievement.xpReward }} XP</span>
          </div>

          <!-- locked overlay -->
          <div v-if="!achievement.unlocked" class="absolute top-2 right-2">
            <span class="text-xl">🔒</span>
          </div>
        </GlassCard>
      </div>
    </div>
  </MainLayout>
</template>
