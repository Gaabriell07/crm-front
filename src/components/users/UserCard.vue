<!-- crm-frontend/src/components/users/UserCard.vue -->
<template>
  <div class="card hover:shadow-md transition-shadow">
    <div class="flex items-center justify-between">
      <!-- Avatar y Info -->
      <div class="flex items-center space-x-4">
        <div 
          class="w-12 h-12 rounded-full flex items-center justify-center text-white font-medium text-lg"
          :class="user.isActive ? 'bg-blue-500' : 'bg-gray-400'"
        >
          {{ getInitials(user.firstName, user.lastName) }}
        </div>
        <div>
          <h3 class="font-semibold text-gray-900">
            {{ user.firstName }} {{ user.lastName }}
          </h3>
          <p class="text-sm text-gray-600">{{ user.email }}</p>
          <div class="flex items-center space-x-2 mt-1">
            <span :class="roleClass(user.role)" class="px-2 py-1 text-xs rounded-full">
              {{ roleLabel(user.role) }}
            </span>
            <span 
              v-if="!user.isActive"
              class="px-2 py-1 text-xs rounded-full bg-red-100 text-red-700"
            >
              Inactivo
            </span>
          </div>
        </div>
      </div>

      <!-- Acciones -->
      <div class="flex items-center space-x-2">
        <button
          v-if="canEdit"
          @click="$emit('edit', user)"
          class="text-blue-600 hover:text-blue-800 p-2"
          title="Editar"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        
        <button
          v-if="canEdit && user.isActive"
          @click="$emit('deactivate', user)"
          class="text-red-600 hover:text-red-800 p-2"
          title="Desactivar"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
          </svg>
        </button>

        <button
          v-if="canEdit && !user.isActive"
          @click="$emit('activate', user)"
          class="text-green-600 hover:text-green-800 p-2"
          title="Activar"
        >
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAuthStore } from '@/stores/auth'

const props = defineProps({
  user: {
    type: Object,
    required: true
  }
})

defineEmits(['edit', 'deactivate', 'activate'])

const authStore = useAuthStore()

const canEdit = computed(() => {
  return authStore.userRole === 'admin' && props.user.id !== authStore.user?.id
})

const getInitials = (firstName, lastName) => {
  return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase()
}

const roleClass = (role) => {
  const classes = {
    admin: 'bg-purple-100 text-purple-700',
    user: 'bg-blue-100 text-blue-700',
    viewer: 'bg-gray-100 text-gray-700'
  }
  return classes[role] || 'bg-gray-100 text-gray-700'
}

const roleLabel = (role) => {
  const labels = {
    admin: 'Admin',
    user: 'Usuario',
    viewer: 'Visor'
  }
  return labels[role] || role
}
</script>