<script setup>
import { onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import ToastContainer from '@/components/ui/ToastContainer.vue'

const authStore = useAuthStore()

onMounted(() => {
  // try to restore session from localStorage
  authStore.initAuth()
})
</script>

<template>
  <div class="min-h-screen bg-cosmic-dark">
    <router-view />
    <ToastContainer />
  </div>
</template>

<style>
/* cosmic background with gradient overlay */
.bg-cosmic-dark {
  background-color: #0F0F23;
  background-image: 
    radial-gradient(ellipse at top left, rgba(157, 127, 245, 0.15) 0%, transparent 50%),
    radial-gradient(ellipse at bottom right, rgba(255, 110, 199, 0.15) 0%, transparent 50%);
}
</style>
