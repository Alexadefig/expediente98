# TASKS · Seguimiento

Estados: **Hecho** · **En curso** · **Pendiente**

## Planificación

| Tarea | Estado |
|---|---|
| Elegir la idea dentro del universo de Expediente Abierto | Hecho |
| Definir entidades, campos y relaciones (PLAN.md) | Hecho |
| Escribir las reglas para la IA (AGENTS.md) | Hecho |

## Backend

| Tarea | Estado |
|---|---|
| Modelos Caso, Agente y Prueba con validaciones | Hecho |
| Controlador CRUD genérico (`crearCrud`) | Hecho |
| Rutas genéricas para las tres entidades | Hecho |
| Comprobar que el caso y el agente de una prueba existen | Hecho |
| Bloquear el borrado de casos y agentes con pruebas (409) | Hecho |
| Script de datos de ejemplo (`npm run seed`) | Hecho |
| `requests.http` y colección de Postman | Hecho |
| Pruebas automáticas de la API con MongoDB en memoria (`npm test`, 15 pruebas) | Hecho |

## Frontend

| Tarea | Estado |
|---|---|
| `services/api.js` con `VITE_API_URL` | Hecho |
| Hook `useRecurso` (useState + useEffect + CRUD) | Hecho |
| Configuración de campos y columnas por entidad | Hecho |
| Formulario y tabla genéricos | Hecho |
| Pestañas Casos / Agentes / Almacén de pruebas | Hecho |
| Selects de caso y agente en el formulario de pruebas | Hecho |
| Búsqueda en el listado | Hecho |
| Tema rosa sobre 98.css, títulos de ventana a tamaño normal e icono propio | Hecho |
| Cambio a estilo Windows XP clásico (XP.css): escritorio, barra de tareas, minimizar y maximizar, tabla tipo explorador | Hecho |
| `npm run lint` y `npm run build` sin errores | Hecho |
| Prueba completa en la web desplegada con Atlas: crear, editar y eliminar en las tres pestañas, validación, código repetido (409), email no válido, borrado bloqueado (409) y búsqueda. Hecha con clics automáticos en Edge (puppeteer) | Hecho |

## Errores encontrados al revisar el código generado

| Error | Solución | Estado |
|---|---|---|
| Las pestañas solo respondían al clic sobre el texto | Manejador en el `<li>` completo | Hecho |
| Fechas que se mostraban con un día menos | Formatear las fechas en UTC | Hecho |
| Al editar una prueba de un agente inactivo, el desplegable quedaba vacío | Mostrar todos los agentes y marcar los inactivos | Hecho |
| Mensaje "tiene 1 pruebas" | Plural según el número | Hecho |
| Borrar un caso dejaba pruebas huérfanas | Respuesta 409 desde la API | Hecho |
| Crear un caso o un agente devolvía 500: `doc.populate('')` lanza `StrictPopulateError` en Mongoose 8. Lo detectaron las pruebas automáticas | Solo se hace `populate` si la entidad tiene relaciones | Hecho |
| `npm run build` fallaba: el minificador de CSS de Vite 8 no acepta `@media (not(hover))` de 98.css | `build.cssMinify: false` en `vite.config.js` | Hecho |
| TASKS.md daba por hechas unas pruebas del controlador que no existían | Se escribieron las pruebas y se corrigió el estado de las tareas | Hecho |
| El límite de 100 caracteres del título solo estaba en el modelo, no en el formulario | `maxLongitud` en `recursos.js` y validación en `RecursoForm` | Hecho |
| El mensaje de clave duplicada decía "ya existe un registro con ese codigo" | El mensaje muestra el valor repetido (`EXP-0100`) | Hecho |

## Entrega

| Tarea | Estado |
|---|---|
| Instalar dependencias | Hecho |
| Probar con MongoDB Atlas real (`.env` con `MONGODB_URI` y `npm run seed`) | Hecho |
| Revisar y entender todo el código | Pendiente |
| Repositorio git local con commits | Hecho |
| Subir a GitHub | Hecho |
| Desplegar el backend en Vercel y probar crear, editar, borrar y el 409 en producción | Hecho |
| Desplegar el frontend en Vercel | Hecho |
| Poner las URLs en el README | Hecho |
| Escribir la reflexión personal en el README | Hecho |
