# AGENTS · Instrucciones para herramientas de IA

Contexto y reglas para cualquier agente o asistente de IA que trabaje en este repositorio.

## Proyecto

Comisaría 98: CRUD de casos, agentes y pruebas del universo de Expediente Abierto. Monorepo con `backend/` (API) y `frontend/` (React).

## Stack

- Backend: Node.js 18+, Express 5, Mongoose 8, MongoDB Atlas, CommonJS (`require`).
- Frontend: React 19, Vite, JavaScript (`.jsx`, sin TypeScript), Tailwind CSS 4, XP.css (ajustes propios en `src/index.css`; la tabla y la barra de tareas no vienen en XP.css).
- Despliegue: Vercel, un proyecto por carpeta.

## Comandos

| Carpeta | Comando | Qué hace |
|---|---|---|
| backend | `npm run dev` | API en http://localhost:3000 con recarga |
| backend | `npm run seed` | Borra y carga datos de ejemplo |
| backend | `npm test` | Pruebas de la API con MongoDB en memoria |
| frontend | `npm run dev` | Interfaz en http://localhost:5173 |
| frontend | `npm run lint` | Revisa el código con ESLint |
| frontend | `npm run build` | Compila para producción |

## Convenciones

- Código, nombres y mensajes en español; sin emojis.
- Comentarios breves que expliquen el porqué, no el qué.
- Respuestas de la API siempre con la forma `{ ok, mensaje?, data?, total?, detalles? }`.
- Los errores se lanzan con `AppError(mensaje, status)` y los convierte `errorHandler`. Express 5 recoge los errores de las funciones `async`, no hace falta `try/catch` en los controladores.
- Una entidad nueva se añade así:
  1. modelo en `backend/src/models`;
  2. controlador con `crearCrud(Modelo, opciones)`;
  3. ruta en `routes/index.js` con `crearRutas`;
  4. entrada en `frontend/src/config/recursos.js`;
  5. página que use `RecursoPage`.
- En el frontend, `fetch` solo se usa en `services/api.js`. Los componentes usan el hook `useRecurso`.
- La URL de la API solo se lee de `VITE_API_URL`.

## Reglas

- No subir nunca archivos `.env` ni credenciales. Mantener `.env.example` actualizado.
- No borrar en cascada: si un caso o agente tiene pruebas, la API responde 409.
- Las reglas de validación del frontend deben coincidir con las de los modelos de Mongoose.
- Cualquier endpoint nuevo se añade también a `requests.http` y a la colección de Postman.
- No marcar una tarea como hecha en TASKS.md si no hay código o una prueba que lo demuestre.
- Antes de dar algo por terminado: `npm test` en backend, `npm run lint` y `npm run build` en frontend, probar el flujo en el navegador (crear, editar, eliminar y un error) y actualizar TASKS.md.
