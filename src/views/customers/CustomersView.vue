<!-- crm-frontend/src/views/customers/CustomersView.vue -->
<template>
  <div class="flex min-h-screen bg-gray-50">
    <SidebarNav />

    <main class="flex-1 overflow-auto p-8">
      <!-- Header con botón volver + botones de acción -->
      <div class="flex items-center justify-between mb-6">
        <div class="flex items-center space-x-4">
          <router-link to="/" class="text-gray-600 hover:text-gray-900">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </router-link>
          <h2 class="text-2xl font-bold text-gray-900">Clientes</h2>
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

          <!-- Botón Importar -->
          <button
            @click="triggerFileInput"
            class="btn-secondary flex items-center space-x-2"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <span>Importar CSV</span>
          </button>
          <input
            ref="fileInput"
            type="file"
            accept=".csv"
            @change="handleFileImport"
            class="hidden"
          />

          <!-- Botón Nuevo Cliente -->
          <button @click="openCreateModal" class="btn-primary">
            + Nuevo Cliente
          </button>
        </div>
      </div>

      <!-- Customers List -->
      <div v-if="loading" class="text-center py-12">
        <p class="text-gray-500">Cargando clientes...</p>
      </div>

      <div v-else-if="customers.length === 0" class="text-center py-12">
        <p class="text-gray-500 mb-2">No hay clientes registrados</p>
        <button @click="openCreateModal" class="btn-primary mt-4">
          Crear primer cliente
        </button>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="customer in filteredCustomers"
          :key="customer.id"
          class="card hover:shadow-md transition-shadow relative group"
        >
          <!-- Contenido de la tarjeta -->
          <div @click="goToCustomer(customer.id)" class="cursor-pointer">
            <h3 class="font-semibold text-lg text-gray-900">{{ customer.name }}</h3>
            <p class="text-gray-600 text-sm mt-1">{{ customer.email || 'Sin email' }}</p>
            <p class="text-gray-500 text-sm">{{ customer.phone || 'Sin teléfono' }}</p>
            <div class="mt-4">
              <span
                :class="statusClass(customer.status)"
                class="px-2 py-1 text-xs rounded-full"
              >
                {{ statusLabel(customer.status) }}
              </span>
            </div>
          </div>

          <!-- Botón de editar (aparece al hacer hover) -->
          <button
            @click.stop="openEditModal(customer)"
            class="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700"
            title="Editar cliente"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </button>
        </div>
      </div>

      <!-- Create/Edit Modal -->
      <Modal :show="showModal" @close="closeModal">
        <template #title>
          {{ editingCustomer ? 'Editar Cliente' : 'Nuevo Cliente' }}
        </template>

        <CustomerForm
          :customer="editingCustomer"
          :loading="saving"
          @submit="handleSubmit"
          @cancel="closeModal"
        />
      </Modal>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted ,onUnmounted} from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'
import Modal from '@/components/ui/Modal.vue'
import CustomerForm from '@/components/customers/CustomerForm.vue'
import { downloadExcel, downloadCSV } from '@/utils/download'
import SidebarNav from '@/components/layout/SidebarNav.vue'

const router = useRouter()
const authStore = useAuthStore()

const customers = ref([])
const loading = ref(false)
const saving = ref(false)
const searchQuery = ref('')
const showModal = ref(false)
const editingCustomer = ref(null)
const showExportMenu = ref(false)
const exportDropdown = ref(null)
const fileInput = ref(null)

const filteredCustomers = computed(() => {
  if (!searchQuery.value) return customers.value
  
  const query = searchQuery.value.toLowerCase()
  return customers.value.filter(c => 
    c.name.toLowerCase().includes(query) ||
    c.email?.toLowerCase().includes(query) ||
    c.phone?.includes(query)
  )
})

const fetchCustomers = async () => {
  loading.value = true
  try {
    const response = await api.get('/customers')
    
    if (response.data && Array.isArray(response.data.data)) {
      customers.value = response.data.data
    } else if (Array.isArray(response.data)) {
      customers.value = response.data
    } else {
      customers.value = []
    }
  } catch (error) {
    console.error('Error al cargar clientes:', error)
    customers.value = []
  } finally {
    loading.value = false
  }
}

const openCreateModal = () => {
  editingCustomer.value = null
  showModal.value = true
}

const openEditModal = (customer) => {
  editingCustomer.value = { ...customer } // Clonar el objeto
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingCustomer.value = null
}

const handleSubmit = async (formData) => {
  saving.value = true
  try {
    if (editingCustomer.value) {
      // EDITAR
      await api.patch(`/customers/${editingCustomer.value.id}`, formData)
    } else {
      // CREAR
      await api.post('/customers', formData)
    }
    
    await fetchCustomers()
    closeModal()
  } catch (error) {
    console.error('Error completo:', error.response?.data)
    alert(`Error: ${error.response?.data?.message || 'Error al guardar el cliente'}`)
  } finally {
    saving.value = false
  }
}

const goToCustomer = (id) => {
  router.push(`/customers/${id}`)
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
// Cerrar dropdown al hacer click fuera
const handleClickOutside = (event) => {
  if (exportDropdown.value && !exportDropdown.value.contains(event.target)) {
    showExportMenu.value = false
  }
}

onMounted(() => {
  fetchCustomers()
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

// Funciones de exportación
const exportExcel = async () => {
  showExportMenu.value = false
  const success = await downloadExcel(
    'http://localhost:3000/api/customers/export/excel',
    'clientes.xlsx'
  )
  if (success) {
    alert('✅ Clientes exportados a Excel correctamente')
  } else {
    alert('❌ Error al exportar clientes')
  }
}

const exportCSV = async () => {
  showExportMenu.value = false
  const success = await downloadCSV(
    'http://localhost:3000/api/customers/export/csv',
    'clientes.csv'
  )
  if (success) {
    alert('✅ Clientes exportados a CSV correctamente')
  } else {
    alert('❌ Error al exportar clientes')
  }
}

// Funciones de importación
const triggerFileInput = () => {
  fileInput.value.click()
}

const handleFileImport = async (event) => {
  const file = event.target.files[0]
  if (!file) return

  const formData = new FormData()
  formData.append('file', file)

  try {
    const response = await api.post('/customers/import/csv', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })

    const { imported, errors } = response.data
    
    if (errors > 0) {
      alert(`✅ Importados: ${imported}\n⚠️ Errores: ${errors}\n\nRevisa la consola para detalles.`)
      console.log('Detalles de errores:', response.data.details)
    } else {
      alert(`✅ ${imported} clientes importados correctamente`)
    }

    await fetchCustomers()
    event.target.value = '' // Limpiar input
  } catch (error) {
    console.error('Error al importar:', error)
    alert('❌ Error al importar clientes')
  }
}

</script>