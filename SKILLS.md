# SKILLS · Técnicas y prompts reutilizables

Lo que le pedí a la IA, cómo lo pedí y qué técnica reutilizable sale de cada caso.

## 1. Encajar la idea en el enunciado

**Técnica:** pasar el enunciado completo y preguntar antes de pedir código.

**Prompt usado:**
> (Enunciado de la PEC pegado) Oye, en base a esto, ¿necesito hacer esto? Y quiero que pertenezca a este mismo universo, ¿puede ser?

**Resultado:** propuestas de entidades dentro del universo y aviso de que no debía repetir el proyecto final.

## 2. Acotar el alcance

**Técnica:** decir qué quiero combinar y fijar el marco (proyecto independiente) en vez de aceptar la primera propuesta.

**Prompts usados:**
> Puede ser mezcla para subir casos y registro de agentes y con su almacén de pruebas.

> Piensa esta PEC como una independiente.

**Resultado:** tres entidades relacionadas (casos, agentes, pruebas) con CRUD completo.

## 3. Mantener mis convenciones

**Técnica:** recordar a la IA el estilo de las entregas anteriores para que el código sea coherente.

**Prompt reutilizable:**
> Usa la misma estructura que mi API de la PEC 3 (Express 5, controllers, routes, middlewares notFound y errorHandler, respuestas { ok, mensaje, data }) y el estilo Windows 98 con 98.css del frontend. Código limpio, sin emojis y con comentarios cortos.

## 4. Evitar código repetido

**Técnica:** pedir una solución genérica cuando varias entidades se comportan igual.

**Prompt reutilizable:**
> Las tres entidades tienen el mismo CRUD. Hazme una función que cree el controlador a partir del modelo y de unas opciones (campos permitidos, filtros, populate, validaciones extra), y un formulario y una tabla en React que se generen desde una configuración de campos.

## 5. Probar lo generado

**Técnica:** no aceptar el código sin pruebas. Pedir pruebas que cubran el caso correcto y los errores.

**Prompt reutilizable:**
> Prueba el flujo completo en el navegador: crear, editar y eliminar en las tres pestañas, la validación del formulario, un código duplicado (409), borrar un caso con pruebas y qué pasa si la API no responde.

**Resultado:** salieron errores reales (pestañas que no respondían al clic, fechas con un día menos, plural incorrecto), recogidos en TASKS.md.

## 6. Entender el código

**Técnica:** preguntar por qué, no solo qué.

**Prompts reutilizables:**
> Explícame de forma simple qué hace `populate` en el controlador de pruebas y qué pasaría sin él.

> ¿Por qué hace falta el `key` en `<RecursoForm key={...}>`?

> ¿Por qué `fetch` no lanza error con un 404 y cómo lo gestiona `api.js`?

## 7. Revisión por una segunda herramienta

**Técnica:** pasar el proyecto terminado a otra herramienta (Claude Code, que puede instalar y ejecutar el código) y pedirle una revisión antes de entregar.

**Prompts usados:**
> ¿Puedes mirar el proyecto que subí?

> (Enunciado de la PEC pegado) ¿Puedes mejorar y hacer todo para este?

**Resultado:** al instalar y ejecutar de verdad salieron errores que la primera revisión no había visto: crear casos y agentes daba 500, el build de producción no compilaba y TASKS.md daba por hechas unas pruebas que no existían.

## 8. Pruebas automáticas que no dependan de mi base de datos

**Técnica:** pedir pruebas que levanten su propia base de datos temporal, para poder repetirlas cuando se quiera sin tocar Atlas.

**Prompt reutilizable:**
> Escribe pruebas de la API con `node:test` y `mongodb-memory-server`. Cubre el caso correcto de cada operación y los errores: 400 de validación, id no válido, 404, código duplicado (409) y borrado bloqueado (409).

**Resultado:** `backend/tests/api.test.js` con 15 pruebas (`npm test`). La primera ejecución encontró el error 500 al crear.

## 9. Iterar la estética mirando el resultado

**Técnica:** decir qué no me gusta de lo que veo y pedir cambios en pasos cortos, en vez de describir todo el diseño de golpe. Cada versión se publicaba y la revisaba en el navegador antes de pedir la siguiente.

**Prompts usados:**
> No me gusta mucho cómo se ve, tiene esa letra grande. Que se vea más lindo con un toque rosa.

> Mejor estilo XP.

> Déjalo con su estilo original, no rosa, el fondo del XP y todo lo clásico. Que sea muy fiel a la realidad.

**Resultado:** 98.css → 98.css rosa → XP.css rosa → XP.css clásico. Por el camino salió la causa de la letra grande (98.css da 5rem a los `h1`) y dos errores de la IA al añadir los botones de ventana: minimizar borraba lo escrito en el formulario y en la fila seleccionada no se leían los botones. Los dos se corrigieron antes de publicar.
