<script setup>
import { onMounted } from 'vue'
import { useTaskStore } from '@/stores/tasks'
import { useGamificationStore } from '@/stores/gamification'
import { useWebSocket } from '@/composables/useWebSocket'
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'

const taskStore = useTaskStore()
const gamificationStore = useGamificationStore()

// init websocket connection
useWebSocket()

onMounted(async () => {
  // fetch initial data
  await Promise.all([
    taskStore.fetchTasks(),
    taskStore.fetchStats(),
    gamificationStore.fetchAll()
  ])
})
</script>

<template>
  <div class="min-h-screen bg-cosmic-dark">
    <AppHeader />
    <div class="flex">
      <AppSidebar />
      <main class="flex-1 p-6 overflow-auto">
        <slot />
      </main>
    </div>
  </div>
</template>
