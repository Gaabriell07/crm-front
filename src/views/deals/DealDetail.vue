<!-- crm-frontend/src/views/deals/DealDetail.vue -->
<template>
  <div class="flex min-h-screen bg-gray-50">
    <SidebarNav />

    <main class="flex-1 overflow-auto p-8">
      <div v-if="loading" class="text-center py-12">
        <p class="text-gray-500">Cargando deal...</p>
      </div>

      <div v-else-if="deal" class="space-y-6">
        <!-- Header con acciones -->
        <div class="flex justify-between items-start">
          <div class="flex items-center space-x-4">
            <router-link to="/deals" class="text-gray-600 hover:text-gray-900">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </router-link>
            <div>
              <h2 class="text-3xl font-bold text-gray-900">{{ deal.title }}</h2>
              <p class="text-gray-600 mt-1">{{ stageLabel(deal.stage) }}</p>
            </div>
          </div>
          <div class="flex space-x-3">
            <button @click="openEditModal" class="btn-primary">
              ✏️ Editar
            </button>
            <button @click="confirmDelete" class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
              🗑️ Eliminar
            </button>
          </div>
        </div>

        <!-- Estado y Monto -->
        <div class="flex items-center space-x-4">
          <span :class="stageClass(deal.stage)" class="px-3 py-1 text-sm rounded-full font-medium">
            {{ stageLabel(deal.stage) }}
          </span>
          <span class="text-3xl font-bold text-green-600">
            ${{ formatAmount(deal.amount) }}
          </span>
          <span class="text-gray-600">
            • {{ deal.probability }}% probabilidad
          </span>
        </div>

        <!-- Información Principal -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Cliente -->
          <div class="card">
            <h3 class="text-lg font-semibold mb-4 flex items-center">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              Cliente
            </h3>
            <div v-if="deal.customer">
              <router-link 
                :to="`/customers/${deal.customer.id}`"
                class="text-blue-600 hover:underline font-medium text-lg"
              >
                {{ deal.customer.name }}
              </router-link>
              <p class="text-sm text-gray-600 mt-1">{{ deal.customer.email }}</p>
              <p class="text-sm text-gray-600">{{ deal.customer.phone }}</p>
            </div>
            <p v-else class="text-gray-500">Sin cliente asignado</p>
          </div>

          <!-- Fechas -->
          <div class="card">
            <h3 class="text-lg font-semibold mb-4 flex items-center">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Fechas
            </h3>
            <dl class="space-y-3">
              <div>
                <dt class="text-sm font-medium text-gray-500">Fecha esperada de cierre</dt>
                <dd class="text-sm text-gray-900 mt-1">
                  {{ deal.expectedCloseDate ? formatFullDate(deal.expectedCloseDate) : 'No especificada' }}
                </dd>
              </div>
              <div v-if="deal.actualCloseDate">
                <dt class="text-sm font-medium text-gray-500">Fecha real de cierre</dt>
                <dd class="text-sm text-gray-900 mt-1">
                  {{ formatFullDate(deal.actualCloseDate) }}
                </dd>
              </div>
              <div>
                <dt class="text-sm font-medium text-gray-500">Creado</dt>
                <dd class="text-sm text-gray-900 mt-1">
                  {{ formatFullDate(deal.createdAt) }}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <!-- Asignado a -->
        <div v-if="deal.assignedUser" class="card">
          <h3 class="text-lg font-semibold mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Asignado a
          </h3>
          <div class="flex items-center">
            <div class="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium">
              {{ getInitials(deal.assignedUser.firstName, deal.assignedUser.lastName) }}
            </div>
            <div class="ml-3">
              <p class="font-medium text-gray-900">
                {{ deal.assignedUser.firstName }} {{ deal.assignedUser.lastName }}
              </p>
              <p class="text-sm text-gray-600">{{ deal.assignedUser.email }}</p>
            </div>
          </div>
        </div>

        <!-- Descripción -->
        <div v-if="deal.description" class="card">
          <h3 class="text-lg font-semibold mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7" />
            </svg>
            Descripción
          </h3>
          <p class="text-gray-700 whitespace-pre-wrap">{{ deal.description }}</p>
        </div>

        <!-- Notas -->
        <div v-if="deal.notes" class="card">
          <h3 class="text-lg font-semibold mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Notas
          </h3>
          <p class="text-gray-700 whitespace-pre-wrap">{{ deal.notes }}</p>
        </div>
      </div>

      <!-- Modal de Edición -->
      <Modal :show="showEditModal" @close="closeEditModal">
        <template #title>Editar Deal</template>
        <DealForm
          :deal="deal"
          :loading="saving"
          @submit="handleUpdate"
          @cancel="closeEditModal"
        />
      </Modal>

      <!-- Modal de Confirmación de Eliminación -->
      <Modal :show="showDeleteModal" @close="showDeleteModal = false">
        <template #title>⚠️ Confirmar Eliminación</template>
        <div class="space-y-4">
          <p class="text-gray-700">
            ¿Estás seguro de que deseas eliminar el deal <strong>{{ deal?.title }}</strong>?
          </p>
          <p class="text-sm text-gray-600">
            Esta acción no se puede deshacer. Todos los datos del deal se perderán permanentemente.
          </p>
          <div class="flex justify-end space-x-3 pt-4">
            <button @click="showDeleteModal = false" class="btn-secondary">
              Cancelar
            </button>
            <button
              @click="handleDelete"
              :disabled="deleting"
              class="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 disabled:opacity-50"
            >
              <span v-if="deleting">Eliminando...</span>
              <span v-else>Eliminar Deal</span>
            </button>
          </div>
        </div>
      </Modal>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'
import Modal from '@/components/ui/Modal.vue'
import DealForm from '@/components/deals/DealForm.vue'
import SidebarNav from '@/components/layout/SidebarNav.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const deal = ref(null)
const loading = ref(false)
const saving = ref(false)
const deleting = ref(false)
const showEditModal = ref(false)
const showDeleteModal = ref(false)

const fetchDeal = async () => {
  loading.value = true
  try {
    const response = await api.get(`/deals/${route.params.id}`)
    deal.value = response.data
  } catch (error) {
    console.error('Error al cargar deal:', error)
    alert('No se pudo cargar el deal')
    router.push('/deals')
  } finally {
    loading.value = false
  }
}

const openEditModal = () => {
  showEditModal.value = true
}

const closeEditModal = () => {
  showEditModal.value = false
}

const handleUpdate = async (formData) => {
  saving.value = true
  try {
    await api.patch(`/deals/${deal.value.id}`, formData)
    await fetchDeal()
    closeEditModal()
  } catch (error) {
    console.error('Error al actualizar:', error)
    alert('Error al actualizar el deal')
  } finally {
    saving.value = false
  }
}

const confirmDelete = () => {
  showDeleteModal.value = true
}

const handleDelete = async () => {
  deleting.value = true
  try {
    await api.delete(`/deals/${deal.value.id}`)
    router.push('/deals')
  } catch (error) {
    console.error('Error al eliminar:', error)
    alert('Error al eliminar el deal')
    deleting.value = false
  }
}

const stageClass = (stage) => {
  const classes = {
    lead: 'bg-blue-100 text-blue-800',
    proposal: 'bg-yellow-100 text-yellow-800',
    negotiation: 'bg-orange-100 text-orange-800',
    won: 'bg-green-100 text-green-800',
    lost: 'bg-red-100 text-red-800'
  }
  return classes[stage] || 'bg-gray-100 text-gray-800'
}

const stageLabel = (stage) => {
  const labels = {
    lead: 'Lead',
    proposal: 'Propuesta',
    negotiation: 'Negociación',
    won: 'Ganado',
    lost: 'Perdido'
  }
  return labels[stage] || stage
}

const formatAmount = (amount) => {
  return new Intl.NumberFormat('es-PE').format(amount || 0)
}

const formatFullDate = (dateString) => {
  if (!dateString) return 'N/A'
  const date = new Date(dateString)
  return date.toLocaleDateString('es-PE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

const getInitials = (firstName, lastName) => {
  return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase()
}

onMounted(() => {
  fetchDeal()
})
</script>