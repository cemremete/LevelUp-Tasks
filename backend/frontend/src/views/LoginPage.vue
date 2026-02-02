<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import NeonButton from '@/components/ui/NeonButton.vue'
import GlassCard from '@/components/ui/GlassCard.vue'

const router = useRouter()
const authStore = useAuthStore()
const toast = useToast()

const email = ref('')
const password = ref('')
const loading = ref(false)

async function handleLogin() {
  if (!email.value || !password.value) {
    toast.error('Please fill in all fields')
    return
  }

  loading.value = true
  const success = await authStore.login(email.value, password.value)
  loading.value = false

  if (success) {
    toast.success('Welcome back!')
    const redirect = router.currentRoute.value.query.redirect || '/dashboard'
    router.push(redirect)
  } else {
    toast.error(authStore.error || 'Login failed')
  }
}
</script>

<template>
  <div class="min-h-screen bg-cosmic-dark flex">
    <!-- left side - decorative -->
    <div class="hidden lg:flex lg:w-1/2 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-br from-purple-900/50 to-pink-900/50"></div>
      <div class="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-1/4 right-1/4 w-64 h-64 bg-pink-500/30 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
      
      <div class="relative z-10 flex flex-col justify-center items-center w-full p-12">
        <div class="text-6xl mb-6">🚀</div>
        <h2 class="font-heading text-4xl font-bold text-white mb-4">Welcome Back</h2>
        <p class="text-gray-300 text-center max-w-md">
          Continue your productivity journey. Your quests await!
        </p>
      </div>
    </div>

    <!-- right side - form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-8">
      <GlassCard padding="lg" class="w-full max-w-md">
        <div class="text-center mb-8">
          <router-link to="/" class="inline-flex items-center gap-2 mb-6">
            <span class="text-3xl">🚀</span>
            <span class="font-heading font-bold text-2xl text-white">LevelUp</span>
          </router-link>
          <h1 class="text-2xl font-bold text-white">Sign In</h1>
          <p class="text-gray-400 mt-2">Enter your credentials to continue</p>
        </div>

        <form @submit.prevent="handleLogin" class="space-y-5">
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <input
              v-model="email"
              type="email"
              placeholder="you@example.com"
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-cyan-500 transition-colors"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Password</label>
            <input
              v-model="password"
              type="password"
              placeholder="••••••••"
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-500 transition-colors"
            />
          </div>

          <NeonButton 
            variant="orange" 
            size="lg" 
            class="w-full" 
            :loading="loading"
            @click="handleLogin"
          >
            Sign In
          </NeonButton>
        </form>

        <div class="mt-6 text-center">
          <p class="text-gray-400">
            Don't have an account?
            <router-link to="/register" class="text-pink-400 hover:text-pink-300 font-medium">
              Sign up
            </router-link>
          </p>
        </div>
      </GlassCard>
    </div>
  </div>
</template>
