<script setup>
import { ref, computed } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { useToast } from '@/composables/useToast'
import MainLayout from '@/components/layout/MainLayout.vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import NeonButton from '@/components/ui/NeonButton.vue'

const authStore = useAuthStore()
const toast = useToast()

const user = computed(() => authStore.user)
const activeTab = ref('profile')

// profile form
const username = ref(user.value?.username || '')
const avatarUrl = ref(user.value?.avatarUrl || '')
const saving = ref(false)

async function saveProfile() {
  saving.value = true
  // TODO: implement profile update API call
  setTimeout(() => {
    saving.value = false
    toast.success('Profile updated!')
  }, 1000)
}

function handleLogout() {
  authStore.logout()
  toast.info('Logged out successfully')
}
</script>

<template>
  <MainLayout>
    <div class="max-w-3xl mx-auto">
      <!-- header -->
      <div class="mb-8">
        <h1 class="font-heading text-3xl font-bold text-white">⚙️ Settings</h1>
        <p class="text-gray-400">Manage your account and preferences</p>
      </div>

      <!-- tabs -->
      <div class="flex gap-2 mb-6">
        <button
          v-for="tab in ['profile', 'preferences', 'account']"
          :key="tab"
          :class="[
            'px-4 py-2 rounded-xl text-sm font-medium transition-colors capitalize',
            activeTab === tab 
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50' 
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          ]"
          @click="activeTab = tab"
        >
          {{ tab }}
        </button>
      </div>

      <!-- profile tab -->
      <GlassCard v-if="activeTab === 'profile'">
        <h2 class="font-heading text-lg font-bold text-white mb-6">Profile Settings</h2>
        
        <div class="flex items-center gap-6 mb-6">
          <div class="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-2xl">
            {{ user?.username?.charAt(0).toUpperCase() || '?' }}
          </div>
          <div>
            <div class="text-white font-medium">{{ user?.username }}</div>
            <div class="text-gray-400 text-sm">{{ user?.email }}</div>
            <div class="text-purple-400 text-sm mt-1">Level {{ user?.level || 1 }}</div>
          </div>
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Username</label>
            <input
              v-model="username"
              type="text"
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Avatar URL</label>
            <input
              v-model="avatarUrl"
              type="url"
              placeholder="https://..."
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500"
            />
          </div>

          <NeonButton variant="green" :loading="saving" @click="saveProfile">
            Save Changes
          </NeonButton>
        </div>
      </GlassCard>

      <!-- preferences tab -->
      <GlassCard v-if="activeTab === 'preferences'">
        <h2 class="font-heading text-lg font-bold text-white mb-6">Preferences</h2>
        
        <div class="space-y-6">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-white font-medium">Sound Effects</div>
              <div class="text-gray-400 text-sm">Play sounds on XP gain and level up</div>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" class="sr-only peer" checked>
              <div class="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
            </label>
          </div>

          <div class="flex items-center justify-between">
            <div>
              <div class="text-white font-medium">Notifications</div>
              <div class="text-gray-400 text-sm">Get notified about achievements and streaks</div>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" class="sr-only peer" checked>
              <div class="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
            </label>
          </div>

          <div class="flex items-center justify-between">
            <div>
              <div class="text-white font-medium">Show on Leaderboard</div>
              <div class="text-gray-400 text-sm">Allow others to see your rank</div>
            </div>
            <label class="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" class="sr-only peer" checked>
              <div class="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
            </label>
          </div>
        </div>
      </GlassCard>

      <!-- account tab -->
      <GlassCard v-if="activeTab === 'account'">
        <h2 class="font-heading text-lg font-bold text-white mb-6">Account</h2>
        
        <div class="space-y-6">
          <div class="p-4 bg-white/5 rounded-xl">
            <div class="text-white font-medium mb-1">Email</div>
            <div class="text-gray-400">{{ user?.email }}</div>
          </div>

          <div class="p-4 bg-white/5 rounded-xl">
            <div class="text-white font-medium mb-1">Member Since</div>
            <div class="text-gray-400">{{ new Date(user?.createdAt).toLocaleDateString() }}</div>
          </div>

          <div class="pt-6 border-t border-white/10">
            <NeonButton variant="outline" @click="handleLogout">
              Logout
            </NeonButton>
          </div>

          <div class="pt-6 border-t border-white/10">
            <h3 class="text-red-400 font-medium mb-2">Danger Zone</h3>
            <p class="text-gray-400 text-sm mb-4">
              Once you delete your account, there is no going back. Please be certain.
            </p>
            <button class="px-4 py-2 bg-red-500/20 text-red-400 border border-red-500/50 rounded-xl text-sm hover:bg-red-500/30 transition-colors">
              Delete Account
            </button>
          </div>
        </div>
      </GlassCard>
    </div>
  </MainLayout>
</template>
