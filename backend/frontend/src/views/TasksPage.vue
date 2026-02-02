<script setup>
import { ref, computed, onMounted } from 'vue'
import { useTaskStore } from '@/stores/tasks'
import { useGamificationStore } from '@/stores/gamification'
import { useToast } from '@/composables/useToast'
import MainLayout from '@/components/layout/MainLayout.vue'
import GlassCard from '@/components/ui/GlassCard.vue'
import NeonButton from '@/components/ui/NeonButton.vue'
import Modal from '@/components/ui/Modal.vue'
import EmptyState from '@/components/ui/EmptyState.vue'

const taskStore = useTaskStore()
const gamificationStore = useGamificationStore()
const toast = useToast()

const showCreateModal = ref(false)
const filter = ref('all')
const loading = ref(false)

// new task form
const newTask = ref({
  title: '',
  description: '',
  priority: 'medium',
  difficulty: 'medium',
  dueDate: ''
})

const filteredTasks = computed(() => {
  if (filter.value === 'all') return taskStore.tasks
  return taskStore.tasks.filter(t => t.status === filter.value)
})

async function createTask() {
  if (!newTask.value.title.trim()) {
    toast.error('Task title is required')
    return
  }

  loading.value = true
  const task = await taskStore.createTask(newTask.value)
  loading.value = false

  if (task) {
    toast.success('Task created! +' + task.xpReward + ' XP potential')
    showCreateModal.value = false
    resetForm()
  }
}

async function completeTask(taskId) {
  const result = await taskStore.completeTask(taskId)
  if (result) {
    toast.success(`Task completed! +${result.xpGained} XP`)
    gamificationStore.updateXp(result.totalXp, result.level)
    gamificationStore.updateStreak(result.streak)
    
    if (result.leveledUp) {
      toast.success(`🎉 Level Up! You're now level ${result.level}!`)
    }
    
    if (result.newAchievements?.length > 0) {
      result.newAchievements.forEach(a => {
        toast.success(`🏅 Achievement: ${a.name}`)
      })
    }
  }
}

async function deleteTask(taskId) {
  if (confirm('Delete this task?')) {
    const success = await taskStore.deleteTask(taskId)
    if (success) {
      toast.info('Task deleted')
    }
  }
}

function resetForm() {
  newTask.value = {
    title: '',
    description: '',
    priority: 'medium',
    difficulty: 'medium',
    dueDate: ''
  }
}

function getPriorityColor(priority) {
  const colors = {
    low: 'bg-green-500/20 text-green-400 border-green-500/50',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
    high: 'bg-orange-500/20 text-orange-400 border-orange-500/50',
    urgent: 'bg-red-500/20 text-red-400 border-red-500/50'
  }
  return colors[priority] || colors.medium
}

function getDifficultyStars(difficulty) {
  const stars = { easy: 1, medium: 2, hard: 3, epic: 4 }
  return '⭐'.repeat(stars[difficulty] || 2)
}

onMounted(() => {
  taskStore.fetchTasks()
})
</script>

<template>
  <MainLayout>
    <div class="max-w-4xl mx-auto">
      <!-- header -->
      <div class="flex items-center justify-between mb-6">
        <div>
          <h1 class="font-heading text-3xl font-bold text-white">My Tasks</h1>
          <p class="text-gray-400">Complete tasks to earn XP and level up</p>
        </div>
        <NeonButton variant="orange" pulse @click="showCreateModal = true">
          + New Task
        </NeonButton>
      </div>

      <!-- filters -->
      <div class="flex gap-2 mb-6">
        <button
          v-for="f in ['all', 'pending', 'in_progress', 'completed']"
          :key="f"
          :class="[
            'px-4 py-2 rounded-xl text-sm font-medium transition-colors',
            filter === f 
              ? 'bg-purple-500/20 text-purple-400 border border-purple-500/50' 
              : 'bg-white/5 text-gray-400 hover:bg-white/10'
          ]"
          @click="filter = f"
        >
          {{ f === 'all' ? 'All' : f === 'in_progress' ? 'In Progress' : f.charAt(0).toUpperCase() + f.slice(1) }}
        </button>
      </div>

      <!-- task list -->
      <div v-if="taskStore.loading" class="text-center py-12">
        <div class="animate-spin w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full mx-auto"></div>
      </div>

      <EmptyState
        v-else-if="filteredTasks.length === 0"
        icon="📝"
        title="No tasks yet"
        description="Create your first task to start earning XP!"
      >
        <template #action>
          <NeonButton variant="orange" @click="showCreateModal = true">Create Task</NeonButton>
        </template>
      </EmptyState>

      <div v-else class="space-y-3">
        <GlassCard
          v-for="task in filteredTasks"
          :key="task.id"
          hover
          class="group"
        >
          <div class="flex items-start gap-4">
            <!-- checkbox -->
            <button
              v-if="task.status !== 'completed'"
              class="mt-1 w-6 h-6 rounded-full border-2 border-gray-500 hover:border-green-400 transition-colors flex items-center justify-center"
              @click="completeTask(task.id)"
            >
              <span class="opacity-0 group-hover:opacity-100 text-green-400 text-sm">✓</span>
            </button>
            <div v-else class="mt-1 w-6 h-6 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center">
              <span class="text-green-400 text-sm">✓</span>
            </div>

            <!-- content -->
            <div class="flex-1">
              <h3 :class="['font-medium', task.status === 'completed' ? 'text-gray-500 line-through' : 'text-white']">
                {{ task.title }}
              </h3>
              <p v-if="task.description" class="text-gray-400 text-sm mt-1">{{ task.description }}</p>
              
              <div class="flex items-center gap-3 mt-3">
                <span :class="['text-xs px-2 py-1 rounded-full border', getPriorityColor(task.priority)]">
                  {{ task.priority }}
                </span>
                <span class="text-xs text-gray-400">{{ getDifficultyStars(task.difficulty) }}</span>
                <span class="text-green-400 font-mono text-sm">+{{ task.xpReward }} XP</span>
              </div>
            </div>

            <!-- actions -->
            <div class="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                class="text-gray-400 hover:text-red-400 transition-colors"
                @click="deleteTask(task.id)"
              >
                🗑️
              </button>
            </div>
          </div>
        </GlassCard>
      </div>

      <!-- create task modal -->
      <Modal :show="showCreateModal" title="Create New Task" @close="showCreateModal = false">
        <form @submit.prevent="createTask" class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Title *</label>
            <input
              v-model="newTask.title"
              type="text"
              placeholder="What needs to be done?"
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Description</label>
            <textarea
              v-model="newTask.description"
              placeholder="Add more details..."
              rows="3"
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-500 resize-none"
            />
          </div>

          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Priority</label>
              <select
                v-model="newTask.priority"
                class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-300 mb-2">Difficulty</label>
              <select
                v-model="newTask.difficulty"
                class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
              >
                <option value="easy">Easy (+10 XP)</option>
                <option value="medium">Medium (+25 XP)</option>
                <option value="hard">Hard (+50 XP)</option>
                <option value="epic">Epic (+100 XP)</option>
              </select>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-300 mb-2">Due Date (optional)</label>
            <input
              v-model="newTask.dueDate"
              type="datetime-local"
              class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white"
            />
          </div>
        </form>

        <template #footer>
          <div class="flex justify-end gap-3">
            <NeonButton variant="outline" @click="showCreateModal = false">Cancel</NeonButton>
            <NeonButton variant="green" :loading="loading" @click="createTask">Create Task</NeonButton>
          </div>
        </template>
      </Modal>
    </div>
  </MainLayout>
</template>
