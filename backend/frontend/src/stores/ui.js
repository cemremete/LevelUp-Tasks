import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUIStore = defineStore('ui', () => {
  const toasts = ref([])
  const sidebarOpen = ref(true)
  const modalOpen = ref(false)
  const modalComponent = ref(null)
  const modalProps = ref({})

  let toastId = 0

  function showToast(message, type = 'info', duration = 4000) {
    const id = ++toastId
    toasts.value.push({ id, message, type })
    
    setTimeout(() => {
      removeToast(id)
    }, duration)
  }

  function removeToast(id) {
    toasts.value = toasts.value.filter(t => t.id !== id)
  }

  function toggleSidebar() {
    sidebarOpen.value = !sidebarOpen.value
  }

  function openModal(component, props = {}) {
    modalComponent.value = component
    modalProps.value = props
    modalOpen.value = true
  }

  function closeModal() {
    modalOpen.value = false
    modalComponent.value = null
    modalProps.value = {}
  }

  return {
    toasts,
    sidebarOpen,
    modalOpen,
    modalComponent,
    modalProps,
    showToast,
    removeToast,
    toggleSidebar,
    openModal,
    closeModal
  }
})
