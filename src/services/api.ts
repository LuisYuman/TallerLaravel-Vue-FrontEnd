import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api',
})

api.interceptors.request.use((config) => {
  // rutas que no deben llevar token
  const noAuthEndpoints = ['/login', '/register']

  if (!noAuthEndpoints.includes(config.url || '')) {
    const token = localStorage.getItem('token')
    if (token) config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// Funciones específicas para usuarios
export const userService = {
  // Obtener lista de usuarios
  getUsers: () => api.get('/usuarios/listUsers'),
  
  // Obtener un usuario por ID
  getUser: (id: number) => api.get(`/usuarios/${id}`),
  
  // Crear nuevo usuario
  createUser: (userData: {
    nombre: string
    email: string
    password: string
    rol: 'admin' | 'usuario'
  }) => api.post('/usuarios', userData),
  
  // Actualizar usuario
  updateUser: (id: number, userData: {
    nombre: string
    email: string
    password?: string
    rol: 'admin' | 'usuario'
  }) => api.put(`/usuarios/${id}`, userData),
  
  // Eliminar usuario
  deleteUser: (id: number) => api.delete(`/usuarios/${id}`)
}

export default api
