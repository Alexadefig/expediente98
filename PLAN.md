# PLAN · Comisaría 98

## Objetivo

Crear una mini aplicación fullstack con CRUD completo, usando IA de forma crítica, ambientada en el universo de Expediente Abierto: el programa interno con el que la comisaría gestiona sus casos, su personal y su almacén de pruebas.

## Alcance

Incluido:

- CRUD completo de tres entidades desde la interfaz.
- Relación de las pruebas con un caso y un agente.
- Validación en el backend (Mongoose) y en el frontend (antes de enviar).
- Estados de carga y error, búsqueda en el listado.
- Despliegue en Vercel (frontend y API) con MongoDB Atlas.

Fuera de alcance:

- Usuarios, login y permisos.
- Subida de imágenes.
- Paginación (los listados son pequeños).

## Entidades y campos

| Entidad | Campos | Reglas |
|---|---|---|
| Caso | codigo, titulo, descripcion, ubicacion, fechaApertura, prioridad, estado | codigo único `EXP-0000`; titulo y descripcion obligatorios; prioridad baja/media/alta; estado abierto/en_investigacion/cerrado |
| Agente | placa, nombre, rango, especialidad, email, fechaIngreso, activo | placa única `AG-0000`; nombre obligatorio; email con formato válido |
| Prueba | etiqueta, objeto, descripcion, tipo, ubicacion, fechaEntrada, estado, caso, agente | etiqueta única `PR-0000`; objeto, caso y agente obligatorios; caso y agente deben existir |

Relaciones: un caso tiene muchas pruebas; un agente es responsable de muchas pruebas.

## Fases

1. **Planificación**: idea, entidades, campos y relaciones.
2. **Backend**: modelos, controlador CRUD genérico, rutas, errores, datos de ejemplo.
3. **Pruebas de la API**: `requests.http`, colección de Postman y pruebas del controlador.
4. **Frontend**: servicio de API, hook, componentes genéricos y pestañas.
5. **Pruebas de la interfaz**: crear, editar, eliminar y casos de error en el navegador.
6. **Documentación**: README, reflexión y archivos de trabajo con IA.
7. **Despliegue** en Vercel y comprobación con datos reales.

## Decisiones principales

| Decisión | Motivo |
|---|---|
| Controlador y rutas CRUD genéricos | Las tres entidades funcionan igual; se escribe la lógica una vez y cada entidad solo declara sus campos y reglas |
| Formulario y tabla generados desde una configuración | Evita tres formularios casi idénticos y facilita añadir campos |
| Bloquear el borrado de casos y agentes con pruebas (409) | Evita pruebas huérfanas; borrar en cascada podría eliminar datos sin querer |
| Comprobar en el backend que el caso y el agente existen | Un id con formato correcto puede no corresponder a ningún documento |
| `populate` en las pruebas | La tabla muestra el código del caso y el nombre del agente sin peticiones extra |
| Fechas sin hora mostradas en UTC | Evita que aparezca el día anterior en zonas horarias por detrás de UTC |
| Pestañas sin React Router | Solo hay una pantalla por entidad; no hace falta navegación por URL |
| Estética de Windows XP clásico (XP.css, tema Luna) | La app se presenta como el programa de escritorio de una comisaría de principios de los 2000. Se probaron Windows 98 y un tema rosa antes de quedarse con XP original |
