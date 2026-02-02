import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/services/api'

export const useTaskStore = defineStore('tasks', () => {
  const tasks = ref([])
  const loading = ref(false)
  const error = ref(null)
  const stats = ref(null)

  const pendingTasks = computed(() => 
    tasks.value.filter(t => t.status === 'pending')
  )
  
  const inProgressTasks = computed(() => 
    tasks.value.filter(t => t.status === 'in_progress')
  )
  
  const completedTasks = computed(() => 
    tasks.value.filter(t => t.status === 'completed')
  )

  async function fetchTasks(filters = {}) {
    loading.value = true
    error.value = null
    
    try {
      const queryParams = new URLSearchParams()
      if (filters.status) queryParams.append('status', filters.status)
      if (filters.priority) queryParams.append('priority', filters.priority)
      if (filters.sortBy) queryParams.append('sortBy', filters.sortBy)
      
      const response = await api.get(`/tasks?${queryParams.toString()}`)
      tasks.value = response.data
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to fetch tasks'
      console.error('Task fetch error:', err)
    } finally {
      loading.value = false
    }
  }

  async function createTask(taskData) {
    // TODO: add optimistic updates here
    loading.value = true
    error.value = null
    
    try {
      const response = await api.post('/tasks', taskData)
      const newTask = response.data
      tasks.value.unshift(newTask)
      return newTask
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to create task'
      return null
    } finally {
      loading.value = false
    }
  }

  async function updateTask(taskId, updates) {
    try {
      const res = await api.put(`/tasks/${taskId}`, updates)
      const idx = tasks.value.findIndex(t => t.id === taskId)
      if (idx !== -1) {
        tasks.value[idx] = res.data
      }
      return res.data
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to update task'
      return null
    }
  }

  async function deleteTask(taskId) {
    try {
      await api.delete(`/tasks/${taskId}`)
      tasks.value = tasks.value.filter(t => t.id !== taskId)
      return true
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to delete task'
      return false
    }
  }

  async function completeTask(taskId) {
    try {
      const res = await api.patch(`/tasks/${taskId}/complete`)
      const idx = tasks.value.findIndex(t => t.id === taskId)
      if (idx !== -1) {
        tasks.value[idx] = res.data.task
      }
      return res.data // includes xpGained, leveledUp, etc
    } catch (err) {
      error.value = err.response?.data?.error || 'Failed to complete task'
      return null
    }
  }

  async function fetchStats() {
    try {
      const res = await api.get('/tasks/stats')
      stats.value = res.data
    } catch (err) {
      // console.log('Failed to fetch stats:', err)
    }
  }

  return {
    tasks,
    loading,
    error,
    stats,
    pendingTasks,
    inProgressTasks,
    completedTasks,
    fetchTasks,
    createTask,
    updateTask,
    deleteTask,
    completeTask,
    fetchStats
  }
})
