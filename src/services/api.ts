import axios from 'axios'
import { de } from 'vuetify/locale'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  withCredentials: true,
  xsrfHeaderName: 'X-XSRF-TOKEN',
  xsrfCookieName: 'XSRF-TOKEN',
})

api.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest'
api.defaults.headers.common['Accept'] = 'application/json'


api.interceptors.response.use(
  r => r,
  err => {
    if (err.response?.status === 401) {
      // Puedes emitir evento o manejar global
    }
    return Promise.reject(err)
  }
)

export async function getCsrfCookie() {
  await api.get('/sanctum/csrf-cookie')
}

export async function login(email: string, password: string) {
  await getCsrfCookie()
  const { data } = await api.post('/api/login', { email, password })
  return data.usuario
}

export async function register(payload: { nombre: string; email: string; password: string }) {
  await getCsrfCookie()
  const { data } = await api.post('/api/register', payload)
  return data.usuario
}

export async function fetchAuthenticatedUser() {
  const { data } = await api.get('/api/user')
  return data
}

export async function logout() {
  await api.post('/api/logout')
}

// Usuarios
export const userService = {
  list: () => api.get('/api/listUsers'), // Tu endpoint público actual
  get: (id: number) => api.get(`/api/usuarios/getUser/${id}`),
  create: (u: any) => api.post('/api/usuarios/addUser', u),
  update: (id: number, u: any) => api.put(`/api/usuarios/updateUser/${id}`, u),
  delete: (id: number) => api.delete(`/api/usuarios/deleteUser/${id}`)
}

// Tareas
export const tareaService = {
  list: () => api.get('/api/tareas'),
  get: (id: number) => api.get(`/api/tareas/${id}`),
  create: (t: any) => api.post('/api/tareas', t),
  update: (id: number, t: any) => api.put(`/api/tareas/${id}`, t),
  delete: (id: number) => api.delete(`/api/tareas/${id}`),
  usersForSelect: () => api.get('/api/tareas/usuarios'),
  downloadPendingReport: () => api.get('/api/tareas/report-pendientes', { responseType: 'blob' })
}

export default api