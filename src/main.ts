import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import vuetify from './plugins/vuetify'
import { useAuthStore } from '@/stores/auth'

async function bootstrap() {
  const app = createApp(App)
  const pinia = createPinia()
  app.use(pinia)
  app.use(router)
  app.use(vuetify)

  // Hidratar sesión ANTES de router.isReady (opcional, puedes hacerlo después)
  const auth = useAuthStore()
  // No bloquear si no quieres: podrías no await y dejar que el guard se encargue
  await auth.hydrate()

  // Esperar a que el router procese guards
  await router.isReady()

  app.mount('#app')
}

bootstrap()