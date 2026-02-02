<script setup>
defineProps({
  padding: {
    type: String,
    default: 'md'
  },
  hover: Boolean,
  glow: String // optional glow color: orange, green, pink, purple, cyan
})
</script>

<template>
  <div
    :class="[
      'glass-card',
      'bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl',
      'transition-all duration-300',
      {
        'p-3': padding === 'sm',
        'p-5': padding === 'md',
        'p-8': padding === 'lg',
        'hover:bg-white/10 hover:border-white/20 hover:-translate-y-1': hover,
        'glow-orange': glow === 'orange',
        'glow-green': glow === 'green',
        'glow-pink': glow === 'pink',
        'glow-purple': glow === 'purple',
        'glow-cyan': glow === 'cyan',
      }
    ]"
  >
    <slot />
  </div>
</template>
