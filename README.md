**Nombre y apellidos del alumno:** Pablo Núñez Pastrana.

**Enlace al video:**  https://youtu.be/K6EhVSn1_dU

**Enlace Repositorio:** https://github.com/pablonunezpastrana-count/PracticaEndterm-nunezpastranapablo

**URL aplicación desplegada:** 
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

## Probar la aplicación

1. Busca un producto por nombre o usa los filtros de categoría y precio.
2. Pulsa el nombre de un producto para abrir su ficha.
3. Pulsa **Iniciar sesión** y entra con el usuario `emilys` y la contraseña `emilyspass`.
4. Vuelve a la ficha para probar la edición o el borrado. También puedes eliminar un producto desde el catálogo.

DummyJSON simula los cambios. Puedes verlos mientras navegas por la práctica. Al recargar la página se recuperan los productos originales y se cierra la sesión.

## Cómo funciona el código

- `app/page.tsx` pide los primeros 30 productos desde el servidor y se los pasa al catálogo. `revalidate = 60` configura ISR para que Next.js pueda actualizar la página guardada cuando llegue una visita después de un minuto.
- `ProductsListClient` usa `useState` para guardar los filtros. `useEffect` vuelve a pedir los datos cuando cambias la búsqueda o un filtro. `useMemo` calcula qué productos se muestran.
- `AuthProvider` guarda la sesión con `useReducer`. `LOGIN_SUCCESS` guarda el usuario y el token, y `LOGOUT` los borra. Los componentes leen la sesión con `useContext`. Al cerrar sesión, la cabecera te lleva a `/login`.
- `app/products/[id]/page.tsx` pide el producto por su ID. `ProductDetail` muestra la ficha y envía los cambios a DummyJSON. `ProductEditForm` guarda los campos del formulario con `useState`. Los cambios simulados se guardan en memoria para que también se vean en el catálogo.

## Comprobaciones

Ejecuta `npm run lint` para revisar el código con ESLint. Para probar la versión de producción, detén el servidor de desarrollo y ejecuta `npm run build` seguido de `npm start`.

## Uso de IA

Se usó Codex para entender cómo funciona DummyJSON y cómo conectar la aplicación con su API. Ayudó en tareas como escribir las peticiones del catálogo y del inicio de sesión, ajustar los estilos CSS y redactar este README.

Se revisó el resultado comparándolo con el enunciado, pasando ESLint y probando el catálogo, la sesión y la edición y el borrado en el navegador.
