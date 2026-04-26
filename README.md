# API RESTful CRUD con Node.js, Express y MongoDB

API RESTful modular con operaciones CRUD completas sobre Productos, Categorías y Usuarios, implementando el patrón de Capa de Servicios y autenticación JWT.

---


## Esquema de la base de datos

### Colección: `categories`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| name | String | Nombre de la categoría (único) |
| description | String | Descripción de la categoría |
| createdAt / updatedAt | Date | Generados automáticamente por Mongoose |

### Colección: `products`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| name | String | Nombre del producto |
| description | String | Descripción del producto |
| price | Number | Precio (debe ser mayor o igual a 0) |
| stock | Number | Unidades disponibles |
| category | ObjectId | Referencia a la colección `categories` |
| createdAt / updatedAt | Date | Generados automáticamente por Mongoose |

### Colección: `users`
| Campo | Tipo | Descripción |
|-------|------|-------------|
| name | String | Nombre del usuario |
| email | String | Email único por usuario |
| password | String | Contraseña encriptada con bcrypt |
| createdAt / updatedAt | Date | Generados automáticamente por Mongoose |

---


## 🛠️ Tecnologías Utilizadas

- **Node.js** – Entorno de ejecución
- **Express** – Framework HTTP
- **MongoDB** – Base de datos NoSQL
- **Mongoose** – ODM para MongoDB
- **bcrypt** – Hash de contraseñas
- **jsonwebtoken** – Autenticación JWT
- **dotenv** – Variables de entorno
- **cors** – Middleware CORS
- **nodemon** – Recarga automática en desarrollo


---

## 🚀 Cómo Correr el Proyecto

### 1. Clonar el repositorio
```bash
git clone https://github.com/tu-usuario/proyecto-crud-mongodb.git
cd proyecto-crud-mongodb
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno

Editar `.env` con tus credenciales:
```
PORT=3000
MONGODB_URI=mongodb+srv://<usuario>:<contraseña>@cluster0.xxxxx.mongodb.net/crud-mongodb
JWT_SECRET=tu_clave_secreta
```

### 4. Iniciar el servidor
```bash
# Producción
npm start

# Desarrollo (con recarga automática)
npm run dev
```

---

## 🔗 Endpoints Disponibles

## Endpoints

### Usuarios y autenticación
| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| POST | /api/users/register | Registrar nuevo usuario | No |
| POST | /api/users/login | Login, devuelve un JWT | No |
| GET | /api/users | Obtener todos los usuarios | Sí |
| GET | /api/users/:id | Obtener usuario por ID | Sí |
| PUT | /api/users/:id | Actualizar usuario | Sí |
| DELETE | /api/users/:id | Eliminar usuario | Sí |

### Categorías
| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| GET | /api/categories | Obtener todas las categorías | No |
| GET | /api/categories/:id | Obtener categoría por ID | No |
| POST | /api/categories | Crear categoría | Sí |
| PUT | /api/categories/:id | Actualizar categoría | Sí |
| DELETE | /api/categories/:id | Eliminar categoría | Sí |

### Productos
| Método | Ruta | Descripción | Auth |
|--------|------|-------------|------|
| GET | /api/products | Obtener todos los productos | No |
| GET | /api/products/:id | Obtener producto por ID | No |
| POST | /api/products | Crear producto | Sí |
| PUT | /api/products/:id | Actualizar producto | Sí |
| DELETE | /api/products/:id | Eliminar producto | Sí |

> Los endpoints marcados con **Sí** en la columna Auth requieren el header `Authorization: Bearer <token>`, que se obtiene al hacer login.

---
## Ejemplos de requests

### Registrar usuario
`POST /api/users/register`
```json
{
  "name": "Juan Pérez",
  "email": "juan@example.com",
  "password": "123456"
}
```

### Login
`POST /api/users/login`
```json
{
  "email": "juan@example.com",
  "password": "123456"
}
```

### Crear categoría
`POST /api/categories`
```json
{
  "name": "Electrónica",
  "description": "Dispositivos y accesorios electrónicos"
}
```

### Crear producto
`POST /api/products`
```json
{
  "name": "Auriculares Bluetooth",
  "description": "Auriculares inalámbricos con cancelación de ruido",
  "price": 4999.99,
  "stock": 50,
  "category": "ID_DE_LA_CATEGORIA"
}
```
> El campo `category` debe ser el `_id` que devuelve la respuesta al crear una categoría.