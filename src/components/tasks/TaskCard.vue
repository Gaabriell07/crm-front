<!-- crm-frontend/src/components/tasks/TaskCard.vue -->
<template>
  <div
    class="card hover:shadow-md transition-shadow cursor-pointer"
    :class="{ 'opacity-60': task.status === 'completed' }"
    @click="$emit('view', task)"
  >
    <!-- Header -->
    <div class="flex items-start justify-between mb-3">
      <div class="flex items-start space-x-3 flex-1">
        <!-- Checkbox -->
        <button
          @click.stop="toggleComplete"
          class="mt-1 flex-shrink-0"
        >
          <svg
            v-if="task.status === 'completed'"
            class="w-5 h-5 text-green-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
          </svg>
          <svg
            v-else
            class="w-5 h-5 text-gray-400 hover:text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" stroke-width="2" />
          </svg>
        </button>

        <!-- Content -->
        <div class="flex-1 min-w-0">
          <h4
            class="font-semibold text-gray-900 text-sm"
            :class="{ 'line-through text-gray-500': task.status === 'completed' }"
          >
            {{ task.title }}
          </h4>
          
          <!-- Description -->
          <p v-if="task.description" class="text-xs text-gray-600 mt-1 line-clamp-2">
            {{ task.description }}
          </p>

          <!-- Related -->
          <div class="flex flex-wrap gap-2 mt-2">
            <span v-if="task.customer" class="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded flex items-center">
              <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              {{ task.customer.name }}
            </span>

            <span v-if="task.deal" class="text-xs bg-green-50 text-green-700 px-2 py-1 rounded flex items-center">
              <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {{ task.deal.title }}
            </span>
          </div>
        </div>
      </div>

      <!-- Priority Badge -->
      <span
        :class="priorityClass(task.priority)"
        class="px-2 py-1 text-xs rounded-full font-medium ml-2 flex-shrink-0"
      >
        {{ priorityLabel(task.priority) }}
      </span>
    </div>

    <!-- Footer -->
    <div class="flex items-center justify-between text-xs text-gray-500 pt-3 border-t border-gray-100">
      <!-- Due Date -->
      <div v-if="task.dueDate" class="flex items-center" :class="dueDateClass">
        <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        {{ formatDueDate(task.dueDate) }}
      </div>

      <!-- Assigned User -->
      <div v-if="task.assignedUser" class="flex items-center">
        <div class="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-medium mr-1">
          {{ getInitials(task.assignedUser.firstName, task.assignedUser.lastName) }}
        </div>
        <span>{{ task.assignedUser.firstName }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  task: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['toggle-complete', 'view'])

const toggleComplete = () => {
  emit('toggle-complete', props.task)
}

const priorityClass = (priority) => {
  const classes = {
    low: 'bg-gray-100 text-gray-700',
    medium: 'bg-yellow-100 text-yellow-700',
    high: 'bg-red-100 text-red-700'
  }
  return classes[priority] || 'bg-gray-100 text-gray-700'
}

const priorityLabel = (priority) => {
  const labels = {
    low: 'Baja',
    medium: 'Media',
    high: 'Alta'
  }
  return labels[priority] || priority
}

const dueDateClass = computed(() => {
  if (!props.task.dueDate || props.task.status === 'completed') return ''
  
  const dueDate = new Date(props.task.dueDate)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  if (dueDate < today) {
    return 'text-red-600 font-medium'
  } else if (dueDate.getTime() === today.getTime()) {
    return 'text-orange-600 font-medium'
  }
  return ''
})

const formatDueDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  const diffTime = date.getTime() - today.getTime()
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  
  if (diffDays < 0) {
    return `Vencida hace ${Math.abs(diffDays)} días`
  } else if (diffDays === 0) {
    return 'Hoy'
  } else if (diffDays === 1) {
    return 'Mañana'
  } else if (diffDays <= 7) {
    return `En ${diffDays} días`
  }
  
  return date.toLocaleDateString('es-PE', {
    day: 'numeric',
    month: 'short'
  })
}

const getInitials = (firstName, lastName) => {
  return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase()
}
</script>