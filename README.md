# MarketLens

MarketLens es una práctica de segundo de DAW hecha con Next.js. Permite buscar productos de DummyJSON, filtrarlos por categoría o precio y consultar su ficha. Con una cuenta de prueba también se pueden editar y borrar productos.

## Instalar y arrancar en Windows

Necesitas Node.js 22 o superior con npm y conexión a internet para instalar las dependencias y consultar DummyJSON.

1. En VS Code, ve a **Archivo > Abrir carpeta** y selecciona la carpeta que contiene `package.json`.
2. Abre **Terminal > Nueva terminal** e instala las dependencias con este comando.

   ```powershell
   npm ci
   ```

3. Cuando termine la instalación, arranca el servidor de desarrollo.

   ```powershell
   npm run dev
   ```

4. Abre `http://localhost:3000` en el navegador. Si la terminal indica otro puerto, abre la dirección que aparece allí.

La dirección de DummyJSON ya viene configurada en el proyecto. Para parar el servidor, pulsa `Ctrl+C` en la terminal.
