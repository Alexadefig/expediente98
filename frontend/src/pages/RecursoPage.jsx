import { useState } from "react";
import EstadoCarga from "../components/EstadoCarga.jsx";
import RecursoForm from "../components/RecursoForm.jsx";
import RecursoTabla from "../components/RecursoTabla.jsx";
import Ventana from "../components/Ventana.jsx";
import { RECURSOS } from "../config/recursos.js";
import { useRecurso } from "../hooks/useRecurso.js";

// Página genérica: formulario a la izquierda y tabla a la derecha.
// "relaciones" lleva las listas que necesitan los selects (por ejemplo, casos y agentes)
function RecursoPage({ recurso, relaciones, onAviso }) {
  const config = RECURSOS[recurso];
  const { items, cargando, error, reintentar, crearItem, actualizarItem, eliminarItem } =
    useRecurso(recurso);
  const [editando, setEditando] = useState(null);
  const [busqueda, setBusqueda] = useState("");

  // Filtra por cualquier columna visible
  const termino = busqueda.trim().toLowerCase();
  const filtrados = termino
    ? items.filter((item) =>
        config.columnas.some((columna) => String(columna.valor(item)).toLowerCase().includes(termino)),
      )
    : items;

  // POST o PUT según si se está editando
  const guardar = async (datos) => {
    if (editando) {
      const actualizado = await actualizarItem(editando._id, datos);
      setEditando(null);
      onAviso(`${config.resumen(actualizado)} actualizado`);
    } else {
      const nuevo = await crearItem(datos);
      onAviso(`${config.resumen(nuevo)} creado`);
    }
  };

  // DELETE con confirmación. Si la API lo impide (409), se muestra el motivo
  const borrar = async (item) => {
    if (!window.confirm(`¿Eliminar ${config.resumen(item)}?`)) return;
    try {
      await eliminarItem(item._id);
      if (editando?._id === item._id) setEditando(null);
      onAviso(`${config.resumen(item)} eliminado`);
    } catch (err) {
      onAviso(`Error: ${err.message}`);
      window.alert(err.message);
    }
  };

  return (
    <div className="grid items-start gap-4 lg:grid-cols-[20rem_1fr]">
      <Ventana titulo={editando ? `Editar ${config.resumen(editando)}` : `Nuevo ${config.singular}`}>
        {/* key reinicia el formulario al pasar de crear a editar o de un elemento a otro */}
        <RecursoForm
          key={editando?._id ?? "nuevo"}
          campos={config.campos}
          item={editando}
          relaciones={relaciones}
          onGuardar={guardar}
          onCancelar={() => setEditando(null)}
        />
      </Ventana>

      <Ventana
        titulo={config.titulo}
        estado={[
          cargando ? "Cargando..." : error ? "Sin conexión" : `${filtrados.length} de ${items.length} registros`,
        ]}
      >
        <div className="field-row mb-3">
          <label htmlFor={`buscar-${recurso}`}>Buscar:</label>
          <input
            id={`buscar-${recurso}`}
            type="search"
            className="flex-1"
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
          />
        </div>

        <EstadoCarga
          cargando={cargando}
          error={error}
          vacio={filtrados.length === 0}
          onReintentar={reintentar}
          textoVacio={items.length === 0 ? `No hay ${config.titulo.toLowerCase()} todavía.` : "Ningún resultado."}
        />

        {!cargando && !error && filtrados.length > 0 && (
          <RecursoTabla
            columnas={config.columnas}
            items={filtrados}
            seleccionadoId={editando?._id}
            onEditar={setEditando}
            onEliminar={borrar}
          />
        )}
      </Ventana>
    </div>
  );
}

export default RecursoPage;
