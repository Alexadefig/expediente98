// Todas las peticiones a la API están en este archivo.
// La URL base viene de la variable de entorno VITE_API_URL (archivo .env).
const API_URL = import.meta.env.VITE_API_URL;

// Hace la petición y devuelve el cuerpo de la respuesta.
// Si algo falla, lanza un error con un mensaje claro.
async function peticion(ruta, opciones = {}) {
  if (!API_URL) {
    throw new Error("Falta la variable VITE_API_URL en el archivo .env");
  }

  let respuesta;
  try {
    respuesta = await fetch(`${API_URL}/api/${ruta}`, {
      ...opciones,
      headers: { "Content-Type": "application/json" },
    });
  } catch {
    throw new Error("No se pudo conectar con el servidor.");
  }

  const cuerpo = await respuesta.json().catch(() => null);

  // fetch no lanza error con respuestas 400, 404 o 500: lo comprobamos nosotros
  if (!respuesta.ok) {
    const mensaje = cuerpo?.mensaje ?? `Error del servidor (HTTP ${respuesta.status})`;
    // Los errores de validación de la API traen la lista de campos incorrectos
    const detalles = Array.isArray(cuerpo?.detalles) ? `: ${cuerpo.detalles.join(", ")}` : "";
    throw new Error(mensaje + detalles);
  }

  return cuerpo;
}

// Las tres entidades (casos, agentes, pruebas) usan las mismas cuatro operaciones.
// "recurso" es el nombre de la colección en la URL: /api/casos, /api/agentes...

// GET /api/:recurso
export async function listar(recurso) {
  const cuerpo = await peticion(recurso);
  return cuerpo.data;
}

// POST /api/:recurso
export async function crear(recurso, datos) {
  const cuerpo = await peticion(recurso, { method: "POST", body: JSON.stringify(datos) });
  return cuerpo.data;
}

// PUT /api/:recurso/:id
export async function actualizar(recurso, id, datos) {
  const cuerpo = await peticion(`${recurso}/${id}`, { method: "PUT", body: JSON.stringify(datos) });
  return cuerpo.data;
}

// DELETE /api/:recurso/:id
export async function eliminar(recurso, id) {
  await peticion(`${recurso}/${id}`, { method: "DELETE" });
}
