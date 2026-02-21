<!-- crm-frontend/src/views/customers/CustomerDetail.vue -->
<template>
  <div class="flex min-h-screen bg-gray-50">
    <SidebarNav />

    <main class="flex-1 overflow-auto p-8">
      <div v-if="loading" class="text-center py-12">
        <p class="text-gray-500">Cargando cliente...</p>
      </div>

      <div v-else-if="customer" class="space-y-6">
        <!-- Header con acciones -->
        <div class="flex justify-between items-start">
          <div class="flex items-center space-x-4">
            <router-link to="/customers" class="text-gray-600 hover:text-gray-900">
              <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </router-link>
            <div>
              <h2 class="text-3xl font-bold text-gray-900">{{ customer.name }}</h2>
              <p class="text-gray-600 mt-1">{{ customer.email || 'Sin email' }}</p>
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

        <!-- Estado -->
        <div>
          <span :class="statusClass(customer.status)" class="px-3 py-1 text-sm rounded-full font-medium">
            {{ statusLabel(customer.status) }}
          </span>
        </div>

        <!-- Información del Cliente -->
        <div class="card">
          <h3 class="text-lg font-semibold mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Información de Contacto
          </h3>
          <dl class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <dt class="text-sm font-medium text-gray-500 mb-1">📧 Email</dt>
              <dd class="text-sm text-gray-900">{{ customer.email || 'No especificado' }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 mb-1">📞 Teléfono</dt>
              <dd class="text-sm text-gray-900">{{ customer.phone || 'No especificado' }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 mb-1">📍 Dirección</dt>
              <dd class="text-sm text-gray-900">{{ customer.address || 'No especificado' }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 mb-1">🏙️ Ciudad</dt>
              <dd class="text-sm text-gray-900">{{ customer.city || 'No especificado' }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 mb-1">🌍 País</dt>
              <dd class="text-sm text-gray-900">{{ customer.country || 'No especificado' }}</dd>
            </div>
            <div>
              <dt class="text-sm font-medium text-gray-500 mb-1">📅 Fecha de creación</dt>
              <dd class="text-sm text-gray-900">{{ formatDate(customer.createdAt) }}</dd>
            </div>
          </dl>
        </div>

        <!-- Notas -->
        <div v-if="customer.notes" class="card">
          <h3 class="text-lg font-semibold mb-4 flex items-center">
            <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Notas
          </h3>
          <p class="text-gray-700 whitespace-pre-wrap">{{ customer.notes }}</p>
        </div>
      </div>

      <!-- Modal de Edición -->
      <Modal :show="showEditModal" @close="closeEditModal">
        <template #title>Editar Cliente</template>
        <CustomerForm
          :customer="customer"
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
            ¿Estás seguro de que deseas eliminar a <strong>{{ customer?.name }}</strong>?
          </p>
          <p class="text-sm text-gray-600">
            Esta acción marcará al cliente como inactivo. Los datos no se borrarán permanentemente.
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
              <span v-else>Eliminar Cliente</span>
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
import CustomerForm from '@/components/customers/CustomerForm.vue'
import SidebarNav from '@/components/layout/SidebarNav.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const customer = ref(null)
const loading = ref(false)
const saving = ref(false)
const deleting = ref(false)
const showEditModal = ref(false)
const showDeleteModal = ref(false)

const fetchCustomer = async () => {
  loading.value = true
  try {
    const response = await api.get(`/customers/${route.params.id}`)
    customer.value = response.data
  } catch (error) {
    console.error('Error al cargar cliente:', error)
    alert('No se pudo cargar el cliente')
    router.push('/customers')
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
    await api.patch(`/customers/${customer.value.id}`, formData)
    await fetchCustomer()
    closeEditModal()
  } catch (error) {
    console.error('Error al actualizar:', error)
    alert('Error al actualizar el cliente')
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
    await api.delete(`/customers/${customer.value.id}`)
    router.push('/customers')
  } catch (error) {
    console.error('Error al eliminar:', error)
    alert('Error al eliminar el cliente')
    deleting.value = false
  }
}

const statusClass = (status) => {
  const classes = {
    active: 'bg-green-100 text-green-800',
    inactive: 'bg-gray-100 text-gray-800',
    prospect: 'bg-blue-100 text-blue-800',
    client: 'bg-purple-100 text-purple-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const statusLabel = (status) => {
  const labels = {
    active: 'Activo',
    inactive: 'Inactivo',
    prospect: 'Prospecto',
    client: 'Cliente'
  }
  return labels[status] || status
}

const formatDate = (dateString) => {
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

onMounted(() => {
  fetchCustomer()
})
</script>