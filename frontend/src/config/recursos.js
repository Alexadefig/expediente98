// Descripción de cada entidad: qué campos tiene el formulario y qué columnas
// se ven en la tabla. Los componentes genéricos (RecursoForm, RecursoTabla)
// leen esta configuración, así no hace falta un formulario distinto por entidad.

// Las fechas se guardan como día (2026-12-01T00:00Z). Se muestran en UTC para que
// no aparezca el día anterior en zonas horarias por detrás de UTC
const formatoFecha = new Intl.DateTimeFormat("es-ES", { dateStyle: "medium", timeZone: "UTC" });
const fecha = (valor) => (valor ? formatoFecha.format(new Date(valor)) : "—");

// Convierte "en_investigacion" en "En investigación" para mostrarlo
const TEXTOS = {
  en_investigacion: "En investigación",
  informatica: "Informática",
  fotografia: "Fotografía",
  grabacion: "Grabación",
};
export const texto = (valor) =>
  TEXTOS[valor] ?? (valor ? valor.charAt(0).toUpperCase() + valor.slice(1) : "—");

// Opciones de un select a partir de los valores del enum del backend
const opciones = (...valores) => valores.map((valor) => ({ valor, texto: texto(valor) }));

export const RECURSOS = {
  casos: {
    titulo: "Casos",
    singular: "caso",
    campos: [
      { nombre: "codigo", etiqueta: "Código", tipo: "text", requerido: true, patron: /^EXP-\d{4}$/i, ayuda: "EXP-0000", mayusculas: true },
      { nombre: "titulo", etiqueta: "Título", tipo: "text", requerido: true, maxLongitud: 100 },
      { nombre: "descripcion", etiqueta: "Descripción", tipo: "textarea", requerido: true },
      { nombre: "ubicacion", etiqueta: "Lugar", tipo: "text" },
      { nombre: "fechaApertura", etiqueta: "Fecha de apertura", tipo: "date" },
      { nombre: "prioridad", etiqueta: "Prioridad", tipo: "select", opciones: opciones("baja", "media", "alta"), porDefecto: "media" },
      { nombre: "estado", etiqueta: "Estado", tipo: "select", opciones: opciones("abierto", "en_investigacion", "cerrado"), porDefecto: "abierto" },
    ],
    columnas: [
      { etiqueta: "Código", valor: (c) => c.codigo },
      { etiqueta: "Título", valor: (c) => c.titulo },
      { etiqueta: "Lugar", valor: (c) => c.ubicacion || "—" },
      { etiqueta: "Apertura", valor: (c) => fecha(c.fechaApertura) },
      { etiqueta: "Prioridad", valor: (c) => texto(c.prioridad) },
      { etiqueta: "Estado", valor: (c) => texto(c.estado) },
    ],
    resumen: (c) => c.codigo,
  },

  agentes: {
    titulo: "Agentes",
    singular: "agente",
    campos: [
      { nombre: "placa", etiqueta: "Placa", tipo: "text", requerido: true, patron: /^AG-\d{4}$/i, ayuda: "AG-0000", mayusculas: true },
      { nombre: "nombre", etiqueta: "Nombre", tipo: "text", requerido: true },
      { nombre: "rango", etiqueta: "Rango", tipo: "select", opciones: opciones("agente", "subinspector", "inspector", "comisario"), porDefecto: "agente" },
      { nombre: "especialidad", etiqueta: "Especialidad", tipo: "select", opciones: opciones("campo", "forense", "interrogatorios", "archivo", "informatica"), porDefecto: "campo" },
      { nombre: "email", etiqueta: "Email", tipo: "email" },
      { nombre: "fechaIngreso", etiqueta: "Fecha de ingreso", tipo: "date" },
      { nombre: "activo", etiqueta: "En activo", tipo: "checkbox", porDefecto: true },
    ],
    columnas: [
      { etiqueta: "Placa", valor: (a) => a.placa },
      { etiqueta: "Nombre", valor: (a) => a.nombre },
      { etiqueta: "Rango", valor: (a) => texto(a.rango) },
      { etiqueta: "Especialidad", valor: (a) => texto(a.especialidad) },
      { etiqueta: "Ingreso", valor: (a) => fecha(a.fechaIngreso) },
      { etiqueta: "Activo", valor: (a) => (a.activo ? "Sí" : "No") },
    ],
    resumen: (a) => `${a.placa} (${a.nombre})`,
  },

  pruebas: {
    titulo: "Almacén de pruebas",
    singular: "prueba",
    campos: [
      { nombre: "etiqueta", etiqueta: "Etiqueta", tipo: "text", requerido: true, patron: /^PR-\d{4}$/i, ayuda: "PR-0000", mayusculas: true },
      { nombre: "objeto", etiqueta: "Objeto", tipo: "text", requerido: true },
      { nombre: "descripcion", etiqueta: "Descripción", tipo: "textarea" },
      { nombre: "tipo", etiqueta: "Tipo", tipo: "select", opciones: opciones("documento", "objeto", "fotografia", "grabacion", "muestra"), porDefecto: "objeto" },
      { nombre: "ubicacion", etiqueta: "Estantería", tipo: "text", ayuda: "A-01" },
      { nombre: "fechaEntrada", etiqueta: "Fecha de entrada", tipo: "date" },
      { nombre: "estado", etiqueta: "Estado", tipo: "select", opciones: opciones("custodia", "laboratorio", "devuelta"), porDefecto: "custodia" },
      // Relaciones: las opciones se cargan de la API (casos y agentes)
      { nombre: "caso", etiqueta: "Caso", tipo: "relacion", recurso: "casos", requerido: true },
      { nombre: "agente", etiqueta: "Agente responsable", tipo: "relacion", recurso: "agentes", requerido: true },
    ],
    columnas: [
      { etiqueta: "Etiqueta", valor: (p) => p.etiqueta },
      { etiqueta: "Objeto", valor: (p) => p.objeto },
      { etiqueta: "Tipo", valor: (p) => texto(p.tipo) },
      { etiqueta: "Estantería", valor: (p) => p.ubicacion || "—" },
      { etiqueta: "Estado", valor: (p) => texto(p.estado) },
      { etiqueta: "Caso", valor: (p) => p.caso?.codigo ?? "—" },
      { etiqueta: "Responsable", valor: (p) => p.agente?.nombre ?? "—" },
    ],
    resumen: (p) => p.etiqueta,
  },
};
