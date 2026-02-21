<!-- crm-frontend/src/components/layout/SidebarNav.vue -->
<template>
  <aside class="w-64 min-h-screen bg-white shadow-lg flex flex-col flex-shrink-0">
    <!-- Logo / Empresa -->
    <div class="px-6 py-5 border-b border-gray-100">
      <h1 class="text-lg font-bold text-gray-800 truncate">{{ authStore.companyName }}</h1>
      <p class="text-xs text-gray-400 mt-0.5">CRM Sistema</p>
    </div>

    <!-- Navegación -->
    <nav class="flex-1 px-3 py-4 space-y-1">
      <router-link
        to="/"
        class="nav-link"
        :class="{ 'nav-link-active': $route.path === '/' }"
      >
        <!-- Dashboard icon -->
        <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <span>Dashboard</span>
      </router-link>

      <router-link
        to="/customers"
        class="nav-link"
        :class="{ 'nav-link-active': $route.path.startsWith('/customers') }"
      >
        <!-- Clientes icon -->
        <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
        <span>Clientes</span>
      </router-link>

      <router-link
        to="/deals"
        class="nav-link"
        :class="{ 'nav-link-active': $route.path.startsWith('/deals') }"
      >
        <!-- Deals icon -->
        <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>Deals</span>
      </router-link>

      <router-link
        to="/tasks"
        class="nav-link"
        :class="{ 'nav-link-active': $route.path.startsWith('/tasks') }"
      >
        <!-- Tareas icon -->
        <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
        <span>Tareas</span>
      </router-link>

      <router-link
        to="/users"
        class="nav-link"
        :class="{ 'nav-link-active': $route.path.startsWith('/users') }"
      >
        <!-- Usuarios icon -->
        <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        <span>Usuarios</span>
      </router-link>
    </nav>

    <!-- Footer: usuario + cerrar sesión -->
    <div class="px-4 py-4 border-t border-gray-100">
      <div class="flex items-center space-x-3 mb-3">
        <div class="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-semibold flex-shrink-0">
          {{ userInitials }}
        </div>
        <div class="min-w-0">
          <p class="text-sm font-medium text-gray-800 truncate">{{ authStore.userName }}</p>
          <p class="text-xs text-gray-400 truncate">{{ authStore.userRole }}</p>
        </div>
      </div>
      <button
        @click="authStore.logout()"
        class="w-full flex items-center justify-center space-x-2 px-3 py-2 text-sm text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        <span>Cerrar Sesión</span>
      </button>
    </div>
  </aside>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()
const $route = useRoute()

const userInitials = computed(() => {
  const name = authStore.userName || ''
  const parts = name.trim().split(' ')
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return name.substring(0, 2).toUpperCase()
})
</script>

<style scoped>
.nav-link {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.625rem 0.75rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: #4B5563;
  transition: background-color 0.15s, color 0.15s;
  text-decoration: none;
}
.nav-link:hover {
  background-color: #F3F4F6;
  color: #1D4ED8;
}
.nav-link-active {
  background-color: #EFF6FF;
  color: #1D4ED8;
  font-weight: 600;
}
</style>
