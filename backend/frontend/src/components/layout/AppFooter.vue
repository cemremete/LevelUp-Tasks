<script setup>
const currentYear = new Date().getFullYear()
</script>

<template>
  <footer class="bg-cosmic-darker border-t border-white/10 py-8">
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex flex-col md:flex-row justify-between items-center gap-4">
        <div class="flex items-center gap-2">
          <span class="text-xl">🚀</span>
          <span class="font-heading font-bold text-lg text-white">LevelUp Tasks</span>
        </div>
        
        <div class="flex items-center gap-6 text-gray-400 text-sm">
          <a href="#" class="hover:text-white transition-colors">About</a>
          <a href="#" class="hover:text-white transition-colors">Privacy</a>
          <a href="#" class="hover:text-white transition-colors">Terms</a>
        </div>
        
        <p class="text-gray-500 text-sm">
          © {{ currentYear }} LevelUp Tasks
        </p>
      </div>
    </div>
  </footer>
</template>
