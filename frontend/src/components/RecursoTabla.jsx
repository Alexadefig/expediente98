// Tabla genérica con aspecto de lista de Windows XP (estilos en index.css). Las columnas vienen de config/recursos.js
function RecursoTabla({ columnas, items, seleccionadoId, onEditar, onEliminar }) {
  return (
    <div className="sunken-panel max-h-[60vh] overflow-auto">
      <table className="interactive w-full">
        <thead>
          <tr>
            {columnas.map((columna) => (
              <th key={columna.etiqueta}>{columna.etiqueta}</th>
            ))}
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item._id} className={item._id === seleccionadoId ? "highlighted" : ""}>
              {columnas.map((columna) => (
                <td key={columna.etiqueta}>{columna.valor(item)}</td>
              ))}
              <td>
                <div className="flex gap-1">
                  <button type="button" className="min-w-0 px-2" onClick={() => onEditar(item)}>
                    Editar
                  </button>
                  <button type="button" className="min-w-0 px-2" onClick={() => onEliminar(item)}>
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecursoTabla;
