<!-- crm-frontend/src/components/users/UserForm.vue -->
<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <!-- Nombre y Apellido -->
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Nombre <span class="text-red-500">*</span>
        </label>
        <input
          v-model="form.firstName"
          type="text"
          required
          class="input-field"
          placeholder="Juan"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Apellido <span class="text-red-500">*</span>
        </label>
        <input
          v-model="form.lastName"
          type="text"
          required
          class="input-field"
          placeholder="Pérez"
        />
      </div>
    </div>

    <!-- Email -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Email <span class="text-red-500">*</span>
      </label>
      <input
        v-model="form.email"
        type="email"
        required
        class="input-field"
        placeholder="usuario@email.com"
      />
    </div>

    <!-- Contraseña (solo al crear) -->
    <div v-if="!isEdit">
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Contraseña <span class="text-red-500">*</span>
      </label>
      <input
        v-model="form.password"
        type="password"
        :required="!isEdit"
        minlength="6"
        class="input-field"
        placeholder="Mínimo 6 caracteres"
      />
    </div>

    <!-- Cambiar Contraseña (al editar) -->
    <div v-else>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Nueva Contraseña (dejar vacío para mantener la actual)
      </label>
      <input
        v-model="form.password"
        type="password"
        minlength="6"
        class="input-field"
        placeholder="Mínimo 6 caracteres"
      />
    </div>

    <!-- Rol -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Rol <span class="text-red-500">*</span>
      </label>
      <select v-model="form.role" required class="input-field">
        <option value="admin">Admin (acceso completo)</option>
        <option value="user">Usuario (puede editar)</option>
        <option value="viewer">Visor (solo lectura)</option>
      </select>
      <p class="text-xs text-gray-500 mt-1">
        <strong>Admin:</strong> Acceso completo. 
        <strong>Usuario:</strong> Puede ver y editar. 
        <strong>Visor:</strong> Solo puede ver.
      </p>
    </div>

    <!-- Botones -->
    <div class="flex justify-end space-x-3 pt-4">
      <button
        type="button"
        @click="$emit('cancel')"
        class="btn-secondary"
      >
        Cancelar
      </button>
      <button
        type="submit"
        :disabled="loading"
        class="btn-primary disabled:opacity-50"
      >
        <span v-if="loading">Guardando...</span>
        <span v-else>{{ isEdit ? 'Actualizar Usuario' : 'Crear Usuario' }}</span>
      </button>
    </div>
  </form>
</template>

<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  user: {
    type: Object,
    default: null
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['submit', 'cancel'])

const isEdit = !!props.user

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  password: '',
  role: 'user'
})

watch(() => props.user, (user) => {
  if (user) {
    form.firstName = user.firstName || ''
    form.lastName = user.lastName || ''
    form.email = user.email || ''
    form.password = ''
    form.role = user.role || 'user'
  }
}, { immediate: true })

const handleSubmit = () => {
  const data = { ...form }
  
  // Si estamos editando y no se cambió la contraseña, no enviarla
  if (isEdit && !data.password) {
    delete data.password
  }
  
  emit('submit', data)
}
</script>