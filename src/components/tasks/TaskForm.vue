<!-- crm-frontend/src/components/tasks/TaskForm.vue -->
<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <!-- Título -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Título <span class="text-red-500">*</span>
      </label>
      <input
        v-model="form.title"
        type="text"
        required
        class="input-field"
        placeholder="Ej: Llamar al cliente"
      />
    </div>

    <!-- Descripción -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Descripción
      </label>
      <textarea
        v-model="form.description"
        rows="3"
        class="input-field"
        placeholder="Detalles de la tarea..."
      ></textarea>
    </div>

    <!-- Estado y Prioridad -->
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Estado
        </label>
        <select v-model="form.status" class="input-field">
          <option value="pending">Pendiente</option>
          <option value="in_progress">En Progreso</option>
          <option value="completed">Completada</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Prioridad
        </label>
        <select v-model="form.priority" class="input-field">
          <option value="low">Baja</option>
          <option value="medium">Media</option>
          <option value="high">Alta</option>
        </select>
      </div>
    </div>

    <!-- Fecha de Vencimiento -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Fecha de Vencimiento
      </label>
      <input
        v-model="form.dueDate"
        type="datetime-local"
        class="input-field"
      />
    </div>

    <!-- Cliente -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Cliente (opcional)
      </label>
      <select v-model="form.customerId" class="input-field">
        <option value="">Sin cliente</option>
        <option v-for="customer in customers" :key="customer.id" :value="customer.id">
          {{ customer.name }}
        </option>
      </select>
    </div>

    <!-- Deal -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Deal (opcional)
      </label>
      <select v-model="form.dealId" class="input-field">
        <option value="">Sin deal</option>
        <option v-for="deal in deals" :key="deal.id" :value="deal.id">
          {{ deal.title }}
        </option>
      </select>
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
        <span v-else>{{ isEdit ? 'Actualizar' : 'Crear Tarea' }}</span>
      </button>
    </div>
  </form>
</template>

<script setup>
import { reactive, watch, onMounted, ref } from 'vue'
import api from '@/services/api'

const props = defineProps({
  task: {
    type: Object,
    default: null
  },
  loading: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['submit', 'cancel'])

const customers = ref([])
const deals = ref([])
const isEdit = !!props.task

const form = reactive({
  title: '',
  description: '',
  status: 'pending',
  priority: 'medium',
  dueDate: '',
  customerId: '',
  dealId: ''
})

const fetchCustomers = async () => {
  try {
    const response = await api.get('/customers')
    customers.value = response.data.data || response.data
  } catch (error) {
    console.error('Error al cargar clientes:', error)
  }
}

const fetchDeals = async () => {
  try {
    const response = await api.get('/deals')
    deals.value = response.data
  } catch (error) {
    console.error('Error al cargar deals:', error)
  }
}

watch(() => props.task, (task) => {
  if (task) {
    form.title = task.title || ''
    form.description = task.description || ''
    form.status = task.status || 'pending'
    form.priority = task.priority || 'medium'
    form.dueDate = task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 16) : ''
    form.customerId = task.customerId || ''
    form.dealId = task.dealId || ''
  }
}, { immediate: true })

const handleSubmit = () => {
  const data = { ...form }
  
  // Convertir vacíos a null
  if (!data.customerId) data.customerId = null
  if (!data.dealId) data.dealId = null
  if (!data.dueDate) data.dueDate = null
  
  emit('submit', data)
}

onMounted(() => {
  fetchCustomers()
  fetchDeals()
})
</script>