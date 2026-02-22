# Solución: "auth/api-key-not-valid"

Ese error suele ser porque la API key de la app web tiene **restricciones** y no permite `localhost`.

## Pasos en Google Cloud Console

1. Entra a **https://console.cloud.google.com/**
2. Arriba a la izquierda selecciona el proyecto **oso-elite** (el mismo de Firebase).
3. Menú **≡** → **APIs y servicios** → **Credenciales**.
4. En **Claves de API** verás una o varias claves. Busca la que corresponde a tu app web (o la que tenga restricciones de “Referentes HTTP”).
5. Haz clic en el **nombre** de esa clave (o en el lápiz para editar).
6. En **Restricciones de aplicación**:
   - **Opción A (recomendada):** Elige **“Referentes HTTP (sitios web)”** y en “Referentes de sitios web” añade:
     - `http://localhost:5173`
     - `http://localhost:5173/*`
     Guarda.
   - **Opción B (solo para probar):** Elige **“Ninguna”** y guarda. Así la key funcionará desde cualquier sitio (luego puedes volver a poner restricciones).
7. Espera **1–2 minutos** y vuelve a intentar iniciar sesión en **http://localhost:5173**.

## Reiniciar el panel

Después de tocar la key, en la terminal del panel:

1. **Ctrl+C** para parar el servidor.
2. `npm.cmd run dev`
3. Abre de nuevo **http://localhost:5173** e inicia sesión.
