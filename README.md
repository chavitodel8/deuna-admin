# De-Una · Panel de administración

Sitio web para revisar y aprobar/rechazar **solicitudes de negocios** que envían los usuarios desde la app.

## Dónde está

Este panel vive **en el mismo proyecto** que la app Flutter, en la carpeta `admin_web/`:

```
app-deuna/
├── lib/           ← App Flutter (móvil)
├── android/
├── admin_web/     ← Panel web (este proyecto)
│   ├── src/
│   ├── index.html
│   └── package.json
└── ...
```

Misma base de datos (Firebase/Firestore): las solicitudes que se envían desde la app se ven aquí.

## Configuración

### 1. Añadir la app Web en Firebase

1. Entra a [Firebase Console](https://console.firebase.google.com/) → tu proyecto (**oso-elite**).
2. Configuración del proyecto (engranaje) → **Tus apps**.
3. Pulsa **Añadir app** → elige el icono **Web** `</>`.
4. Pon un nombre (ej. "De-Una Admin") → **Registrar app**.
5. Copia el objeto `firebaseConfig` que te muestran.

### 2. Variables de entorno

En la carpeta `admin_web/`:

```bash
cp .env.example .env
```

Abre `.env` y pega los valores de tu `firebaseConfig`:

```
VITE_FIREBASE_API_KEY=tu_api_key
VITE_FIREBASE_AUTH_DOMAIN=oso-elite.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=oso-elite
VITE_FIREBASE_STORAGE_BUCKET=oso-elite.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=465543240839
VITE_FIREBASE_APP_ID=tu_app_id
```

### 3. Cuenta de administrador

Cualquier usuario que exista en **Firebase Authentication** (correo/contraseña) puede entrar al panel. Crea uno en Firebase Console → Authentication → Usuarios → Añadir usuario (ej. `admin@deuna.com`) y usa ese correo y contraseña para iniciar sesión en el panel.

## Cómo ejecutarlo

```bash
cd admin_web
npm install
npm run dev
```

Se abrirá en `http://localhost:5173`. Inicia sesión y verás la lista de solicitudes.

## Colección en Firestore

El panel lee y actualiza la colección **`solicitudes_negocios`**. Cada documento puede tener:

| Campo              | Tipo   | Descripción                    |
|--------------------|--------|--------------------------------|
| nombreNegocio      | string | Nombre del negocio            |
| nombreResponsable  | string | Nombre del responsable        |
| email              | string | Correo de contacto            |
| telefono           | string | Teléfono                       |
| tipoNegocio        | string | Restaurante, tienda, etc.     |
| direccion          | string | Dirección                      |
| mensaje            | string | (opcional) Comentario         |
| estado             | string | `pendiente` \| `aprobado` \| `rechazado` |
| createdAt          | timestamp | Fecha de creación           |
| updatedAt          | timestamp | Última actualización        |

La **app Flutter** debe escribir en esta misma colección cuando el usuario envíe el formulario "Quiero publicar mi negocio".

## Build para producción

```bash
npm run build
```

La carpeta `dist/` se puede subir a Firebase Hosting, Vercel, Netlify o cualquier hosting estático.

---

## Desplegar en Netlify (pruebas online / delivery)

Así puedes tener el panel en una URL pública para probar el delivery y el flujo completo.

### 1. Subir el código

- Crea un repositorio en GitHub (o GitLab) con el proyecto. Puedes subir solo la carpeta **admin_web** como raíz del repo, o el repo entero y decirle a Netlify que el “Base directory” sea `admin_web`.

### 2. Conectar con Netlify

1. Entra en [Netlify](https://www.netlify.com/) e inicia sesión.
2. **Add new site** → **Import an existing project**.
3. Conecta GitHub/GitLab y elige el repositorio.
4. Si el repo es solo `admin_web`, deja **Build command** y **Publish directory** en blanco (Netlify usará `netlify.toml`).
5. Si el repo es todo el proyecto (por ejemplo `app-deuna`):
   - **Base directory:** `admin_web`
   - **Build command:** `npm ci && npm run build`
   - **Publish directory:** `admin_web/dist` (o `dist` si Base directory ya es `admin_web`).

Si existe `admin_web/netlify.toml`, Netlify tomará de ahí el comando y la carpeta de publicación siempre que el “Base directory” de la configuración de Netlify sea la carpeta donde está ese `netlify.toml` (por ejemplo `admin_web`).

### 3. Variables de entorno en Netlify

Las credenciales de Firebase no deben estar en el código; se inyectan en build con variables de entorno.

1. En Netlify: **Site settings** → **Environment variables** → **Add a variable** (o **Import from .env**).
2. Añade las mismas que en tu `.env` local (mismos nombres que usa Vite):

| Nombre | Descripción |
|--------|-------------|
| `VITE_FIREBASE_API_KEY` | API Key de Firebase |
| `VITE_FIREBASE_AUTH_DOMAIN` | ej. `oso-elite.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | ID del proyecto |
| `VITE_FIREBASE_STORAGE_BUCKET` | Storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Sender ID |
| `VITE_FIREBASE_APP_ID` | App ID |

3. **Save** y luego **Trigger deploy** → **Clear cache and deploy site** para que el build use las nuevas variables.

### 4. Dominio de Firebase Auth (opcional)

Si usas solo correo/contraseña, suele funcionar sin cambios. Si ves errores de dominio no autorizado:

1. Firebase Console → **Authentication** → **Settings** → **Authorized domains**.
2. Añade el dominio de Netlify, por ejemplo: `tu-sitio.netlify.app`.

Después de eso, el panel quedará en una URL tipo `https://tu-sitio.netlify.app` y podrás probar login, solicitudes y flujo de delivery desde cualquier sitio.
