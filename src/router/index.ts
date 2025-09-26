import { createRouter, createWebHistory, RouteLocationNormalized } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/usuarios' },
    { path: '/login', name: 'login', component: () => import('@/views/LoginView.vue') },

    { path: '/usuarios', name: 'usuarios', component: () => import('@/views/HomeView.vue'), meta: { requiresAuth: true } },
    { path: '/tareas', name: 'tareas', component: () => import('@/views/TareasView.vue'), meta: { requiresAuth: true } },

    { path: '/usuarios/nuevo', name: 'usuarios-nuevo', component: () => import('@/views/UserForm.vue'), meta: { requiresAuth: true } },
    { path: '/usuarios/:id/editar', name: 'usuarios-editar', component: () => import('@/views/UserForm.vue'), props: true, meta: { requiresAuth: true } },

    { path: '/:pathMatch(.*)*', redirect: '/usuarios' },
  ],
})

let hydrating: Promise<void> | null = null

async function ensureHydrated(auth: ReturnType<typeof useAuthStore>) {
  if (auth.initialized) return
  // Evitar disparos múltiples simultáneos
  if (!hydrating) {
    hydrating = auth.hydrate().finally(() => { hydrating = null })
  }
  await hydrating
}

router.beforeEach(async (to: RouteLocationNormalized) => {
  const auth = useAuthStore()

  // Asegura que intentamos cargar la sesión una sola vez
  await ensureHydrated(auth)

  // Si la ruta es protegida y no hay sesión -> redirige a login
  if (to.meta.requiresAuth && !auth.isAuthenticated) {
    return {
      name: 'login',
      query: { redirect: to.fullPath },
    }
  }

  // Si ya está autenticado y va a /login -> redirige al destino o default
  if (to.name === 'login' && auth.isAuthenticated) {
    return { name: 'usuarios' }
  }

  return true
})

export default router