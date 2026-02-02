<template>
  <div class="task-card" :class="`task-${task.status}`">
    <div class="task-header">
      <h3 class="task-title">{{ task.title }}</h3>
      <div class="task-xp">{{ task.xpReward }} XP</div>
    </div>
    
    <p class="task-description" v-if="task.description">
      {{ task.description }}
    </p>
    
    <!-- TODO: Add due date display -->
    <div class="task-meta">
      <span class="priority-badge" :class="`priority-${task.priority}`">
        {{ task.priority }}
      </span>
      <span class="difficulty-badge" :class="`difficulty-${task.difficulty}`">
        {{ task.difficulty }}
      </span>
    </div>
    
    <button 
      v-if="task.status !== 'completed'"
      class="complete-btn"
      @click="$emit('complete', task.id)"
    >
      Complete
    </button>
    
    <div v-else class="completed-badge">
      ✓ Completed
    </div>
  </div>
</template>

<script>
export default {
  name: 'TaskCard',
  props: {
    task: {
      type: Object,
      required: true
    }
  },
  emits: ['complete'],
  // TODO: Add task editing functionality
  // FIXME: Consider adding task deletion confirmation
}
</script>

<style scoped>
.task-card {
  @apply bg-white rounded-lg shadow-md p-4 border border-gray-200;
}

.task-header {
  @apply flex justify-between items-center mb-2;
}

.task-title {
  @apply text-lg font-semibold text-gray-800;
}

.task-xp {
  @apply text-sm font-bold text-green-600;
}

.task-description {
  @apply text-gray-600 mb-3;
}

.task-meta {
  @apply flex gap-2 mb-3;
}

.priority-badge,
.difficulty-badge {
  @apply px-2 py-1 rounded text-xs font-medium;
}

.priority-high {
  @apply bg-red-100 text-red-800;
}

.priority-medium {
  @apply bg-yellow-100 text-yellow-800;
}

.priority-low {
  @apply bg-green-100 text-green-800;
}

.difficulty-hard {
  @apply bg-purple-100 text-purple-800;
}

.difficulty-medium {
  @apply bg-blue-100 text-blue-800;
}

.difficulty-easy {
  @apply bg-gray-100 text-gray-800;
}

.complete-btn {
  @apply bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600;
}

.completed-badge {
  @apply bg-green-500 text-white px-4 py-2 rounded text-center;
}

.task-completed {
  @apply opacity-75;
}
</style>