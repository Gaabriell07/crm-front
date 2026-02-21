<!-- crm-frontend/src/views/auth/RegisterView.vue -->
<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-purple-600 py-12">
    <div class="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-2xl">
      <!-- Header -->
      <div class="text-center mb-8">
        <h1 class="text-3xl font-bold text-gray-800">Crear Cuenta</h1>
        <p class="text-gray-600 mt-2">Registra tu empresa y empieza gratis</p>
      </div>

      <!-- Error Message -->
      <div v-if="authStore.error" class="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
        {{ authStore.error }}
      </div>

      <!-- Register Form -->
      <form @submit.prevent="handleRegister" class="space-y-4">
        <!-- Company Info -->
        <div class="grid grid-cols-2 gap-4">
          <div class="col-span-2">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Nombre de la Empresa
            </label>
            <input
              v-model="form.companyName"
              type="text"
              required
              class="input-field"
              placeholder="Mi Empresa S.A."
            />
          </div>

          <div class="col-span-2">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Slug de la Empresa
            </label>
            <input
              v-model="form.companySlug"
              type="text"
              required
              class="input-field"
              placeholder="mi-empresa"
              pattern="[a-z0-9-]+"
            />
            <p class="text-xs text-gray-500 mt-1">Solo minúsculas, números y guiones</p>
          </div>
        </div>

        <!-- User Info -->
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Nombre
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
              Apellido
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

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Email
          </label>
          <input
            v-model="form.email"
            type="email"
            required
            class="input-field"
            placeholder="tu@email.com"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Contraseña
          </label>
          <input
            v-model="form.password"
            type="password"
            required
            minlength="6"
            class="input-field"
            placeholder="Mínimo 6 caracteres"
          />
        </div>

        <button
          type="submit"
          :disabled="authStore.loading"
          class="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="authStore.loading">Creando cuenta...</span>
          <span v-else">Crear Cuenta</span>
        </button>
      </form>

      <!-- Login Link -->
      <div class="mt-6 text-center">
        <p class="text-gray-600">
          ¿Ya tienes cuenta?
          <router-link to="/login" class="text-blue-600 hover:underline font-medium">
            Inicia sesión
          </router-link>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useAuthStore } from '@/stores/auth'

const authStore = useAuthStore()

const form = reactive({
  companyName: '',
  companySlug: '',
  email: '',
  password: '',
  firstName: '',
  lastName: '',
})

const handleRegister = async () => {
  await authStore.register(form)
}
</script>