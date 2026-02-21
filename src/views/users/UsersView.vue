<!-- crm-frontend/src/views/users/UsersView.vue -->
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
            <h2 class="text-2xl font-bold text-gray-900">Usuarios del Equipo</h2>
            <p class="text-gray-600 mt-1">{{ users.length }} usuarios</p>
          </div>
        </div>
        <button 
          v-if="authStore.userRole === 'admin'"
          @click="openCreateModal" 
          class="btn-primary"
        >
          + Nuevo Usuario
        </button>
      </div>

      <!-- Aviso si no es admin -->
      <div v-if="authStore.userRole !== 'admin'" class="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <p class="text-sm text-yellow-800">
          ⚠️ Solo los administradores pueden agregar o editar usuarios.
        </p>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <p class="text-gray-500">Cargando usuarios...</p>
      </div>

      <!-- Lista de Usuarios -->
      <div v-else-if="users.length > 0" class="space-y-4">
        <UserCard
          v-for="user in users"
          :key="user.id"
          :user="user"
          @edit="openEditModal"
          @deactivate="handleDeactivate"
          @activate="handleActivate"
        />
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <svg class="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <p class="text-gray-500 mb-4">No hay usuarios en el equipo</p>
      </div>

      <!-- Modal Crear/Editar -->
      <Modal :show="showModal" @close="closeModal">
        <template #title>
          {{ editingUser ? 'Editar Usuario' : 'Nuevo Usuario' }}
        </template>

        <UserForm
          :user="editingUser"
          :loading="saving"
          @submit="handleSubmit"
          @cancel="closeModal"
        />
      </Modal>

      <!-- Modal de Confirmación -->
      <Modal :show="showConfirmModal" @close="showConfirmModal = false">
        <template #title>⚠️ Confirmar Acción</template>
        <div class="space-y-4">
          <p class="text-gray-700">
            {{ confirmMessage }}
          </p>
          <div class="flex justify-end space-x-3 pt-4">
            <button @click="showConfirmModal = false" class="btn-secondary">
              Cancelar
            </button>
            <button
              @click="executeAction"
              :disabled="actionLoading"
              :class="confirmAction === 'deactivate' ? 'bg-red-600 hover:bg-red-700' : 'bg-green-600 hover:bg-green-700'"
              class="text-white px-4 py-2 rounded-lg disabled:opacity-50"
            >
              <span v-if="actionLoading">Procesando...</span>
              <span v-else>Confirmar</span>
            </button>
          </div>
        </div>
      </Modal>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'
import Modal from '@/components/ui/Modal.vue'
import UserCard from '@/components/users/UserCard.vue'
import UserForm from '@/components/users/UserForm.vue'
import SidebarNav from '@/components/layout/SidebarNav.vue'

const authStore = useAuthStore()

const users = ref([])
const loading = ref(false)
const saving = ref(false)
const showModal = ref(false)
const editingUser = ref(null)

const showConfirmModal = ref(false)
const confirmMessage = ref('')
const confirmAction = ref('')
const actionTarget = ref(null)
const actionLoading = ref(false)

const fetchUsers = async () => {
  loading.value = true
  try {
    const response = await api.get('/users')
    users.value = response.data
  } catch (error) {
    console.error('Error al cargar usuarios:', error)
  } finally {
    loading.value = false
  }
}

const openCreateModal = () => {
  editingUser.value = null
  showModal.value = true
}

const openEditModal = (user) => {
  editingUser.value = { ...user }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingUser.value = null
}

const handleSubmit = async (formData) => {
  saving.value = true
  try {
    if (editingUser.value) {
      await api.patch(`/users/${editingUser.value.id}`, formData)
    } else {
      await api.post('/users', formData)
    }
    
    await fetchUsers()
    closeModal()
  } catch (error) {
    console.error('Error al guardar usuario:', error)
    alert(error.response?.data?.message || 'Error al guardar el usuario')
  } finally {
    saving.value = false
  }
}

const handleDeactivate = (user) => {
  actionTarget.value = user
  confirmAction.value = 'deactivate'
  confirmMessage.value = `¿Desactivar a ${user.firstName} ${user.lastName}? El usuario no podrá acceder al sistema.`
  showConfirmModal.value = true
}

const handleActivate = (user) => {
  actionTarget.value = user
  confirmAction.value = 'activate'
  confirmMessage.value = `¿Activar a ${user.firstName} ${user.lastName}? El usuario podrá acceder al sistema nuevamente.`
  showConfirmModal.value = true
}

const executeAction = async () => {
  actionLoading.value = true
  try {
    await api.delete(`/users/${actionTarget.value.id}`)
    await fetchUsers()
    showConfirmModal.value = false
  } catch (error) {
    console.error('Error al ejecutar acción:', error)
    alert('Error al procesar la acción')
  } finally {
    actionLoading.value = false
  }
}

onMounted(() => {
  fetchUsers()
})
</script>