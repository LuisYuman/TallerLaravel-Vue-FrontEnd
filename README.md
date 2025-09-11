# 🚀 Sistema de Gestión de Usuarios - Vue.js + Vuetify

Un sistema completo de gestión de usuarios desarrollado con Vue.js 3, Vuetify 3, TypeScript y Axios.

## ✨ Características

- 🔐 **Autenticación de usuarios** con login/logout
- 👥 **Gestión de usuarios** (crear, listar, editar)
- 🔍 **Búsqueda y filtrado** de usuarios
- 👑 **Control de roles** (Admin/Usuario)
- 📱 **Diseño responsive** con Vuetify
- 🎨 **Interfaz moderna** y fácil de usar
- 🔒 **Seguridad** con tokens JWT

## 🛠️ Tecnologías Utilizadas

- **Vue.js 3** - Framework JavaScript
- **Vuetify 3** - Framework de componentes Material Design
- **TypeScript** - Tipado estático
- **Vue Router** - Enrutamiento
- **Axios** - Cliente HTTP
- **Vite** - Herramienta de construcción

## 🚀 Instalación y Configuración

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**
```bash
git clone https://github.com/Aisaac2205/Formularios_Vue.git
cd Formularios_Vue/Frontend
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar variables de entorno**
Crear un archivo `.env` en la carpeta Frontend:
```env
VITE_API_URL=http://127.0.0.1:8000/api
```

4. **Asegurarse de que el Backend esté ejecutándose**
```bash
# En otra terminal, desde la carpeta Backend
cd ../Backend
php artisan serve
```

5. **Ejecutar el Frontend en modo desarrollo**
```bash
npm run dev
```

6. **Abrir en el navegador**
Navegar a `http://localhost:5173`

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
├── views/              # Vistas principales
│   ├── HomeView.vue    # Dashboard principal
│   ├── LoginView.vue   # Página de login
│   ├── UserForm.vue    # Formulario de usuarios
│   └── UsersList.vue   # Lista de usuarios
├── services/           # Servicios API
│   └── api.ts         # Configuración de Axios
├── router/             # Configuración de rutas
├── plugins/            # Plugins de Vue
└── assets/            # Recursos estáticos
```

## 🔌 Endpoints de la API

El proyecto consume los siguientes endpoints del Backend Laravel:

- `POST /api/login` - Autenticación
- `POST /api/register` - Registro de usuarios
- `GET /api/usuarios/listUsers` - Listar usuarios
- `POST /api/usuarios/addUser` - Crear usuario
- `GET /api/usuarios/getUser/{id}` - Obtener usuario específico
- `PUT /api/usuarios/updateUser/{id}` - Actualizar usuario
- `DELETE /api/usuarios/deleteUser/{id}` - Eliminar usuario

## 👤 Roles y Permisos

- **Administrador**: Puede crear, editar y gestionar todos los usuarios
- **Usuario**: Solo puede ver la lista de usuarios

## 🎯 Funcionalidades

### Para Administradores
- ✅ Crear nuevos usuarios
- ✅ Ver lista completa de usuarios
- ✅ Buscar usuarios por nombre, email o rol
- ✅ Editar información de usuarios
- ✅ Gestionar roles de usuarios

### Para Usuarios
- ✅ Ver lista de usuarios
- ✅ Buscar usuarios
- ✅ Cerrar sesión

## 🚀 Scripts Disponibles

```bash
# Desarrollo
npm run dev

# Construcción para producción
npm run build

# Vista previa de la construcción
npm run preview
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍💻 Autor

**Isaac Flores**
- GitHub: [@Aisaac2205](https://github.com/Aisaac2205)
- Email: isaac.flores.dev@gmail.com



---
