<!-- crm-frontend/src/views/tasks/TasksView.vue -->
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
            <h2 class="text-2xl font-bold text-gray-900">Tareas</h2>
            <p class="text-gray-600 mt-1">{{ filteredTasks.length }} tareas</p>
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

          <!-- Botón Nueva Tarea -->
          <button @click="openCreateModal" class="btn-primary">
            + Nueva Tarea
          </button>
        </div>
      </div>

      <!-- Filtros -->
      <div class="bg-white rounded-lg shadow-sm p-4 mb-6">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
          <!-- Filtro por Estado -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Estado</label>
            <select v-model="filters.status" class="input-field">
              <option value="">Todos</option>
              <option value="pending">Pendiente</option>
              <option value="in_progress">En Progreso</option>
              <option value="completed">Completada</option>
            </select>
          </div>

          <!-- Filtro por Prioridad -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Prioridad</label>
            <select v-model="filters.priority" class="input-field">
              <option value="">Todas</option>
              <option value="low">Baja</option>
              <option value="medium">Media</option>
              <option value="high">Alta</option>
            </select>
          </div>

          <!-- Mostrar/Ocultar Completadas -->
          <div class="flex items-end">
            <label class="flex items-center cursor-pointer">
              <input
                type="checkbox"
                v-model="showCompleted"
                class="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <span class="ml-2 text-sm text-gray-700">Mostrar completadas</span>
            </label>
          </div>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <p class="text-gray-500">Cargando tareas...</p>
      </div>

      <!-- Lista de Tareas -->
      <div v-else-if="filteredTasks.length > 0" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <TaskCard
          v-for="task in filteredTasks"
          :key="task.id"
          :task="task"
          @toggle-complete="handleToggleComplete"
          @view="viewTask"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <svg class="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
        <p class="text-gray-500 mb-4">No hay tareas con estos filtros</p>
        <button @click="openCreateModal" class="btn-primary">
          Crear primera tarea
        </button>
      </div>

      <!-- Modal Crear/Editar -->
      <Modal :show="showModal" @close="closeModal">
        <template #title>
          {{ editingTask ? 'Editar Tarea' : 'Nueva Tarea' }}
        </template>

        <TaskForm
          :task="editingTask"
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
import TaskCard from '@/components/tasks/TaskCard.vue'
import TaskForm from '@/components/tasks/TaskForm.vue'
import { downloadExcel, downloadCSV } from '@/utils/download'
import SidebarNav from '@/components/layout/SidebarNav.vue'

const router = useRouter()
const authStore = useAuthStore()

const tasks = ref([])
const loading = ref(false)
const saving = ref(false)
const showModal = ref(false)
const editingTask = ref(null)
const showCompleted = ref(false)
const showExportMenu = ref(false)
const exportDropdown = ref(null)

const filters = ref({
  status: '',
  priority: ''
})

const filteredTasks = computed(() => {
  let result = tasks.value

  // Filtrar por estado
  if (filters.value.status) {
    result = result.filter(t => t.status === filters.value.status)
  }

  // Filtrar por prioridad
  if (filters.value.priority) {
    result = result.filter(t => t.priority === filters.value.priority)
  }

  // Mostrar/ocultar completadas
  if (!showCompleted.value) {
    result = result.filter(t => t.status !== 'completed')
  }

  return result
})

const fetchTasks = async () => {
  loading.value = true
  try {
    const response = await api.get('/tasks')
    tasks.value = response.data
  } catch (error) {
    console.error('Error al cargar tareas:', error)
  } finally {
    loading.value = false
  }
}

const openCreateModal = () => {
  editingTask.value = null
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingTask.value = null
}

const handleSubmit = async (formData) => {
  saving.value = true
  try {
    if (editingTask.value) {
      await api.patch(`/tasks/${editingTask.value.id}`, formData)
    } else {
      await api.post('/tasks', formData)
    }
    
    await fetchTasks()
    closeModal()
  } catch (error) {
    console.error('Error al guardar tarea:', error)
    alert('Error al guardar la tarea')
  } finally {
    saving.value = false
  }
}

const handleToggleComplete = async (task) => {
  try {
    const newStatus = task.status === 'completed' ? 'pending' : 'completed'
    await api.patch(`/tasks/${task.id}`, { status: newStatus })
    await fetchTasks()
  } catch (error) {
    console.error('Error al actualizar tarea:', error)
    alert('Error al actualizar la tarea')
  }
}

const viewTask = (task) => {
  editingTask.value = { ...task }
  showModal.value = true
}

// Cerrar dropdown al hacer click fuera
const handleClickOutside = (event) => {
  if (exportDropdown.value && !exportDropdown.value.contains(event.target)) {
    showExportMenu.value = false
  }
}

onMounted(() => {
  fetchTasks()
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})

// Funciones de exportación
const exportExcel = async () => {
  showExportMenu.value = false
  const success = await downloadExcel(
    'http://localhost:3000/api/tasks/export/excel',
    'tareas.xlsx'
  )
  if (success) {
    alert('✅ Tareas exportadas a Excel correctamente')
  } else {
    alert('❌ Error al exportar tareas')
  }
}

const exportCSV = async () => {
  showExportMenu.value = false
  const success = await downloadCSV(
    'http://localhost:3000/api/tasks/export/csv',
    'tareas.csv'
  )
  if (success) {
    alert('✅ Tareas exportadas a CSV correctamente')
  } else {
    alert('❌ Error al exportar tareas')
  }
}
</script>