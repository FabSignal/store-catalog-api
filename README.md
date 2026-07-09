# Store Catalog API

API REST para administrar un catálogo de productos de una tienda en línea.

## Características

- CRUD de productos.
- Persistencia en Firestore.
- Login con credenciales configuradas por variables de entorno.
- Protección de rutas mediante Bearer Token.
- Validación de datos de producto.
- Manejo de errores `400`, `401`, `403`, `404` y `500`.
- Configuración preparada para despliegue en Vercel.

## Stack

- Node.js
- Express
- Firebase Firestore
- JSON Web Token
- CORS
- dotenv
- body-parser

## Estructura

```text
src/
├── config/
│   └── firebase.js
├── controllers/
│   ├── auth.controller.js
│   └── products.controller.js
├── middlewares/
│   ├── authentication.js
│   └── not-found.js
├── models/
│   └── products.model.js
├── routes/
│   ├── auth.routes.js
│   └── products.routes.js
├── services/
│   ├── auth.service.js
│   └── products.service.js
└── utils/
    └── token-generator.js
```

## Instalación

```bash
npm install
```

## Configuración

Crear un archivo `.env` en la raíz del proyecto usando `.env.example` como referencia.

`JWT_SECRET_KEY`, `AUTH_EMAIL` y `AUTH_PASSWORD` son valores propios del proyecto. No deben subirse al repositorio.

## Ejecución local

```bash
npm run start
```

URL local:

```text
http://localhost:3000
```

## Tests

```bash
npm test
```

Los tests cubren autenticación, rutas protegidas, creación, lectura, actualización, eliminación de productos y rutas inexistentes.

## Autenticación

### Login

```http
POST /auth/login
```

Body:

```json
{
  "email": "admin@storecatalog.com",
  "password": "AdminStore2026!"
}
```

Respuesta:

```json
{
  "token": "jwt_token_here"
}
```

Usar el token en rutas protegidas:

```http
Authorization: Bearer jwt_token_here
```

## Endpoints

| Método | URL                    | Descripción           | Auth |
| ------ | ---------------------- | --------------------- | ---- |
| GET    | `/`                    | Estado de la API      | No   |
| POST   | `/auth/login`          | Genera token JWT      | No   |
| GET    | `/api/products`        | Lista productos       | Sí   |
| GET    | `/api/products/:id`    | Obtiene un producto   | Sí   |
| POST   | `/api/products/create` | Crea un producto      | Sí   |
| PUT    | `/api/products/:id`    | Actualiza un producto | Sí   |
| DELETE | `/api/products/:id`    | Elimina un producto   | Sí   |

## Modelo de producto

```json
{
  "name": "Telescopio Refractor 70mm",
  "description": "Tu primer telescopio serio. Perfecto para observar cráteres lunares y los anillos de Saturno. Montura estable, fácil de usar y resultados desde la primera noche.",
  "price": 759999,
  "category": "Telescopios",
  "stock": 8,
  "active": true
}
```

Campos aceptados:

- `name`: string requerido.
- `description`: string opcional.
- `price`: number requerido mayor a `0`.
- `category`: string requerido.
- `stock`: number opcional mayor o igual a `0`.
- `active`: boolean opcional.

## Códigos de estado

- `200`: operación exitosa.
- `201`: recurso creado.
- `400`: datos inválidos.
- `401`: token ausente, formato inválido o credenciales inválidas.
- `403`: token inválido o expirado.
- `404`: recurso o ruta no encontrada.
- `500`: error interno del servidor.

## Despliegue

El proyecto incluye `vercel.json` para desplegar la API en Vercel.

Variables que deben configurarse en Vercel:

```text
FIREBASE_API_KEY
FIREBASE_AUTH_DOMAIN
FIREBASE_PROJECT_ID
FIREBASE_STORAGE_BUCKET
FIREBASE_MESSAGING_SENDER_ID
FIREBASE_APP_ID
CLIENT_ORIGIN
JWT_SECRET_KEY
AUTH_EMAIL
AUTH_PASSWORD
```
