<script setup>
import { useUIStore } from '@/stores/ui'
import Toast from './Toast.vue'

const uiStore = useUIStore()
</script>

<template>
  <div class="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-sm">
    <TransitionGroup name="toast">
      <Toast
        v-for="toast in uiStore.toasts"
        :key="toast.id"
        :toast="toast"
        @close="uiStore.removeToast(toast.id)"
      />
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}

.toast-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.toast-leave-to {
  opacity: 0;
  transform: translateX(100%);
}
</style>
