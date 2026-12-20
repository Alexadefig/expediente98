// Ventana de Windows XP reutilizable (estilos de XP.css y tema rosa de index.css)
function Ventana({ titulo, children, estado, className = "" }) {
  return (
    <section className={`window ${className}`}>
      <div className="title-bar">
        <h2 className="title-bar-text">{titulo}</h2>
      </div>
      <div className="window-body">{children}</div>
      {estado && (
        <div className="status-bar">
          {estado.map((textoEstado) => (
            <p key={textoEstado} className="status-bar-field">
              {textoEstado}
            </p>
          ))}
        </div>
      )}
    </section>
  );
}

export default Ventana;
