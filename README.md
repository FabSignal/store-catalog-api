# Products API

API REST desarrollada con Node.js, Express, Firebase Firestore y JWT para administrar productos.

## Stack

- Node.js
- Express
- Firebase Firestore
- JSON Web Token
- CORS
- dotenv
- body-parser

## Instalacion

```bash
npm install
```

## Configuracion

Crear un archivo `.env` en la raiz del proyecto usando `.env.example` como referencia.

Variables necesarias:

```env
PORT=3000
CLIENT_ORIGIN=*
FIREBASE_API_KEY=
FIREBASE_AUTH_DOMAIN=
FIREBASE_PROJECT_ID=
FIREBASE_STORAGE_BUCKET=
FIREBASE_MESSAGING_SENDER_ID=
FIREBASE_APP_ID=
JWT_SECRET_KEY=
AUTH_EMAIL=
AUTH_PASSWORD=
```

## Ejecucion local

```bash
npm run start
```

URL local:

```text
http://localhost:3000
```

## Autenticacion

### Login

```http
POST /auth/login
```

Body:

```json
{
  "email": "user@email.com",
  "password": "strongPass123"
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

| Metodo | URL                    | Descripcion           |
| ------ | ---------------------- | --------------------- |
| GET    | `/`                    | Estado de la API      |
| POST   | `/auth/login`          | Genera token JWT      |
| GET    | `/api/products`        | Lista productos       |
| GET    | `/api/products/:id`    | Obtiene un producto   |
| POST   | `/api/products/create` | Crea un producto      |
| PUT    | `/api/products/:id`    | Actualiza un producto |
| DELETE | `/api/products/:id`    | Elimina un producto   |

## Ejemplo de producto

```json
{
  "name": "Mouse",
  "description": "Wireless mouse",
  "price": 25,
  "category": "technology",
  "stock": 30,
  "active": true
}
```

## Codigos de estado

- `200`: operacion exitosa.
- `201`: recurso creado.
- `400`: datos invalidos.
- `401`: token ausente o credenciales invalidas.
- `403`: token invalido o expirado.
- `404`: recurso o ruta no encontrada.
- `500`: error interno del servidor.

## Despliegue

El proyecto incluye `vercel.json` para despliegue en Vercel. Las variables de entorno deben configurarse tambien en el panel del proyecto en Vercel.
