<!-- crm-frontend/src/components/deals/DealCard.vue -->
<template>
  <div
    class="bg-white p-4 rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-move"
    draggable="true"
    @dragstart="handleDragStart"
    @click="$emit('view', deal)"
  >
    <!-- Header -->
    <div class="flex justify-between items-start mb-2">
      <h4 class="font-semibold text-gray-900 text-sm line-clamp-2">
        {{ deal.title }}
      </h4>
      <button
        @click.stop="$emit('edit', deal)"
        class="text-gray-400 hover:text-blue-600 transition-colors"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      </button>
    </div>

    <!-- Customer -->
    <div v-if="deal.customer" class="flex items-center text-xs text-gray-600 mb-2">
      <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
      {{ deal.customer.name }}
    </div>

    <!-- Amount -->
    <div class="flex items-center justify-between mb-2">
      <span class="text-lg font-bold text-green-600">
        ${{ formatAmount(deal.amount) }}
      </span>
      <span class="text-xs text-gray-500">
        {{ deal.probability }}%
      </span>
    </div>

    <!-- Expected Close Date -->
    <div v-if="deal.expectedCloseDate" class="text-xs text-gray-500 flex items-center">
      <svg class="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
      {{ formatDate(deal.expectedCloseDate) }}
    </div>

    <!-- Assigned User -->
    <div v-if="deal.assignedUser" class="mt-2 flex items-center">
      <div class="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-medium">
        {{ getInitials(deal.assignedUser.firstName, deal.assignedUser.lastName) }}
      </div>
      <span class="ml-2 text-xs text-gray-600">
        {{ deal.assignedUser.firstName }}
      </span>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  deal: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['dragstart', 'edit', 'view'])

const handleDragStart = (e) => {
  e.dataTransfer.effectAllowed = 'move'
  e.dataTransfer.setData('dealId', props.deal.id)
  emit('dragstart', props.deal)
}

const formatAmount = (amount) => {
  return new Intl.NumberFormat('es-PE').format(amount || 0)
}

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('es-PE', {
    day: 'numeric',
    month: 'short'
  })
}

const getInitials = (firstName, lastName) => {
  return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase()
}
</script>