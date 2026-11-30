# Lounge Coffee — Web App & Loyalty API

Aplicación full-stack para una cafetería de especialidad con **carta digital pública**, **autenticación JWT basada en roles** (`admin` / `client`), **panel de administración de productos y usuarios**, y **API de programa de fidelidad por puntos**.

---

## Stack Tecnológico

### Frontend (`frontend/`)
- **React 19** + **Vite** (`rolldown-vite`)
- **React Router v7** (rutas públicas y protegidas por rol)
- **Context API** (`AuthContext`, `ProductContext`, `UserContext`)
- **CSS modular** con variables de diseño (`Playfair Display` + `Roboto Flex`)
- **ESLint v9**

### Backend (`backend/`)
- **Node.js** (ES Modules) + **Express 5**
- **MongoDB** + **Mongoose 8**
- **JWT (`jsonwebtoken`)** + **`bcrypt`** para autenticación y hash de contraseñas
- **`dotenv`** para variables de entorno y **`cors`** configurable por origen
- **ESLint v9**

---

## Estructura del Repositorio

```text
coffee-project/
├── backend/
│   ├── config/          # Carga de entorno (dotenv), conexión MongoDB y reglas de loyalty
│   ├── controllers/     # Auth, Products, Users y Loyalty
│   ├── middlewares/     # Autenticación JWT, validación de rol admin y CORS
│   ├── models/          # Esquemas Mongoose: User, Product, Reward, Transaction
│   ├── routes/          # Rutas REST bajo /api/*
│   ├── services/        # Lógica de negocio desacoplada
│   ├── seed.js          # Carga inicial de productos
│   ├── .env.example     # Plantilla de variables de entorno
│   └── index.js         # Punto de entrada del servidor
└── frontend/
    ├── public/          # Assets estáticos e imágenes
    └── src/
        ├── components/  # Layout, formularios, tablas, modales (Modal, ComingSoonModal)
        ├── context/     # Estado global (Auth, Products, Users)
        ├── libs/        # Cliente HTTP con inyección automática de Bearer token y manejo de 401
        ├── pages/       # Landing, Carta pública, Login, Panel Admin y Panel Cliente
        ├── services/    # Capa de consumo de endpoints REST
        └── styles/      # Variables, layout y estilos por módulo
```

---

## Funcionalidades

### Acceso Público
- **Landing page** (`/`) con secciones de presentación, historia, menú destacado, galería y testimonios.
- **Carta Digital** (`/carta`) conectada a la API con filtrado dinámico por categoría.
- **Inicio de sesión** (`/login`) con redirección automática según rol y feedback de errores.

### Panel Administrador (`/admin`)
- **Gestión de productos** (`/admin/products`): alta, edición, baja lógica, categorías y stock.
- **Gestión de usuarios** (`/admin/users`): listado, creación protegida (`POST /api/users`), edición de rol/estado/teléfono y desactivación.
- **Perfil y dashboard** (`/admin`, `/admin/profile`).

### Panel Cliente (`/client`)
- **Dashboard y carta de canje** (`/client`, `/client/menu`).
- **Mis Puntos** (`/client/points`): visualización del saldo real de puntos del usuario autenticado.
- **Funcionalidades en desarrollo**: expuestas de forma consistente mediante el componente reutilizable `ComingSoonModal` (Cupones, Favoritos, Pedidos Online, Canje web y Registro público).

---

## API REST (`/api`)

| Módulo | Método | Endpoint | Acceso | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| **Auth** | `POST` | `/api/auth/register` | Público | Registra un usuario con rol `client` y devuelve `{ token, user }` |
| **Auth** | `POST` | `/api/auth/login` | Público | Autentica credenciales y devuelve `{ token, user }` |
| **Products** | `GET` | `/api/products` | Público | Lista productos disponibles |
| **Products** | `POST` | `/api/products` | Admin | Crea un producto |
| **Products** | `PUT` | `/api/products/:id` | Admin | Actualiza un producto |
| **Products** | `DELETE` | `/api/products/:id` | Admin | Baja lógica (`isAvailable: false`) |
| **Users** | `GET` | `/api/users` | Admin | Lista usuarios activos (sin `password`) |
| **Users** | `POST` | `/api/users` | Admin | Crea un usuario con rol configurable (`admin` / `client`) |
| **Users** | `GET` | `/api/users/:id` | Admin | Obtiene un usuario por ID |
| **Users** | `PUT` | `/api/users/:id` | Admin | Actualiza `name`, `email`, `phone`, `role` e `isActive` |
| **Users** | `DELETE` | `/api/users/:id` | Admin | Desactiva un usuario (`isActive: false`) |
| **Loyalty** | `POST` | `/api/loyalty/accumulate` | Autenticado | Acredita puntos según productos reales en BD (incluye bonus app +20%) |
| **Loyalty** | `POST` | `/api/loyalty/redeem` | Autenticado | Canjea un premio/producto validando saldo y costo en BD |

---

## Instalación y Ejecución Local

### Requisitos previos
- **Node.js** v18+ (recomendado v20+)
- **MongoDB** local o Atlas

### 1. Configurar y levantar el Backend
```bash
cd backend
npm install
```

Crea el archivo `backend/.env` tomando como base `backend/.env.example`:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/coffe_db
JWT_KEY=tu_clave_secreta_segura
CORS_ORIGIN=http://localhost:5173
```

(Opcional) Poblar productos iniciales y levantar el servidor:
```bash
npm run seed
npm start
```

### 2. Configurar y levantar el Frontend
```bash
cd frontend
npm install
npm run dev
```

Si tu backend corre en otra URL o puerto, crea `frontend/.env` con:
```env
VITE_API_URL=http://localhost:3000/api
```

### 3. Scripts útiles
```bash
# Backend
cd backend
npm run lint     # Verificación ESLint
npm run seed     # Seed de productos iniciales
npm start        # Iniciar servidor

# Frontend
cd frontend
npm run lint     # Verificación ESLint
npm run build    # Build de producción
npm run preview  # Previsualizar build local
```

---

## Roadmap (Próximamente)
- Integración en interfaz web del canje directo de puntos e historial real de transacciones.
- Secciones interactivas de Cupones, Favoritos y Pedidos Online.
- Registro público de clientes desde la web.
- Aplicación móvil complementaria (Expo / React Native).
