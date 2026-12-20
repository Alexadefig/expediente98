# Comisaría 98

Mini aplicación fullstack para gestionar el departamento de investigación del universo de **Expediente Abierto**: los **casos**, los **agentes** y el **almacén de pruebas**. Tiene un CRUD completo de las tres entidades, con aspecto de programa de Windows XP (tema Luna).

Es la PEC con IA: una app independiente del proyecto final, desarrollada con apoyo de una herramienta de IA y revisada y probada por mí.

- Repositorio: https://github.com/Alexadefig/expediente98
- Frontend desplegado: https://expediente98-web.vercel.app
- API desplegada: https://expediente98.vercel.app (por ejemplo, https://expediente98.vercel.app/api/casos)

## Funcionalidades

- **Casos**: código `EXP-0000`, título, descripción, lugar, fecha de apertura, prioridad y estado.
- **Agentes**: placa `AG-0000`, nombre, rango, especialidad, email, fecha de ingreso y si está en activo.
- **Almacén de pruebas**: etiqueta `PR-0000`, objeto, descripción, tipo, estantería, fecha de entrada, estado, **caso** al que pertenece y **agente responsable**.
- En cada pestaña: listar, buscar, crear, editar y eliminar.
- Relaciones: las pruebas se enlazan con un caso y un agente. La API no deja eliminar un caso o un agente que todavía tiene pruebas (responde 409 y la interfaz muestra el motivo).
- Mensajes de carga, error con botón de reintentar y validación de formularios antes de enviar.

## Tecnologías

| Parte | Stack |
|---|---|
| Backend | Node.js, Express 5, MongoDB Atlas, Mongoose, dotenv, cors |
| Frontend | React 19, Vite, Tailwind CSS 4, XP.css |
| Despliegue | Vercel (dos proyectos: `backend` y `frontend`) |

## Estructura

```
comisaria98/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── models/              Caso, Agente, Prueba
│   │   ├── controllers/         crud.controller.js (genérico) + uno por entidad
│   │   ├── routes/              crud.routes.js (genérico) + index.js
│   │   ├── middlewares/         notFound, errorHandler, validateObjectId, dbConnect
│   │   ├── utils/AppError.js
│   │   └── app.js
│   ├── scripts/seed.js          datos de ejemplo
│   ├── server.js
│   ├── requests.http            pruebas con REST Client
│   ├── comisaria98.postman.json colección de Postman / Thunder Client
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── services/api.js      todas las peticiones a la API
│   │   ├── hooks/useRecurso.js  useState + useEffect + CRUD de una entidad
│   │   ├── config/recursos.js   campos y columnas de cada entidad
│   │   ├── components/          Ventana, EstadoCarga, RecursoForm, RecursoTabla
│   │   ├── pages/               RecursoPage, CasosPage, AgentesPage, PruebasPage
│   │   └── App.jsx              pestañas
│   └── .env.example
├── PLAN.md  AGENTS.md  SKILLS.md  TASKS.md
└── README.md
```

## Instalación y ejecución

Requisitos: Node.js 18 o superior y un clúster de MongoDB Atlas.

**Backend**

```bash
cd backend
npm install
cp .env.example .env     # rellena MONGODB_URI
npm run seed             # opcional: carga 3 casos, 4 agentes y 6 pruebas de ejemplo
npm run dev              # http://localhost:3000
npm test                 # 15 pruebas de la API con una MongoDB temporal en memoria (no usa Atlas)
```

**Frontend** (en otra terminal)

```bash
cd frontend
npm install
cp .env.example .env
npm run dev              # http://localhost:5173
```

## Variables de entorno

| Archivo | Variable | Descripción |
|---|---|---|
| `backend/.env` | `MONGODB_URI` | Cadena de conexión de MongoDB Atlas |
| `backend/.env` | `DB_NAME` | Nombre de la base de datos (`comisaria98`) |
| `backend/.env` | `PORT` | Puerto local (3000) |
| `frontend/.env` | `VITE_API_URL` | URL base de la API en local, sin `/api` ni barra final |
| `frontend/.env.production` | `VITE_API_URL` | URL de la API desplegada. Está en el repositorio porque no es secreta y Vercel no deja guardar una variable `VITE_` como secreta |

## Endpoints

Las tres entidades tienen las mismas rutas (`:recurso` = `casos`, `agentes` o `pruebas`):

| Método | Ruta | Descripción | Respuesta correcta |
|---|---|---|---|
| GET | `/api/:recurso` | Listar (admite filtros, por ejemplo `?estado=abierto` o `?caso=<id>`) | 200 |
| GET | `/api/:recurso/:id` | Obtener uno | 200 |
| POST | `/api/:recurso` | Crear | 201 |
| PUT | `/api/:recurso/:id` | Actualizar | 200 |
| DELETE | `/api/:recurso/:id` | Eliminar | 200 |
| GET | `/api/health` | Estado de la API | 200 |

Filtros admitidos: casos (`estado`, `prioridad`), agentes (`rango`, `especialidad`, `activo`), pruebas (`estado`, `tipo`, `caso`, `agente`).

Errores: 400 (datos o id no válidos, caso o agente inexistente), 404 (no encontrado), 409 (código duplicado o borrado de un caso o agente con pruebas), 500 (error del servidor). Todas las respuestas tienen la forma `{ ok, mensaje?, data?, detalles? }`.

Las pruebas de todos los endpoints están en `backend/requests.http` y `backend/comisaria98.postman.json`. Además, `backend/tests/api.test.js` las comprueba automáticamente con `npm test`: crear, leer, actualizar y borrar, validaciones (400), id no válido (400), no encontrado (404), código duplicado (409) y borrado bloqueado de casos y agentes con pruebas (409).

## Diagrama de la aplicación

```mermaid
flowchart LR
    subgraph Frontend [React]
        App[App: pestañas] --> Paginas[CasosPage / AgentesPage / PruebasPage]
        Paginas --> RP[RecursoPage]
        RP --> Form[RecursoForm]
        RP --> Tabla[RecursoTabla]
        RP --> Hook[useRecurso]
        Hook --> Api[services/api.js]
    end
    Api -->|GET POST PUT DELETE| Rutas
    subgraph Backend [Express]
        Rutas[crud.routes] --> Ctrl[crud.controller]
        Ctrl --> Modelos[Caso · Agente · Prueba]
    end
    Modelos --> DB[(MongoDB Atlas)]
```

```mermaid
erDiagram
    CASO ||--o{ PRUEBA : contiene
    AGENTE ||--o{ PRUEBA : "es responsable de"
    CASO { string codigo UK string titulo string estado }
    AGENTE { string placa UK string nombre string rango boolean activo }
    PRUEBA { string etiqueta UK string objeto string estado ObjectId caso FK ObjectId agente FK }
```

## Despliegue en Vercel

1. **Backend**: nuevo proyecto con Root Directory `backend`, variables `MONGODB_URI` y `DB_NAME`. En Atlas, Network Access debe permitir `0.0.0.0/0`.
2. **Frontend**: nuevo proyecto con Root Directory `frontend`, variable `VITE_API_URL` con la URL del backend.

## Uso de la IA

### Herramienta

- **Claude** (Anthropic), en la aplicación de Claude. Lo usé para planificar, generar el código, probarlo y redactar la documentación base.
- **Claude Code** (Anthropic), en Visual Studio Code. Lo usé para revisar el proyecto completo, instalarlo, escribir pruebas automáticas de la API y corregir los errores que salieron (ver más abajo).

### Prompts principales

Están recogidos con más detalle en [SKILLS.md](SKILLS.md). Los principales fueron:

1. Pasar el enunciado de la PEC y preguntar si podía hacerse dentro del universo de Expediente Abierto.
2. "Puede ser mezcla para subir casos y registro de agentes y con su almacén de pruebas", y después "piensa esta PEC como una independiente".
3. Mantener las convenciones de mis PEC anteriores: Express 5, respuestas `{ ok, mensaje, data }`, estilo Windows 98, código limpio sin emojis y con comentarios breves.
4. En Claude Code: "¿Puedes mirar el proyecto que subí?" (revisión) y, con el enunciado pegado, "¿Puedes mejorar y hacer todo para este?".

### Qué generó la IA

- La estructura de carpetas, los tres modelos, el controlador CRUD genérico, las rutas y el script de datos de ejemplo.
- El frontend: `api.js`, el hook `useRecurso`, la configuración de entidades y los componentes genéricos de formulario y tabla.
- Los archivos `requests.http` y `comisaria98.postman.json`.
- Un primer borrador de este README y de PLAN, AGENTS, SKILLS y TASKS.

### Qué se corrigió durante la revisión

Errores que aparecieron al probar el código generado y que se corrigieron (ver [TASKS.md](TASKS.md)):

- **Pestañas que no respondían**: el clic solo funcionaba sobre el texto del enlace y no en toda la pestaña. Se movió el manejador al `<li>`.
- **Fechas con un día menos**: las fechas sin hora se guardan a las 00:00 UTC y, mostradas en hora local, podían salir del día anterior. Se formatean en UTC.
- **Agentes que desaparecían del desplegable**: al filtrar solo los agentes en activo, al editar una prueba de un agente dado de baja el campo quedaba vacío. Ahora salen todos y los inactivos se marcan.
- **Mensajes como "tiene 1 pruebas"**: se corrigió el plural.
- **Borrado sin control**: la primera idea permitía borrar un caso o un agente con pruebas, que se quedaban huérfanas. Se decidió bloquearlo con un 409.

En la segunda revisión, al instalar el proyecto de verdad, aparecieron errores que la primera IA no había detectado:

- **No se podían crear casos ni agentes (error 500)**: el controlador genérico hacía `doc.populate('')` en las entidades sin relaciones y Mongoose 8 lo rechaza con `StrictPopulateError`. Solo fallaba al crear, no al listar ni al editar, y lo encontraron las pruebas automáticas. Ahora `populate` solo se llama si hay relaciones.
- **El build de producción no compilaba**: 98.css contiene `@media (not(hover))` y el minificador de CSS de Vite 8 no lo acepta. Se desactivó la minificación de CSS (`build.cssMinify: false`).
- **Pruebas que no existían**: TASKS.md marcaba como hechas unas "pruebas del controlador" que no estaban en el código. Se escribieron (`backend/tests/api.test.js`) y se corrigió TASKS.md. Lección: lo que la IA dice que ha hecho también hay que comprobarlo.
- **Validación distinta en frontend y backend**: el título tenía un máximo de 100 caracteres en el modelo pero no en el formulario.
- **Mensaje de duplicado poco claro**: decía "ya existe un registro con ese codigo" (nombre interno, sin tilde). Ahora muestra el valor repetido.

`PENDIENTE: añade aquí lo que corrijas tú al probarlo en tu ordenador.`

### Decisiones propias

- Mantener la app en el universo de Expediente Abierto, pero como proyecto independiente.
- Tres entidades relacionadas en lugar de una sola, para practicar referencias entre colecciones.
- Un CRUD genérico en backend y frontend para no repetir el mismo código tres veces.
- Prohibir el borrado de casos y agentes con pruebas en vez de borrar en cascada.
- Cambiar el aspecto: primero un tema rosa sobre 98.css (98.css da a los `h1` y `h2` un tamaño de `5rem` y `2.5rem`, y las barras de título salían enormes) y después el estilo Windows XP clásico con XP.css: escritorio con colinas, barra de tareas con reloj y botones de minimizar y maximizar que funcionan (al minimizar se oculta la ventana sin desmontarla, para no perder lo escrito en el formulario). XP.css hace las pestañas con `<button>`, lo que además arregla de raíz el problema del clic en las pestañas.

## Reflexión

> `PENDIENTE: esta parte tiene que estar escrita por ti, con tus palabras.` Responde a estas preguntas del enunciado:

- **¿Qué fue más rápido gracias a la IA?**
- **¿Qué fue más difícil de controlar?**
- **¿Qué errores aparecieron en el código generado?** (puedes partir de la lista de arriba)
- **¿Qué tuviste que modificar?**
- **¿Qué entendiste mejor al revisar el código?** Por ejemplo, cómo funciona `populate`, por qué `fetch` no lanza error con un 404, o para qué sirve el `key` en el formulario.
- **¿Volverías a usar IA para una aplicación similar? ¿Por qué?**
