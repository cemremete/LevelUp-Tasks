<script setup>
import Modal from './Modal.vue'
import NeonButton from './NeonButton.vue'

defineProps({
  show: Boolean,
  title: {
    type: String,
    default: 'Confirm'
  },
  message: {
    type: String,
    default: 'Are you sure?'
  },
  confirmText: {
    type: String,
    default: 'Confirm'
  },
  cancelText: {
    type: String,
    default: 'Cancel'
  },
  variant: {
    type: String,
    default: 'orange' // for the confirm button
  }
})

defineEmits(['confirm', 'cancel'])
</script>

<template>
  <Modal :show="show" :title="title" size="sm" @close="$emit('cancel')">
    <p class="text-gray-300">{{ message }}</p>
    
    <template #footer>
      <div class="flex justify-end gap-3">
        <NeonButton variant="outline" size="sm" @click="$emit('cancel')">
          {{ cancelText }}
        </NeonButton>
        <NeonButton :variant="variant" size="sm" @click="$emit('confirm')">
          {{ confirmText }}
        </NeonButton>
      </div>
    </template>
  </Modal>
</template>
