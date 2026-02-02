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

const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref(false)

async function handleRegister() {
  if (!username.value || !email.value || !password.value) {
    toast.error('Please fill in all fields')
    return
  }

  if (password.value !== confirmPassword.value) {
    toast.error('Passwords do not match')
    return
  }

  if (password.value.length < 6) {
    toast.error('Password must be at least 6 characters')
    return
  }

  loading.value = true
  const success = await authStore.register(username.value, email.value, password.value)
  loading.value = false

  if (success) {
    toast.success('Account created! Welcome aboard!')
    router.push('/dashboard')
  } else {
    toast.error(authStore.error || 'Registration failed')
  }
}

// simple password strength indicator
function getPasswordStrength() {
  const pwd = password.value
  if (!pwd) return 0
  let strength = 0
  if (pwd.length >= 6) strength++
  if (pwd.length >= 10) strength++
  if (/[A-Z]/.test(pwd)) strength++
  if (/[0-9]/.test(pwd)) strength++
  if (/[^A-Za-z0-9]/.test(pwd)) strength++
  return Math.min(strength, 4)
}
</script>

<template>
  <div class="min-h-screen bg-cosmic-dark flex">
    <!-- left side - form -->
    <div class="w-full lg:w-1/2 flex items-center justify-center p-8">
      <GlassCard padding="lg" class="w-full max-w-md">
        <div class="text-center mb-8">
          <router-link to="/" class="inline-flex items-center gap-2 mb-6">
            <span class="text-3xl">🚀</span>
            <span class="font-heading font-bold text-2xl text-white">LevelUp</span>
          </router-link>
          <h1 class="text-2xl font-bold text-white">Create Account</h1>
          <p class="text-gray-400 mt-2">Start your productivity journey</p>
        </div>

        <form @submit.prevent="handleRegister" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Username</label>
            <input
              v-model="username"
              type="text"
              placeholder="cooluser123"
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-cyan-500 transition-colors"
            />
          </div>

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
            <!-- password strength bar -->
            <div class="flex gap-1 mt-2">
              <div 
                v-for="i in 4" 
                :key="i"
                :class="[
                  'h-1 flex-1 rounded-full transition-colors',
                  i <= getPasswordStrength() 
                    ? getPasswordStrength() <= 1 ? 'bg-red-500' 
                    : getPasswordStrength() <= 2 ? 'bg-yellow-500'
                    : getPasswordStrength() <= 3 ? 'bg-green-500'
                    : 'bg-cyan-500'
                    : 'bg-white/10'
                ]"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Confirm Password</label>
            <input
              v-model="confirmPassword"
              type="password"
              placeholder="••••••••"
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:border-purple-500 transition-colors"
            />
          </div>

          <NeonButton 
            variant="green" 
            size="lg" 
            class="w-full mt-6" 
            :loading="loading"
            @click="handleRegister"
          >
            Create Account
          </NeonButton>
        </form>

        <div class="mt-6 text-center">
          <p class="text-gray-400">
            Already have an account?
            <router-link to="/login" class="text-cyan-400 hover:text-cyan-300 font-medium">
              Sign in
            </router-link>
          </p>
        </div>
      </GlassCard>
    </div>

    <!-- right side - decorative -->
    <div class="hidden lg:flex lg:w-1/2 relative overflow-hidden">
      <div class="absolute inset-0 bg-gradient-to-bl from-cyan-900/50 to-green-900/50"></div>
      <div class="absolute top-1/3 right-1/4 w-64 h-64 bg-cyan-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div class="absolute bottom-1/3 left-1/4 w-64 h-64 bg-green-500/30 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
      
      <div class="relative z-10 flex flex-col justify-center items-center w-full p-12">
        <div class="text-6xl mb-6">🎮</div>
        <h2 class="font-heading text-4xl font-bold text-white mb-4">Join the Quest</h2>
        <p class="text-gray-300 text-center max-w-md">
          Turn your daily tasks into an adventure. Level up, earn achievements, and compete with others!
        </p>
      </div>
    </div>
  </div>
</template>
