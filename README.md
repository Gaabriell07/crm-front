# CRM Frontend

Aplicación web de gestión de relaciones con clientes (CRM) desarrollada con **Vue 3**, **Vite** y **Tailwind CSS**.

## 🚀 Tecnologías

| Tecnología             | Versión     | Descripción                           |
| ---------------------- | ----------- | ------------------------------------- |
| Vue 3                  | ^3.5        | Framework principal (Composition API) |
| Vue Router             | ^5.0        | Enrutamiento SPA                      |
| Pinia                  | ^3.0        | Gestión de estado global              |
| Axios                  | ^1.13       | Cliente HTTP para consumo de API      |
| Chart.js + vue-chartjs | ^4.5 / ^5.3 | Gráficos y visualización de datos     |
| Tailwind CSS           | ^3.4        | Estilos utilitarios                   |
| Headless UI            | ^1.7        | Componentes UI accesibles             |
| Heroicons              | ^2.2        | Iconografía SVG                       |
| Vite                   | ^7.3        | Bundler y servidor de desarrollo      |

## 📁 Estructura del Proyecto

```
crm-frontend/
├── public/
├── src/
│   ├── assets/             # Estilos globales
│   ├── components/
│   │   ├── layout/         # SidebarNav y layout general
│   │   ├── ui/             # Componentes reutilizables (Modal, etc.)
│   │   ├── customers/      # Formularios y tablas de clientes
│   │   ├── deals/          # Componentes de deals/pipeline
│   │   ├── tasks/          # Componentes de tareas
│   │   └── users/          # Formularios de usuarios
│   ├── router/             # Definición de rutas
│   ├── services/           # Cliente API (Axios)
│   ├── stores/             # Stores de Pinia (auth, etc.)
│   ├── utils/              # Utilidades y helpers
│   └── views/
│       ├── auth/           # Login
│       ├── dashboard/      # Dashboard principal + gráficos
│       ├── customers/      # Listado y detalle de clientes
│       ├── deals/          # Pipeline de ventas
│       ├── tasks/          # Gestión de tareas
│       └── users/          # Administración de usuarios
├── .env                    # Variables de entorno
├── vite.config.js
├── tailwind.config.js
└── package.json
```

## ⚙️ Requisitos

- **Node.js** `^20.19.0` o `>=22.12.0`
- **npm** instalado

## 🛠️ Instalación

```bash
# Clonar el repositorio
git clone <url-del-repositorio>
cd crm-frontend

# Instalar dependencias
npm install
```

## 🔧 Variables de Entorno

Crear un archivo `.env` en la raíz del proyecto:

```env
VITE_API_URL=http://localhost:3000
```

## ▶️ Uso

```bash
# Servidor de desarrollo
npm run dev

# Build de producción
npm run build

# Vista previa del build
npm run preview
```

El servidor de desarrollo se inicia por defecto en `http://localhost:5173`.

## 📋 Módulos Principales

### 🏠 Dashboard

Vista principal con KPIs de clientes, tareas y deals. Incluye gráficos de barras (clientes por mes) y dona (clientes por estado), así como accesos rápidos a los módulos.

### 👥 Clientes

Gestión completa de clientes con estados: **Prospecto**, **Activo**, **Inactivo**. Incluye vista de detalle, filtros y exportación.

### 💼 Deals

Pipeline de ventas con etapas configurables. Seguimiento del valor total del pipeline y tasa de conversión.

### ✅ Tareas

Gestión de tareas con fechas de vencimiento, prioridades y estados. Indicadores de tareas pendientes, vencidas y completadas.

### 👤 Usuarios

Administración de usuarios del sistema con roles y asignación por empresa.

## 🔐 Autenticación

La app usa autenticación basada en **JWT**. El token se almacena vía Pinia (`auth` store) y se envía automáticamente en cada petición a través del interceptor de Axios.

## 🗂️ Convenciones

- Componentes en **PascalCase**: `CustomerForm.vue`, `SidebarNav.vue`
- Servicios en `src/services/` con cliente centralizado `api.js`
- Rutas protegidas con guardas de navegación en `src/router/index.js`
- Estado global exclusivamente en Pinia stores
