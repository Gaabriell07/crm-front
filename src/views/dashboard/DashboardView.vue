<template>
  <div class="flex min-h-screen bg-gray-50">
    <SidebarNav />

    <main class="flex-1 overflow-auto p-8">
      <div class="mb-8">
        <h2 class="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p class="text-gray-600 mt-1">Bienvenido, {{ authStore.userName }}</p>
      </div>

      <div v-if="loading" class="text-center py-12">
        <p class="text-gray-500">Cargando estadísticas...</p>
      </div>

      <div v-else>
        <h3 class="text-xl font-bold text-gray-900 mb-4">Clientes</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div class="card hover:shadow-lg transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium">Total Clientes</p>
                <p class="text-3xl font-bold text-gray-900 mt-2">{{ stats.total }}</p>
              </div>
              <div class="bg-blue-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div class="card hover:shadow-lg transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium">Prospectos</p>
                <p class="text-3xl font-bold text-blue-600 mt-2">{{ stats.byStatus.prospects }}</p>
              </div>
              <div class="bg-blue-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div class="card hover:shadow-lg transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium">Clientes Activos</p>
                <p class="text-3xl font-bold text-green-600 mt-2">{{ stats.byStatus.active }}</p>
              </div>
              <div class="bg-green-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              </div>
            </div>
          </div>

          <div class="card hover:shadow-lg transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium">Inactivos</p>
                <p class="text-3xl font-bold text-gray-600 mt-2">{{ stats.byStatus.inactive }}</p>
              </div>
              <div class="bg-gray-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <h3 class="text-xl font-bold text-gray-900 mb-4">Tareas</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div class="card hover:shadow-lg transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium">Total Tareas</p>
                <p class="text-3xl font-bold text-gray-900 mt-2">{{ taskStats.total }}</p>
              </div>
              <div class="bg-purple-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
            </div>
          </div>

          <div class="card hover:shadow-lg transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium">Pendientes</p>
                <p class="text-3xl font-bold text-yellow-600 mt-2">{{ taskStats.pending }}</p>
              </div>
              <div class="bg-yellow-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div class="card hover:shadow-lg transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium">Vencidas</p>
                <p class="text-3xl font-bold text-red-600 mt-2">{{ taskStats.overdue }}</p>
              </div>
              <div class="bg-red-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>

          <div class="card hover:shadow-lg transition-shadow">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-gray-500 text-sm font-medium">Completadas</p>
                <p class="text-3xl font-bold text-green-600 mt-2">{{ taskStats.completionRate }}%</p>
              </div>
              <div class="bg-green-100 p-3 rounded-full">
                <svg class="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <div class="card">
            <h3 class="text-lg font-semibold mb-4">Clientes por Mes</h3>
            <div class="h-64">
              <BarChart v-if="monthlyChartData" :data="monthlyChartData" />
            </div>
          </div>

          <div class="card">
            <h3 class="text-lg font-semibold mb-4">Clientes por Estado</h3>
            <div class="h-64">
              <DoughnutChart v-if="statusChartData" :data="statusChartData" />
            </div>
          </div>
        </div>

        <div class="card">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-lg font-semibold">Clientes Recientes</h3>
            <router-link to="/customers" class="text-blue-600 hover:underline text-sm">
              Ver todos →
            </router-link>
          </div>

          <div v-if="stats.recent && stats.recent.length > 0" class="space-y-3">
            <div
              v-for="customer in stats.recent"
              :key="customer.id"
              class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
              @click="goToCustomer(customer.id)"
            >
              <div class="flex items-center space-x-3">
                <div class="bg-blue-100 p-2 rounded-full">
                  <svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <div>
                  <p class="font-medium text-gray-900">{{ customer.name }}</p>
                  <p class="text-sm text-gray-600">{{ customer.email || 'Sin email' }}</p>
                </div>
              </div>
              <div class="flex items-center space-x-3">
                <span :class="statusClass(customer.status)" class="px-2 py-1 text-xs rounded-full">
                  {{ statusLabel(customer.status) }}
                </span>
                <span class="text-xs text-gray-500">{{ formatDate(customer.createdAt) }}</span>
              </div>
            </div>
          </div>

          <div v-else class="text-center py-8 text-gray-500">
            No hay clientes registrados aún
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <router-link to="/customers" class="card hover:shadow-lg transition-shadow cursor-pointer">
            <div class="flex items-center space-x-4">
              <div class="bg-blue-100 p-3 rounded-full">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div>
                <p class="font-semibold text-gray-900">Ver Clientes</p>
                <p class="text-sm text-gray-600">Gestionar todos los clientes</p>
              </div>
            </div>
          </router-link>

          <router-link to="/deals" class="card hover:shadow-lg transition-shadow cursor-pointer">
            <div class="flex items-center space-x-4">
              <div class="bg-green-100 p-3 rounded-full">
                <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <p class="font-semibold text-gray-900">Ver Deals</p>
                <p class="text-sm text-gray-600">Pipeline de ventas</p>
              </div>
            </div>
          </router-link>

          <router-link to="/tasks" class="card hover:shadow-lg transition-shadow cursor-pointer">
            <div class="flex items-center space-x-4">
              <div class="bg-purple-100 p-3 rounded-full">
                <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <div>
                <p class="font-semibold text-gray-900">Ver Tareas</p>
                <p class="text-sm text-gray-600">Gestionar tareas pendientes</p>
              </div>
            </div>
          </router-link>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import api from '@/services/api'
import BarChart from './BarChart.vue'
import DoughnutChart from './DoughnutChart.vue'
import SidebarNav from '@/components/layout/SidebarNav.vue'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const stats = ref({
  total: 0,
  byStatus: {
    active: 0,
    prospects: 0,
    clients: 0,
    inactive: 0,
  },
  recent: [],
  byMonth: [],
})
const dealStats = ref({
  total: 0,
  byStage: {},
  totalValue: 0,
  wonValue: 0,
  conversionRate: 0,
})
const taskStats = ref({
  total: 0,
  pending: 0,
  inProgress: 0,
  completed: 0,
  overdue: 0,
  dueToday: 0,
  completionRate: 0,
})

const monthlyChartData = computed(() => {
  if (!stats.value.byMonth || stats.value.byMonth.length === 0) return null

  const months = stats.value.byMonth.map(item => {
    const [year, month] = item.month.split('-')
    const date = new Date(year, parseInt(month) - 1)
    return date.toLocaleDateString('es-ES', { month: 'short', year: 'numeric' })
  })

  const counts = stats.value.byMonth.map(item => parseInt(item.count))

  return {
    labels: months,
    datasets: [{
      label: 'Clientes',
      data: counts,
      backgroundColor: '#3B82F6',
      borderColor: '#2563EB',
      borderWidth: 1,
    }]
  }
})

const statusChartData = computed(() => {
  return {
    labels: ['Prospectos', 'Activos', 'Inactivos'],
    datasets: [{
      data: [
        stats.value.byStatus.prospects,
        stats.value.byStatus.active,
        stats.value.byStatus.inactive,
      ],
      backgroundColor: ['#3B82F6', '#10B981', '#6B7280'],
    }]
  }
})

const fetchStats = async () => {
  loading.value = true
  try {
    const response = await api.get('/customers/stats')
    stats.value = response.data
  } catch (error) {
    console.error('Error al cargar estadísticas:', error)
  } finally {
    loading.value = false
  }
}

const fetchDealStats = async () => {
  try {
    const response = await api.get('/deals/stats')
    dealStats.value = response.data
  } catch (error) {
    console.error('Error al cargar estadísticas de deals:', error)
  }
}

const fetchTaskStats = async () => {
  try {
    const response = await api.get('/tasks/stats')
    taskStats.value = response.data
  } catch (error) {
    console.error('Error al cargar estadísticas de tareas:', error)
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

const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString('es-PE', {
    day: 'numeric',
    month: 'short'
  })
}

onMounted(() => {
  fetchStats()
  fetchDealStats()
  fetchTaskStats()
})
</script>