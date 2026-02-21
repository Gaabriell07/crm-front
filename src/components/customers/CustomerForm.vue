<!-- crm-frontend/src/components/customers/CustomerForm.vue -->
<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <!-- Nombre (requerido) -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Nombre <span class="text-red-500">*</span>
      </label>
      <input
        v-model="form.name"
        type="text"
        required
        class="input-field"
        placeholder="Nombre del cliente"
      />
    </div>

    <!-- Email y Teléfono -->
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Email
        </label>
        <input
          v-model="form.email"
          type="email"
          class="input-field"
          placeholder="cliente@email.com"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Teléfono
        </label>
        <input
          v-model="form.phone"
          type="tel"
          class="input-field"
          placeholder="+51 999 999 999"
        />
      </div>
    </div>

    <!-- Dirección -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Dirección
      </label>
      <input
        v-model="form.address"
        type="text"
        class="input-field"
        placeholder="Av. Principal 123"
      />
    </div>

    <!-- Ciudad y País -->
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Ciudad
        </label>
        <input
          v-model="form.city"
          type="text"
          class="input-field"
          placeholder="Lima"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          País
        </label>
        <input
          v-model="form.country"
          type="text"
          class="input-field"
          placeholder="Perú"
        />
      </div>
    </div>

    <!-- Estado -->
      <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Estado
      </label>
      <select v-model="form.status" class="input-field">
        <option value="prospect">Prospecto</option>
        <option value="client">Cliente</option>
        <option value="active">Activo</option>
        <option value="inactive">Inactivo</option>
      </select>
    </div>

    <!-- Notas -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Notas
      </label>
      <textarea
        v-model="form.notes"
        rows="3"
        class="input-field"
        placeholder="Información adicional del cliente..."
      ></textarea>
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
        <span v-else>{{ isEdit ? 'Actualizar' : 'Crear Cliente' }}</span>
      </button>
    </div>
  </form>
</template>

<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  customer: {
    type: Object,
    default: null,
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['submit', 'cancel'])

const isEdit = !!props.customer

const form = reactive({
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  country: '',
  status: 'lead',
  notes: '',
})

// Si estamos editando, llenar el formulario
watch(() => props.customer, (customer) => {
  if (customer) {
    form.name = customer.name || ''
    form.email = customer.email || ''
    form.phone = customer.phone || ''
    form.address = customer.address || ''
    form.city = customer.city || ''
    form.country = customer.country || ''
    form.status = customer.status || 'lead'
    form.notes = customer.notes || ''
  }
}, { immediate: true })

const handleSubmit = () => {
  emit('submit', { ...form })
}
</script>