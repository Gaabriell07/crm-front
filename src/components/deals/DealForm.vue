<!-- crm-frontend/src/components/deals/DealForm.vue -->
<template>
  <form @submit.prevent="handleSubmit" class="space-y-4">
    <!-- Título -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Título del Deal <span class="text-red-500">*</span>
      </label>
      <input
        v-model="form.title"
        type="text"
        required
        class="input-field"
        placeholder="Ej: Venta de software CRM"
      />
    </div>

    <!-- Cliente -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Cliente
      </label>
      <select v-model="form.customerId" class="input-field">
        <option value="">Sin cliente asignado</option>
        <option v-for="customer in customers" :key="customer.id" :value="customer.id">
          {{ customer.name }}
        </option>
      </select>
    </div>

    <!-- Monto y Probabilidad -->
    <div class="grid grid-cols-2 gap-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Monto ($)
        </label>
        <input
          v-model.number="form.amount"
          type="number"
          step="0.01"
          min="0"
          class="input-field"
          placeholder="0.00"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Probabilidad (%)
        </label>
        <input
          v-model.number="form.probability"
          type="number"
          min="0"
          max="100"
          class="input-field"
          placeholder="50"
        />
      </div>
    </div>

    <!-- Etapa -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Etapa
      </label>
      <select v-model="form.stage" class="input-field">
        <option value="lead">Lead</option>
        <option value="proposal">Propuesta</option>
        <option value="negotiation">Negociación</option>
        <option value="won">Ganado</option>
        <option value="lost">Perdido</option>
      </select>
    </div>

    <!-- Fecha Estimada de Cierre -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Fecha Estimada de Cierre
      </label>
      <input
        v-model="form.expectedCloseDate"
        type="date"
        class="input-field"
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
        placeholder="Detalles del deal..."
      ></textarea>
    </div>

    <!-- Notas -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-2">
        Notas
      </label>
      <textarea
        v-model="form.notes"
        rows="2"
        class="input-field"
        placeholder="Notas adicionales..."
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
        <span v-else>{{ isEdit ? 'Actualizar' : 'Crear Deal' }}</span>
      </button>
    </div>
  </form>
</template>

<script setup>
import { reactive, watch, onMounted, ref } from 'vue'
import api from '@/services/api'

const props = defineProps({
  deal: {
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
const isEdit = !!props.deal

const form = reactive({
  title: '',
  customerId: '',
  amount: 0,
  probability: 50,
  stage: 'lead',
  expectedCloseDate: '',
  description: '',
  notes: ''
})

const fetchCustomers = async () => {
  try {
    const response = await api.get('/customers')
    customers.value = response.data.data || response.data
  } catch (error) {
    console.error('Error al cargar clientes:', error)
  }
}

watch(() => props.deal, (deal) => {
  if (deal) {
    form.title = deal.title || ''
    form.customerId = deal.customerId || ''
    form.amount = deal.amount || 0
    form.probability = deal.probability || 50
    form.stage = deal.stage || 'lead'
    form.expectedCloseDate = deal.expectedCloseDate || ''
    form.description = deal.description || ''
    form.notes = deal.notes || ''
  }
}, { immediate: true })

const handleSubmit = () => {
  // Convertir customerId vacío a null
  const data = { ...form }
  if (!data.customerId) {
    data.customerId = null
  }
  
  emit('submit', data)
}

onMounted(() => {
  fetchCustomers()
})
</script>