# Comisaría 98

Mini aplicación fullstack para gestionar el departamento de investigación del universo de **Expediente Abierto**: los **casos**, los **agentes** y el **almacén de pruebas**. Tiene un CRUD completo de las tres entidades, con aspecto de programa de Windows XP (tema Luna).

Es la PEC con IA: una app independiente del proyecto final, desarrollada con apoyo de una herramienta de IA y revisada y probada por mí.

- Repositorio: https://github.com/Alexadefig/expediente98
- Frontend desplegado: https://expediente98-web.vercel.app
- API desplegada: https://expediente98.vercel.app (por ejemplo, https://expediente98.vercel.app/api/casos)

## De qué trata la app

Comisaría 98 es el programa interno con el que la comisaría del universo de Expediente Abierto lleva el día a día de su departamento de investigación. Funciona como un archivo de trabajo:

- Cada **caso** abierto (El Caso Niebla, El Último Telegrama, Las Doce Campanadas...) tiene su expediente con código, lugar, prioridad y estado.
- Los **agentes** del departamento están registrados con su placa, rango y especialidad, y se puede saber quién sigue en activo.
- Todo lo que se recoge en una investigación entra en el **almacén de pruebas** con su etiqueta y su estantería. Cada prueba queda ligada al caso al que pertenece y al agente que responde de ella.

La idea es que la app parezca un programa que de verdad se usaría en una comisaría de principios de los 2000. Por eso tiene aspecto de aplicación de escritorio de Windows XP y no de página web moderna.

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

## Estética

La interfaz imita una aplicación de Windows XP con el tema Luna original, lo más fiel posible a cómo se veía el sistema:

- **Ventanas de XP** (librería XP.css): marco y barras de título azules con esquinas redondeadas arriba, fondo beige, botones redondeados y pestañas de XP.
- **Escritorio**: colinas verdes y cielo azul con nubes, al estilo del fondo clásico de XP. Está dibujado con degradados de CSS; no es la fotografía original.
- **Barra de tareas**: botón verde de "inicio", un botón con la ventana abierta y un reloj con la hora real.
- **Botones de la ventana que funcionan**: minimizar oculta la ventana y se recupera desde la barra de tareas; maximizar la extiende a toda la pantalla. Las ventanas de formulario y de listado también se pueden plegar, sin perder lo que se estaba escribiendo.
- **Listados como la vista "Detalles" del explorador de XP**, con la fila seleccionada en azul.
- **Icono propio** (una lupa) en la pestaña del navegador, la barra de título y la barra de tareas.

Los estilos que XP.css no trae (tabla, barra de tareas, escritorio y campos de búsqueda y fecha) están en `frontend/src/index.css`.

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
5. Para la estética: "No me gusta mucho cómo se ve, tiene esa letra grande... que se vea más lindo con un toque rosa", después "Mejor estilo XP" y por último "Déjalo con su estilo original, no rosa, el fondo del XP y todo lo clásico, que sea muy fiel a la realidad".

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

Al desplegar en Vercel apareció un último error:

- **Error 404 al crear desde la web desplegada**: en Vercel, el valor de la variable se había pegado como `VITE_API_URL=https://...` en vez de solo la URL, así que el navegador enviaba las peticiones a una ruta de la propia web. Además, Vercel no dejaba guardar una variable `VITE_` como secreta. Se resolvió poniendo la URL en `frontend/.env.production` y borrando la variable de Vercel.

### Decisiones propias

**Sobre la idea**

- Ambientar la app en el universo de Expediente Abierto, pero como un proyecto independiente del proyecto final.
- Tener tres entidades relacionadas (casos, agentes y pruebas) en vez de una sola, para practicar referencias entre colecciones.

**Sobre el código**

- Un CRUD genérico en backend y frontend, para no repetir el mismo código tres veces.
- Prohibir el borrado de casos y agentes con pruebas (409) en vez de borrar en cascada, para no perder pruebas sin querer.
- Pedir una segunda revisión del proyecto con otra herramienta (Claude Code) antes de entregar, en vez de dar por bueno lo que decía la primera. Esa revisión encontró errores reales que se explican arriba.

**Sobre la estética**

Llegué al aspecto final en tres pasos:

1. **Windows 98 (98.css)**: era el estilo de partida, pero no me gustaba cómo se veía. Las barras de título tenían una letra enorme, porque 98.css da a los `h1` y `h2` un tamaño de `5rem` y `2.5rem`.
2. **Windows 98 en rosa**: pedí un toque rosa y se corrigió el tamaño de los títulos.
3. **Windows XP en rosa y después XP clásico**: preferí el estilo de Windows XP. Primero lo probé en rosa, pero lo descarté y pedí el tema Luna original con su fondo, lo más fiel posible a la realidad. Es el que se queda.

Con XP.css las pestañas pasaron a ser `<button>`, lo que arregló del todo el problema del clic en las pestañas. Al añadir los botones de minimizar se decidió ocultar las ventanas en lugar de desmontarlas, para que no se pierda lo que se está escribiendo en el formulario. El botón de cerrar no se incluyó porque cerrar la única ventana dejaría la página vacía.

**Sobre el despliegue**

- MongoDB Atlas con Network Access abierto (`0.0.0.0/0`), porque Vercel no tiene una IP fija.
- Dos proyectos de Vercel, uno para la API y otro para la web, desde el mismo repositorio.
- La URL de la API está en `frontend/.env.production` dentro del repositorio. No es un dato secreto (el navegador la necesita) y Vercel no dejaba guardar una variable `VITE_` como secreta.
- La app es pública y no tiene login, como se decidió en el plan. Si alguien deja datos raros, se restauran con `npm run seed`.

## Reflexión

**¿Qué fue más rápido gracias a la IA?**
Montar la estructura del proyecto de forma eficiente: organizar las rutas, los controladores y las conexiones entre el frontend, la API y la base de datos.

**¿Qué fue más difícil de controlar?**
Cuando sabes lo que quieres hacer y entiendes más o menos el código, trabajar con la IA es sencillo. Pero si no lo entiendes, las cosas se complican: es difícil saber si lo que ha hecho está bien o si solo lo parece.

**¿Qué errores aparecieron en el código generado?**
El que más me marcó fue un error 404 al conectar la web con la API después de desplegar. La aplicación parecía estar bien, pero al crear un caso fallaba porque la variable de entorno de Vercel estaba mal escrita. También aparecieron otros errores que la IA no había detectado en la primera versión y que se corrigieron en la revisión (ver la lista de arriba).

**¿Qué tuviste que modificar?**
Las decisiones principales fueron mías: el objetivo de la app, la estructura con tres entidades y la estética, que fui cambiando hasta quedarme con el estilo Windows XP. La IA es muy amable y siempre intenta ayudar, pero a veces escribe más código del necesario, cuando se podría hacer lo mismo con menos.

**¿Qué entendiste mejor al revisar el código?**
Que la IA organiza el proyecto de una forma distinta a la que yo estaba acostumbrada. Al revisarlo entendí otra manera de ordenar el código: por ejemplo, un único controlador y un único formulario genéricos que sirven para las tres entidades, en lugar de repetir lo mismo para cada una.

**¿Volverías a usar IA para una aplicación similar? ¿Por qué?**
Sí, totalmente. Sobre todo para gestionar el proyecto y para probar distintas estéticas y bibliotecas: en poco tiempo pude ver la app con 98.css, en rosa y con XP.css, y quedarme con la que más me gustaba.
