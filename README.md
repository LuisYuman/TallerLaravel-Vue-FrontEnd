🌐 Sistema de Administración de Usuarios - Vue 3 + Vuetify

Aplicación Frontend desarrollada con Vue.js 3, Vuetify 3 y TypeScript para la gestión de usuarios, con integración a un backend en Laravel.

⚡ Funcionalidades principales

🔑 Inicio de sesión y cierre de sesión mediante JWT

👥 Gestión de usuarios (crear, listar, editar, eliminar)

🔎 Búsqueda y filtros dinámicos

👑 Manejo de roles (Administrador y Usuario)

📱 Interfaz responsive basada en Material Design

🎨 Diseño moderno e intuitivo con Vuetify

🛡️ Seguridad mediante tokens

🧰 Tecnologías

Vue.js 3 – Framework principal

Vuetify 3 – UI con Material Design

TypeScript – Tipado estático

Vue Router – Sistema de rutas

Axios – Cliente HTTP

Vite – Herramienta de desarrollo y build

⚙️ Instalación
Requisitos previos

Node.js 16 o superior

npm o yarn

Pasos

Clonar el proyecto

git clone https://github.com/LuisYuman/TallerLaravel-Vue-FrontEnd.git
cd Formularios_Vue/Frontend


Instalar dependencias

npm install


Configurar entorno
Crear un archivo .env en la carpeta Frontend:

VITE_API_URL=http://127.0.0.1:8000/api


Ejecutar backend (Laravel)

cd ../Backend
php artisan serve


Levantar el frontend

npm run dev


Abrir en el navegador: http://localhost:5173

📂 Estructura del proyecto
src/
├── assets/           # Archivos estáticos
├── components/       # Componentes reutilizables
├── views/            # Vistas principales
│   ├── HomeView.vue
│   ├── LoginView.vue
│   ├── UserForm.vue
│   └── UsersList.vue
├── services/         # Lógica de consumo de API
│   └── api.ts
├── router/           # Definición de rutas
└── plugins/          # Plugins adicionales

🔌 Endpoints consumidos

POST /api/login → Autenticación

POST /api/register → Registro de usuarios

GET /api/usuarios/listUsers → Listar usuarios

POST /api/usuarios/addUser → Crear usuario

GET /api/usuarios/getUser/{id} → Ver usuario

PUT /api/usuarios/updateUser/{id} → Actualizar usuario

DELETE /api/usuarios/deleteUser/{id} → Eliminar usuario

👤 Roles disponibles

Administrador → puede crear, editar, buscar y gestionar usuarios

Usuario → solo puede consultar y buscar en la lista

🎯 Funcionalidades por rol

🔹 Admin

Alta de usuarios

Edición de datos

Búsqueda avanzada

Gestión de roles

Listado completo

🔹 Usuario

Visualización de lista

Búsqueda básica

Logout

📜 Scripts
# Entorno de desarrollo
npm run dev

# Build de producción
npm run build

# Vista previa del build
npm run preview

📖 Contribución

Haz un fork del repositorio

Crea tu rama (git checkout -b feature/NuevaFuncionalidad)

Realiza tus cambios y haz commit (git commit -m "Agrega nueva funcionalidad")

Haz push a tu rama (git push origin feature/NuevaFuncionalidad)

Abre un Pull Request

