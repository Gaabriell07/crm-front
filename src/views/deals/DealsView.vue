<!-- crm-frontend/src/views/deals/DealsView.vue -->
<template>
  <div class="flex min-h-screen bg-gray-50">
    <SidebarNav />

    <main class="flex-1 overflow-auto p-8">
      <!-- Header -->
      <div class="flex items-center justify-between mb-6">
        <div class="flex items-center space-x-4">
          <router-link to="/" class="text-gray-600 hover:text-gray-900">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </router-link>
          <div>
            <h2 class="text-2xl font-bold text-gray-900">Pipeline de Ventas</h2>
            <p class="text-gray-600 mt-1">
              {{ deals.length }} deals • ${{ totalPipelineValue }}
            </p>
          </div>
        </div>

        <!-- Botones de acción -->
        <div class="flex items-center space-x-3">
          <!-- Dropdown de Exportar -->
          <div class="relative" ref="exportDropdown">
            <button
              @click="showExportMenu = !showExportMenu"
              class="btn-secondary flex items-center space-x-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>Exportar</span>
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <!-- Menú dropdown -->
            <div
              v-if="showExportMenu"
              class="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-10"
            >
              <button
                @click="exportExcel"
                class="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center space-x-2"
              >
                <svg class="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Exportar Excel</span>
              </button>
              <button
                @click="exportCSV"
                class="w-full text-left px-4 py-2 hover:bg-gray-50 flex items-center space-x-2 border-t"
              >
                <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <span>Exportar CSV</span>
              </button>
            </div>
          </div>

          <!-- Botón Nuevo Deal -->
          <button @click="openCreateModal" class="btn-primary">
            + Nuevo Deal
          </button>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <p class="text-gray-500">Cargando pipeline...</p>
      </div>

      <!-- Pipeline Kanban -->
      <div v-else class="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto">
        <PipelineColumn
          stage="lead"
          stage-label="Lead"
          :deals="dealsByStage.lead"
          @drop="handleDrop"
          @edit="openEditModal"
          @view="viewDeal"
        />

        <PipelineColumn
          stage="proposal"
          stage-label="Propuesta"
          :deals="dealsByStage.proposal"
          @drop="handleDrop"
          @edit="openEditModal"
          @view="viewDeal"
        />

        <PipelineColumn
          stage="negotiation"
          stage-label="Negociación"
          :deals="dealsByStage.negotiation"
          @drop="handleDrop"
          @edit="openEditModal"
          @view="viewDeal"
        />

        <PipelineColumn
          stage="won"
          stage-label="Ganado"
          :deals="dealsByStage.won"
          @drop="handleDrop"
          @edit="openEditModal"
          @view="viewDeal"
        />

        <PipelineColumn
          stage="lost"
          stage-label="Perdido"
          :deals="dealsByStage.lost"
          @drop="handleDrop"
          @edit="openEditModal"
          @view="viewDeal"
        />
      </div>

      <!-- Modal Crear/Editar -->
      <Modal :show="showModal" @close="closeModal">
        <template #title>
          {{ editingDeal ? 'Editar Deal' : 'Nuevo Deal' }}
        </template>

        <DealForm
          :deal="editingDeal"
          :loading="saving"
          @submit="handleSubmit"
          @cancel="closeModal"
        />
      </Modal>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'
import Modal from '@/components/ui/Modal.vue'
import PipelineColumn from '@/components/deals/PipelineColumn.vue'
import DealForm from '@/components/deals/DealForm.vue'
import { downloadExcel, downloadCSV } from '@/utils/download'
import SidebarNav from '@/components/layout/SidebarNav.vue'

const router = useRouter()
const authStore = useAuthStore()

const deals = ref([])
const loading = ref(false)
const saving = ref(false)
const showModal = ref(false)
const editingDeal = ref(null)
const showExportMenu = ref(false)
const exportDropdown = ref(null)

const dealsByStage = computed(() => {
  return {
    lead: deals.value.filter(d => d.stage === 'lead'),
    proposal: deals.value.filter(d => d.stage === 'proposal'),
    negotiation: deals.value.filter(d => d.stage === 'negotiation'),
    won: deals.value.filter(d => d.stage === 'won'),
    lost: deals.value.filter(d => d.stage === 'lost'),
  }
})

const totalPipelineValue = computed(() => {
  const total = deals.value.reduce((sum, deal) => sum + (parseFloat(deal.amount) || 0), 0)
  return new Intl.NumberFormat('es-PE').format(total)
})

const fetchDeals = async () => {
  loading.value = true
  try {
    const response = await api.get('/deals')
    deals.value = response.data
  } catch (error) {
    console.error('Error al cargar deals:', error)
  } finally {
    loading.value = false
  }
}

const openCreateModal = () => {
  editingDeal.value = null
  showModal.value = true
}

const openEditModal = (deal) => {
  editingDeal.value = { ...deal }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingDeal.value = null
}

const handleSubmit = async (formData) => {
  saving.value = true
  try {
    if (editingDeal.value) {
      await api.patch(`/deals/${editingDeal.value.id}`, formData)
    } else {
      await api.post('/deals', formData)
    }
    
    await fetchDeals()
    closeModal()
  } catch (error) {
    console.error('Error al guardar deal:', error)
    alert('Error al guardar el deal')
  } finally {
    saving.value = false
  }
}

const handleDrop = async ({ dealId, newStage }) => {
  try {
    await api.patch(`/deals/${dealId}`, { stage: newStage })
    await fetchDeals()
  } catch (error) {
    console.error('Error al mover deal:', error)
    alert('Error al mover el deal')
  }
}

const viewDeal = (deal) => {
  router.push(`/deals/${deal.id}`)
}

// Cerrar dropdown al hacer click fuera
const handleClickOutside = (event) => {
  if (exportDropdown.value && !exportDropdown.value.contains(event.target)) {
    showExportMenu.value = false
  }
}

onMounted(() => {
  fetchDeals()
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

// Funciones de exportación
const exportExcel = async () => {
  showExportMenu.value = false
  const success = await downloadExcel(
    'http://localhost:3000/api/deals/export/excel',
    'deals.xlsx'
  )
  if (success) {
    alert('✅ Deals exportados a Excel correctamente')
  } else {
    alert('❌ Error al exportar deals')
  }
}

const exportCSV = async () => {
  showExportMenu.value = false
  const success = await downloadCSV(
    'http://localhost:3000/api/deals/export/csv',
    'deals.csv'
  )
  if (success) {
    alert('✅ Deals exportados a CSV correctamente')
  } else {
    alert('❌ Error al exportar deals')
  }
}
</script>