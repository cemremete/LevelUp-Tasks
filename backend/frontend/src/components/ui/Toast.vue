<script setup>
defineProps({
  toast: {
    type: Object,
    required: true
  }
})

defineEmits(['close'])

const typeStyles = {
  success: 'bg-green-500/20 border-green-500/50 text-green-400',
  error: 'bg-red-500/20 border-red-500/50 text-red-400',
  warning: 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400',
  info: 'bg-cyan-500/20 border-cyan-500/50 text-cyan-400'
}

const typeIcons = {
  success: '✓',
  error: '✕',
  warning: '⚠',
  info: 'ℹ'
}
</script>

<template>
  <div
    :class="[
      'flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-md',
      'animate-slide-up shadow-lg',
      typeStyles[toast.type] || typeStyles.info
    ]"
  >
    <span class="text-lg">{{ typeIcons[toast.type] || typeIcons.info }}</span>
    <p class="flex-1 text-sm font-medium">{{ toast.message }}</p>
    <button
      class="opacity-60 hover:opacity-100 transition-opacity"
      @click="$emit('close')"
    >
      ✕
    </button>
  </div>
</template>
