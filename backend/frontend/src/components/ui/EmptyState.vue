<script setup>
defineProps({
  icon: {
    type: String,
    default: '📭'
  },
  title: {
    type: String,
    default: 'Nothing here yet'
  },
  description: String
})
</script>

<template>
  <div class="flex flex-col items-center justify-center py-12 text-center">
    <div class="text-6xl mb-4 animate-float">{{ icon }}</div>
    <h3 class="text-xl font-semibold text-white mb-2">{{ title }}</h3>
    <p v-if="description" class="text-gray-400 max-w-sm">{{ description }}</p>
    <div v-if="$slots.action" class="mt-6">
      <slot name="action" />
    </div>
  </div>
</template>
