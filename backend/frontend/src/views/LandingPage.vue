<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import NeonButton from '@/components/ui/NeonButton.vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'

const router = useRouter()
const authStore = useAuthStore()

const features = [
  { icon: '🎮', title: 'Gamification', desc: 'Earn XP, level up, unlock achievements', color: 'purple' },
  { icon: '🏆', title: 'Leaderboards', desc: 'Compete with friends, climb the ranks', color: 'orange' },
  { icon: '🔥', title: 'Streak Tracking', desc: 'Build daily habits, maintain your streak', color: 'orange' },
  { icon: '🎯', title: 'Smart Tasks', desc: 'Priority-based XP rewards', color: 'pink' },
  { icon: '🏅', title: 'Achievements', desc: 'Unlock rare and legendary badges', color: 'cyan' },
  { icon: '📊', title: 'Analytics', desc: 'Track your productivity over time', color: 'green' },
]

function getStarted() {
  if (authStore.isAuthenticated) {
    router.push('/dashboard')
  } else {
    router.push('/register')
  }
}
</script>

<template>
  <div class="min-h-screen bg-cosmic-dark">
    <AppHeader />
    
    <!-- hero section -->
    <section class="relative overflow-hidden py-20 lg:py-32">
      <!-- background effects -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div class="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl animate-pulse" style="animation-delay: 1s"></div>
      </div>
      
      <div class="relative max-w-6xl mx-auto px-4 text-center">
        <h1 class="font-heading text-5xl lg:text-7xl font-bold text-white mb-6">
          Level Up Your
          <span class="bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
            Productivity
          </span>
        </h1>
        
        <p class="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Turn your tasks into quests. Earn XP, unlock achievements, compete on leaderboards, 
          and watch your productivity soar.
        </p>
        
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NeonButton variant="orange" size="lg" pulse @click="getStarted">
            Start Your Quest 🚀
          </NeonButton>
          <NeonButton variant="outline" size="lg" @click="router.push('/leaderboard')">
            View Leaderboard
          </NeonButton>
        </div>
        
        <!-- floating task cards preview -->
        <div class="mt-16 flex justify-center gap-4 flex-wrap">
          <GlassCard class="animate-float" style="animation-delay: 0s">
            <div class="flex items-center gap-3">
              <span class="text-2xl">✅</span>
              <div class="text-left">
                <div class="text-white font-medium">Complete project</div>
                <div class="text-green-400 text-sm font-mono">+50 XP</div>
              </div>
            </div>
          </GlassCard>
          <GlassCard class="animate-float" style="animation-delay: 0.5s">
            <div class="flex items-center gap-3">
              <span class="text-2xl">🔥</span>
              <div class="text-left">
                <div class="text-white font-medium">7 Day Streak!</div>
                <div class="text-orange-400 text-sm font-mono">+200 XP Bonus</div>
              </div>
            </div>
          </GlassCard>
          <GlassCard class="animate-float" style="animation-delay: 1s">
            <div class="flex items-center gap-3">
              <span class="text-2xl">🏆</span>
              <div class="text-left">
                <div class="text-white font-medium">Rank #42</div>
                <div class="text-cyan-400 text-sm font-mono">Top 5%</div>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
    
    <!-- features section -->
    <section class="py-20 bg-cosmic-darker/50">
      <div class="max-w-6xl mx-auto px-4">
        <h2 class="font-heading text-3xl lg:text-4xl font-bold text-white text-center mb-4">
          Why You'll Love It
        </h2>
        <p class="text-gray-400 text-center mb-12 max-w-xl mx-auto">
          Everything you need to stay motivated and crush your goals
        </p>
        
        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <GlassCard 
            v-for="feature in features" 
            :key="feature.title"
            hover
            :glow="feature.color"
            class="text-center"
          >
            <div class="text-5xl mb-4">{{ feature.icon }}</div>
            <h3 class="text-xl font-bold text-white mb-2">{{ feature.title }}</h3>
            <p class="text-gray-400">{{ feature.desc }}</p>
          </GlassCard>
        </div>
      </div>
    </section>
    
    <!-- how it works -->
    <section class="py-20">
      <div class="max-w-6xl mx-auto px-4">
        <h2 class="font-heading text-3xl lg:text-4xl font-bold text-white text-center mb-12">
          How It Works
        </h2>
        
        <div class="grid md:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="w-16 h-16 rounded-full gradient-orange glow-orange flex items-center justify-center text-2xl font-bold text-gray-900 mx-auto mb-4">1</div>
            <h3 class="text-lg font-bold text-white mb-2">Create Tasks</h3>
            <p class="text-gray-400 text-sm">Add your daily tasks with priority and difficulty</p>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 rounded-full gradient-green glow-green flex items-center justify-center text-2xl font-bold text-gray-900 mx-auto mb-4">2</div>
            <h3 class="text-lg font-bold text-white mb-2">Complete & Earn</h3>
            <p class="text-gray-400 text-sm">Finish tasks to earn XP based on difficulty</p>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 rounded-full gradient-purple glow-purple flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">3</div>
            <h3 class="text-lg font-bold text-white mb-2">Level Up</h3>
            <p class="text-gray-400 text-sm">Watch your level grow and unlock achievements</p>
          </div>
          <div class="text-center">
            <div class="w-16 h-16 rounded-full gradient-cyan glow-cyan flex items-center justify-center text-2xl font-bold text-gray-900 mx-auto mb-4">4</div>
            <h3 class="text-lg font-bold text-white mb-2">Compete</h3>
            <p class="text-gray-400 text-sm">Climb the leaderboard and beat your friends</p>
          </div>
        </div>
      </div>
    </section>
    
    <!-- cta section -->
    <section class="py-20 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="font-heading text-3xl lg:text-4xl font-bold text-white mb-6">
          Ready to Level Up?
        </h2>
        <p class="text-gray-400 mb-8">
          Join thousands of productive gamers and start your journey today.
        </p>
        <NeonButton variant="orange" size="lg" pulse @click="getStarted">
          Get Started Free
        </NeonButton>
      </div>
    </section>
    
    <AppFooter />
  </div>
</template>
