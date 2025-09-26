<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8" lg="6">
        <v-card>
          <v-card-title class="text-h5 text-center pa-4">
            {{ isEdit ? 'Editar Usuario' : 'Agregar Usuario' }}
          </v-card-title>

          <v-card-text>
            <v-form ref="form" v-model="valid" @submit.prevent="submitForm">
              <v-text-field
                v-model="formData.nombre"
                label="Nombre completo"
                :rules="nombreRules"
                required
                class="mb-3"
              />
              <v-text-field
                v-model="formData.email"
                label="Correo electrónico"
                type="email"
                :rules="emailRules"
                required
                class="mb-3"
              />
              <v-text-field
                v-model="formData.password"
                label="Contraseña"
                type="password"
                :rules="passwordRules"
                :required="!isEdit"
                class="mb-3"
              />
              <v-select
                v-model="formData.rol"
                label="Rol"
                :items="roles"
                :rules="rolRules"
                required
                class="mb-3"
              />

              <v-alert
                v-if="errorMessage"
                type="error"
                class="mb-3"
                closable
                @click:close="errorMessage = ''"
              >
                {{ errorMessage }}
              </v-alert>

              <v-alert
                v-if="successMessage"
                type="success"
                class="mb-3"
                closable
                @click:close="successMessage = ''"
              >
                {{ successMessage }}
              </v-alert>
            </v-form>
          </v-card-text>

          <v-card-actions class="pa-4">
            <v-spacer />
            <v-btn color="grey" variant="text" @click="goBack">
              Cancelar
            </v-btn>
            <v-btn color="primary" :loading="loading" :disabled="!valid" @click="submitForm">
              {{ isEdit ? 'Actualizar' : 'Crear' }} Usuario
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { userService } from '@/services/api'

type Rol = 'admin' | 'usuario'
type FormData = {
  id?: number
  nombre: string
  email: string
  password?: string
  rol: Rol
}

const router = useRouter()
const route = useRoute()

const loading = ref(false)
const valid = ref(false)
const form = ref<any>(null)

const roles: Rol[] = ['admin', 'usuario']
const formData = ref<FormData>({ nombre: '', email: '', password: '', rol: 'usuario' })
const errorMessage = ref('')
const successMessage = ref('')

const isEdit = computed(() => !!route.params.id)

const nombreRules = [
  (v: string) => !!v || 'El nombre es obligatorio',
  (v: string) => (v && v.length <= 150) || 'Máximo 150 caracteres',
]
const emailRules = [
  (v: string) => !!v || 'El correo es obligatorio',
  (v: string) => /.+@.+\..+/.test(v) || 'Correo inválido',
]
const passwordRules = [
  (v: string) => (isEdit.value ? true : !!v) || 'La contraseña es obligatoria',
  (v: string) => (isEdit.value && !v) || (v && v.length >= 6) || 'Mínimo 6 caracteres',
]
const rolRules = [
  (v: Rol) => !!v || 'El rol es obligatorio',
  (v: Rol) => roles.includes(v) || 'Rol inválido',
]

onMounted(() => {
  if (isEdit.value) loadUser()
})

const loadUser = async () => {
  try {
    loading.value = true
    const res = await userService.get(Number(route.params.id))
    // Tu API de show responde { data: usuario, status: true }
    const u = (res.data?.data ?? res.data) as any
    formData.value = {
      id: u.id,
      nombre: u.nombre,
      email: u.email,
      rol: u.rol as Rol,
    }
  } catch (error: any) {
    errorMessage.value =
      'Error al cargar el usuario: ' + (error.response?.data?.message || error.message)
  } finally {
    loading.value = false
  }
}

const submitForm = async () => {
  const validation = await form.value?.validate?.()
  if (validation && validation.valid === false) return

  try {
    loading.value = true
    errorMessage.value = ''
    successMessage.value = ''

    const payload: any = {
      nombre: formData.value.nombre,
      email: formData.value.email,
      rol: formData.value.rol,
    }
    // En creación es obligatoria; en edición solo si la cambian
    if (!isEdit.value || formData.value.password) {
      payload.password = formData.value.password
    }

    if (isEdit.value) {
      await userService.update(Number(route.params.id), payload)
      successMessage.value = 'Usuario actualizado correctamente'
    } else {
      await userService.create(payload)
      successMessage.value = 'Usuario creado correctamente'
      formData.value = { nombre: '', email: '', password: '', rol: 'usuario' }
      form.value?.resetValidation?.()
    }

    setTimeout(() => router.push('/usuarios'), 900)
  } catch (error: any) {
    errorMessage.value = 'Error: ' + (error.response?.data?.message || error.message)
  } finally {
    loading.value = false
  }
}

const goBack = () => router.push('/usuarios')
</script>