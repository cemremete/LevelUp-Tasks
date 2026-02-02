import { useUIStore } from '@/stores/ui'

export function useToast() {
  const uiStore = useUIStore()

  function showToast(message, type = 'info', duration = 4000) {
    uiStore.showToast(message, type, duration)
  }

  function success(message) {
    showToast(message, 'success')
  }

  function error(message) {
    showToast(message, 'error')
  }

  function info(message) {
    showToast(message, 'info')
  }

  function warning(message) {
    showToast(message, 'warning')
  }

  return {
    showToast,
    success,
    error,
    info,
    warning
  }
}
