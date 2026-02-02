<script setup>
defineProps({
  variant: {
    type: String,
    default: 'orange', // orange, green, pink, purple, cyan, lime
    validator: (v) => ['orange', 'green', 'pink', 'purple', 'cyan', 'lime', 'outline'].includes(v)
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  },
  disabled: Boolean,
  loading: Boolean,
  pulse: Boolean
})

defineEmits(['click'])
</script>

<template>
  <button
    :disabled="disabled || loading"
    :class="[
      'btn-neon font-semibold rounded-xl transition-all duration-300 relative overflow-hidden',
      'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-cosmic-dark',
      {
        // sizes
        'px-3 py-1.5 text-sm': size === 'sm',
        'px-5 py-2.5 text-base': size === 'md',
        'px-8 py-4 text-lg': size === 'lg',
        
        // variants
        'gradient-orange glow-orange text-gray-900': variant === 'orange',
        'gradient-green glow-green text-gray-900': variant === 'green',
        'gradient-pink glow-pink text-white': variant === 'pink',
        'gradient-purple glow-purple text-white': variant === 'purple',
        'gradient-cyan glow-cyan text-gray-900': variant === 'cyan',
        'gradient-lime text-gray-900': variant === 'lime',
        'bg-transparent border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400/10': variant === 'outline',
        
        // states
        'opacity-50 cursor-not-allowed': disabled,
        'animate-pulse-glow': pulse && !disabled,
      }
    ]"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="flex items-center justify-center gap-2">
      <svg class="animate-spin h-4 w-4" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none"/>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
      </svg>
      Loading...
    </span>
    <slot v-else />
  </button>
</template>
