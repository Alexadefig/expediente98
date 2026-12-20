import { useState } from "react";

const EMAIL = /^\S+@\S+\.\S+$/;

// Valor inicial de cada campo: el del elemento que se edita o el valor por defecto
function valoresIniciales(campos, item) {
  return Object.fromEntries(
    campos.map((campo) => {
      const valor = item?.[campo.nombre];
      if (campo.tipo === "checkbox") return [campo.nombre, valor ?? campo.porDefecto ?? false];
      // Las relaciones llegan de la API como objeto ({ _id, codigo... }); el select necesita el id
      if (campo.tipo === "relacion") return [campo.nombre, valor?._id ?? valor ?? ""];
      // El input date necesita "2026-12-01"
      if (campo.tipo === "date") return [campo.nombre, valor ? valor.slice(0, 10) : ""];
      return [campo.nombre, valor ?? campo.porDefecto ?? ""];
    }),
  );
}

// Comprueba los campos antes de enviar, con las mismas reglas que el backend
function validar(campos, valores) {
  const errores = [];
  campos.forEach((campo) => {
    const valor = valores[campo.nombre];
    const vacio = typeof valor === "string" ? valor.trim() === "" : valor == null;
    if (campo.requerido && vacio) errores.push(`${campo.etiqueta} es obligatorio`);
    if (!vacio && campo.patron && !campo.patron.test(valor.trim())) {
      errores.push(`${campo.etiqueta} debe tener el formato ${campo.ayuda}`);
    }
    if (!vacio && campo.maxLongitud && valor.trim().length > campo.maxLongitud) {
      errores.push(`${campo.etiqueta} no puede superar ${campo.maxLongitud} caracteres`);
    }
    if (!vacio && campo.tipo === "email" && !EMAIL.test(valor.trim())) {
      errores.push(`${campo.etiqueta} no es válido`);
    }
  });
  return errores;
}

// Prepara los datos para la API.
// Al crear, los campos vacíos no se envían. Al editar se envían vacíos para poder borrarlos.
function prepararDatos(campos, valores, editando) {
  const datos = {};
  campos.forEach((campo) => {
    let valor = valores[campo.nombre];
    if (typeof valor === "string") {
      valor = valor.trim();
      if (campo.mayusculas) valor = valor.toUpperCase();
      if (valor === "") {
        if (!editando) return;
        valor = campo.tipo === "date" ? null : "";
      }
    }
    datos[campo.nombre] = valor;
  });
  return datos;
}

// Formulario controlado y genérico: los campos vienen de config/recursos.js.
// Sirve para crear (sin item) y para editar (con item).
function RecursoForm({ campos, item, relaciones = {}, onGuardar, onCancelar }) {
  const [valores, setValores] = useState(() => valoresIniciales(campos, item));
  const [errores, setErrores] = useState([]);
  const [enviando, setEnviando] = useState(false);
  const editando = Boolean(item);

  // Un solo manejador para todos los campos, usando su atributo name
  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setValores((anteriores) => ({ ...anteriores, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const erroresLocales = validar(campos, valores);
    setErrores(erroresLocales);
    if (erroresLocales.length > 0) return;

    setEnviando(true);
    try {
      await onGuardar(prepararDatos(campos, valores, editando));
      // Tras crear, el formulario se vacía para poder añadir otro
      if (!editando) setValores(valoresIniciales(campos));
    } catch (err) {
      // Errores de la API, por ejemplo un código repetido o un borrado no permitido
      setErrores([err.message]);
    } finally {
      setEnviando(false);
    }
  };

  const renderCampo = (campo) => {
    const props = { id: campo.nombre, name: campo.nombre, onChange: handleChange };

    if (campo.tipo === "checkbox") {
      return (
        <div key={campo.nombre} className="field-row">
          <input {...props} type="checkbox" checked={valores[campo.nombre]} />
          <label htmlFor={campo.nombre}>{campo.etiqueta}</label>
        </div>
      );
    }

    let control;
    if (campo.tipo === "textarea") {
      control = <textarea {...props} rows={3} value={valores[campo.nombre]} />;
    } else if (campo.tipo === "select") {
      control = (
        <select {...props} value={valores[campo.nombre]}>
          {campo.opciones.map((opcion) => (
            <option key={opcion.valor} value={opcion.valor}>
              {opcion.texto}
            </option>
          ))}
        </select>
      );
    } else if (campo.tipo === "relacion") {
      const relacion = relaciones[campo.recurso] ?? { items: [], resumen: () => "" };
      control = (
        <select {...props} value={valores[campo.nombre]}>
          <option value="">— Selecciona —</option>
          {relacion.items.map((opcion) => (
            <option key={opcion._id} value={opcion._id}>
              {relacion.resumen(opcion)}
            </option>
          ))}
        </select>
      );
    } else {
      control = (
        <input
          {...props}
          type={campo.tipo}
          placeholder={campo.ayuda}
          maxLength={campo.maxLongitud}
          value={valores[campo.nombre]}
        />
      );
    }

    return (
      <div key={campo.nombre} className="field-row-stacked">
        <label htmlFor={campo.nombre}>
          {campo.etiqueta}
          {campo.requerido && " *"}
        </label>
        {control}
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
      {errores.length > 0 && (
        <ul role="alert" className="list-inside list-disc border border-red-700 bg-red-50 p-2 text-red-800">
          {errores.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      )}

      {campos.map(renderCampo)}

      <p>* Campos obligatorios</p>

      <div className="flex justify-end gap-2">
        {editando && (
          <button type="button" onClick={onCancelar} disabled={enviando}>
            Cancelar
          </button>
        )}
        <button type="submit" disabled={enviando}>
          {enviando ? "Guardando..." : editando ? "Guardar cambios" : "Crear"}
        </button>
      </div>
    </form>
  );
}

export default RecursoForm;
