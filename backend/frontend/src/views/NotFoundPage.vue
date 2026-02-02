<script setup>
import { useRouter } from 'vue-router'
import NeonButton from '@/components/ui/NeonButton.vue'

const router = useRouter()
</script>

<template>
  <div class="min-h-screen bg-cosmic-dark flex items-center justify-center p-4">
    <div class="text-center">
      <div class="text-8xl mb-6 animate-float">🚀</div>
      <h1 class="font-heading text-6xl font-bold text-white mb-4">404</h1>
      <p class="text-xl text-gray-400 mb-8">Oops! This page got lost in space.</p>
      <NeonButton variant="orange" size="lg" @click="router.push('/')">
        Back to Home
      </NeonButton>
    </div>
  </div>
</template>
