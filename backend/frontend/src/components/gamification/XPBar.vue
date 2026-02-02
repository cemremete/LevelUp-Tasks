<template>
  <div class="xp-bar">
    <div class="xp-info">
      <div class="level-info">
        <span class="level">Level {{ level }}</span>
        <span class="xp">{{ formatXp(currentXp) }} XP</span>
      </div>
      <div class="progress-info">
        <span class="progress-text">{{ progressPercent.toFixed(1) }}%</span>
        <span class="xp-to-next" v-if="xpToNextLevel > 0">
          {{ formatXp(xpToNextLevel) }} to Level {{ level + 1 }}
        </span>
        <span class="xp-to-next" v-else>Max Level</span>
      </div>
    </div>
    
    <div class="progress-container">
      <div 
        class="progress-bar"
        :class="progressClass"
        :style="{ width: `${progressPercent}%` }"
      ></div>
    </div>
    
    <div v-if="isLevelingUp" class="level-up-animation">
      <div class="level-up-text">LEVEL UP!</div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'XPBar',
  props: {
    currentXp: {
      type: Number,
      required: true
    },
    level: {
      type: Number,
      required: true
    },
    xpToNextLevel: {
      type: Number,
      required: true
    },
    progressPercent: {
      type: Number,
      required: true
    },
    isLevelingUp: {
      type: Boolean,
      default: false
    }
  },
  computed: {
    progressClass() {
      if (this.progressPercent < 33) return 'progress-low';
      if (this.progressPercent < 66) return 'progress-medium';
      return 'progress-high';
    }
  },
  methods: {
    formatXp(xp) {
      return xp.toLocaleString();
    }
  }
}
</script>

<style scoped>
.xp-bar {
  @apply bg-gray-800 rounded-lg p-4;
}

.xp-info {
  @apply flex justify-between items-center mb-2;
}

.level-info {
  @apply flex items-center gap-4;
}

.level {
  @apply text-white font-bold text-lg;
}

.xp {
  @apply text-green-400 font-semibold;
}

.progress-info {
  @apply flex items-center gap-4 text-sm text-gray-300;
}

.progress-text {
  @apply font-bold;
}

.progress-container {
  @apply bg-gray-700 rounded-full h-3 overflow-hidden;
}

.progress-bar {
  @apply h-full transition-all duration-300 ease-out;
}

.progress-low {
  @apply bg-red-500;
}

.progress-medium {
  @apply bg-yellow-500;
}

.progress-high {
  @apply bg-green-500;
}

.level-up-animation {
  @apply mt-2 text-center;
}

.level-up-text {
  @apply text-yellow-400 font-bold text-xl animate-pulse;
}
</style>