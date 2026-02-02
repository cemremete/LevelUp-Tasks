<script setup>
import { onMounted, onUnmounted } from 'vue'

const props = defineProps({
  show: Boolean,
  title: String,
  size: {
    type: String,
    default: 'md'
  }
})

const emit = defineEmits(['close'])

function handleEscape(e) {
  if (e.key === 'Escape' && props.show) {
    emit('close')
  }
}

onMounted(() => {
  document.addEventListener('keydown', handleEscape)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleEscape)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="show"
        class="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        <!-- backdrop -->
        <div
          class="absolute inset-0 bg-black/70 backdrop-blur-sm"
          @click="$emit('close')"
        />
        
        <!-- modal content -->
        <div
          :class="[
            'relative glass-card bg-cosmic-dark/95 border border-white/20 rounded-2xl',
            'max-h-[90vh] overflow-y-auto animate-slide-up',
            {
              'w-full max-w-sm': size === 'sm',
              'w-full max-w-lg': size === 'md',
              'w-full max-w-2xl': size === 'lg',
              'w-full max-w-4xl': size === 'xl',
            }
          ]"
        >
          <!-- header -->
          <div v-if="title" class="flex items-center justify-between p-5 border-b border-white/10">
            <h2 class="text-xl font-bold font-heading text-white">{{ title }}</h2>
            <button
              class="text-gray-400 hover:text-white transition-colors"
              @click="$emit('close')"
            >
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
          </div>
          
          <!-- body -->
          <div class="p-5">
            <slot />
          </div>
          
          <!-- footer -->
          <div v-if="$slots.footer" class="p-5 border-t border-white/10">
            <slot name="footer" />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}
</style>
