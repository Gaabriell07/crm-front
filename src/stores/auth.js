// crm-frontend/src/stores/auth.js
import { defineStore } from 'pinia'
import api from '@/services/api'
import router from '@/router'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: JSON.parse(localStorage.getItem('user')) || null,
    token: localStorage.getItem('token') || null,
    company: JSON.parse(localStorage.getItem('company')) || null,
    loading: false,
    error: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
    userRole: (state) => state.user?.role,
    userName: (state) => state.user ? `${state.user.firstName} ${state.user.lastName}` : '',
    companyName: (state) => state.company?.name || '',
  },

  actions: {
    async login(email, password) {
      this.loading = true
      this.error = null

      try {
        const response = await api.post('/auth/login', { email, password })
        
        this.token = response.data.access_token
        this.user = response.data.user
        this.company = response.data.company

        // Guardar en localStorage
        localStorage.setItem('token', this.token)
        localStorage.setItem('user', JSON.stringify(this.user))
        localStorage.setItem('company', JSON.stringify(this.company))

        router.push('/')
        return true
      } catch (error) {
        this.error = error.response?.data?.message || 'Error al iniciar sesión'
        return false
      } finally {
        this.loading = false
      }
    },

    async register(data) {
      this.loading = true
      this.error = null

      try {
        const response = await api.post('/auth/register', data)
        
        this.token = response.data.access_token
        this.user = response.data.user
        this.company = response.data.company

        // Guardar en localStorage
        localStorage.setItem('token', this.token)
        localStorage.setItem('user', JSON.stringify(this.user))
        localStorage.setItem('company', JSON.stringify(this.company))

        router.push('/')
        return true
      } catch (error) {
        this.error = error.response?.data?.message || 'Error al registrarse'
        return false
      } finally {
        this.loading = false
      }
    },

    async fetchProfile() {
      try {
        const response = await api.get('/auth/profile')
        this.user = response.data.user
        this.company = response.data.company
        
        localStorage.setItem('user', JSON.stringify(this.user))
        localStorage.setItem('company', JSON.stringify(this.company))
      } catch (error) {
        this.logout()
      }
    },

    logout() {
      this.user = null
      this.token = null
      this.company = null
      
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      localStorage.removeItem('company')
      
      router.push('/login')
    },
  },
})