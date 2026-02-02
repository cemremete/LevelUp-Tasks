import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useToast } from './useToast'

export function useAuth() {
  const authStore = useAuthStore()
  const router = useRouter()
  const toast = useToast()

  const isAuthenticated = computed(() => authStore.isAuthenticated)
  const user = computed(() => authStore.user)
  const loading = computed(() => authStore.loading)

  async function login(email, password) {
    const success = await authStore.login(email, password)
    if (success) {
      toast.success('Welcome back!')
      router.push('/dashboard')
    } else {
      toast.error(authStore.error || 'Login failed')
    }
    return success
  }

  async function register(username, email, password) {
    const success = await authStore.register(username, email, password)
    if (success) {
      toast.success('Account created! Welcome aboard!')
      router.push('/dashboard')
    } else {
      toast.error(authStore.error || 'Registration failed')
    }
    return success
  }

  function logout() {
    authStore.logout()
    toast.info('Logged out')
    router.push('/')
  }

  return {
    isAuthenticated,
    user,
    loading,
    login,
    register,
    logout
  }
}
