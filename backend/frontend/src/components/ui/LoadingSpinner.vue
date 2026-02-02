<script setup>
defineProps({
  size: {
    type: String,
    default: 'md'
  },
  color: {
    type: String,
    default: 'purple'
  }
})
</script>

<template>
  <div
    :class="[
      'animate-spin rounded-full border-2 border-t-transparent',
      {
        'w-4 h-4': size === 'sm',
        'w-8 h-8': size === 'md',
        'w-12 h-12': size === 'lg',
        'border-purple-500': color === 'purple',
        'border-cyan-500': color === 'cyan',
        'border-orange-500': color === 'orange',
        'border-white': color === 'white',
      }
    ]"
  />
</template>
