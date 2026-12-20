// Muestra el mensaje de carga, el de error (con botón de reintento) o el de lista vacía.
// Si no hay nada que mostrar, devuelve null y se ve el contenido normal.
function EstadoCarga({ cargando, error, vacio, onReintentar, textoVacio }) {
  if (cargando) {
    return (
      <p role="status" className="p-6 text-center text-sm">
        Cargando…
      </p>
    );
  }

  if (error) {
    return (
      <div role="alert" className="flex flex-col items-center gap-3 p-6 text-center">
        <p className="text-sm font-bold">No se pudieron cargar los datos.</p>
        <p>{error}</p>
        <button type="button" onClick={onReintentar}>
          Reintentar
        </button>
      </div>
    );
  }

  if (vacio) {
    return <p className="p-6 text-center">{textoVacio}</p>;
  }

  return null;
}

export default EstadoCarga;
