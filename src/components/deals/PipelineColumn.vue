<!-- crm-frontend/src/components/deals/PipelineColumn.vue -->
<template>
  <div class="bg-gray-50 rounded-lg p-4 min-h-[600px] flex flex-col">
    <!-- Header -->
    <div class="mb-4">
      <div class="flex items-center justify-between mb-2">
        <h3 class="font-semibold text-gray-900 flex items-center">
          <span :class="stageColor" class="w-3 h-3 rounded-full mr-2"></span>
          {{ stageLabel }}
        </h3>
        <span class="bg-gray-200 text-gray-700 text-xs font-medium px-2 py-1 rounded-full">
          {{ deals.length }}
        </span>
      </div>
      <div class="text-sm font-medium text-gray-600">
        ${{ totalValue }}
      </div>
    </div>

    <!-- Drop Zone -->
    <div
      class="flex-1 space-y-3"
      @dragover.prevent="handleDragOver"
      @dragleave="handleDragLeave"
      @drop="handleDrop"
      :class="{ 'bg-blue-50 border-2 border-dashed border-blue-300': isDragOver }"
    >
      <DealCard
        v-for="deal in deals"
        :key="deal.id"
        :deal="deal"
        @dragstart="$emit('dragstart', $event)"
        @edit="$emit('edit', $event)"
        @view="$emit('view', $event)"
      />

      <!-- Empty State -->
      <div v-if="deals.length === 0" class="text-center py-8 text-gray-400">
        <svg class="w-12 h-12 mx-auto mb-2 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
        </svg>
        <p class="text-sm">Sin deals</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import DealCard from './DealCard.vue'

const props = defineProps({
  stage: {
    type: String,
    required: true
  },
  stageLabel: {
    type: String,
    required: true
  },
  deals: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['drop', 'dragstart', 'edit', 'view'])

const isDragOver = ref(false)

const stageColor = computed(() => {
  const colors = {
    lead: 'bg-blue-500',
    proposal: 'bg-yellow-500',
    negotiation: 'bg-orange-500',
    won: 'bg-green-500',
    lost: 'bg-red-500'
  }
  return colors[props.stage] || 'bg-gray-500'
})

const totalValue = computed(() => {
  const total = props.deals.reduce((sum, deal) => sum + (parseFloat(deal.amount) || 0), 0)
  return new Intl.NumberFormat('es-PE').format(total)
})

const handleDragOver = (e) => {
  e.preventDefault()
  isDragOver.value = true
}

const handleDragLeave = () => {
  isDragOver.value = false
}

const handleDrop = (e) => {
  e.preventDefault()
  isDragOver.value = false
  
  const dealId = e.dataTransfer.getData('dealId')
  if (dealId) {
    emit('drop', { dealId, newStage: props.stage })
  }
}
</script>