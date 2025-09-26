import { defineStore } from 'pinia'
import { login as apiLogin, logout as apiLogout, fetchAuthenticatedUser, register as apiRegister } from '@/services/api'

interface User {
  id: number
  nombre: string
  email: string
  rol: string
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null as User | null,
    loading: false,
    initialized: false
  }),
  getters: {
    isAuthenticated: (s) => !!s.user
  },
  actions: {
    async hydrate() {
      if (this.initialized) return
      this.initialized = true
      this.loading = true
      try {
        this.user = await fetchAuthenticatedUser()
      } catch {
        this.user = null
      } finally {
        this.loading = false
      }
    },
    async login(email: string, password: string) {
      this.loading = true
      try {
        this.user = await apiLogin(email, password)
      } finally {
        this.loading = false
      }
    },
    async register(nombre: string, email: string, password: string) {
      this.loading = true
      try {
        this.user = await apiRegister({ nombre, email, password })
      } finally {
        this.loading = false
      }
    },
    async logout() {
      await apiLogout()
      this.user = null
    }
  }
})