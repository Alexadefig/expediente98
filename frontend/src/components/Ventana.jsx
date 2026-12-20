import { useState } from "react";

// Ventana de Windows XP reutilizable (estilos de XP.css).
// El botón de minimizar pliega el contenido, como haría una ventana de verdad.
// XP.css dibuja los iconos a partir del aria-label ("Minimize", "Restore"), por eso van en inglés;
// el title en español es el texto que ve el usuario al pasar el ratón.
function Ventana({ titulo, children, estado, className = "" }) {
  const [minimizada, setMinimizada] = useState(false);

  return (
    <section className={`window ${className}`}>
      <div className="title-bar">
        <h2 className="title-bar-text">{titulo}</h2>
        <div className="title-bar-controls">
          <button
            type="button"
            aria-label={minimizada ? "Restore" : "Minimize"}
            title={minimizada ? "Restaurar" : "Minimizar"}
            aria-expanded={!minimizada}
            onClick={() => setMinimizada((valor) => !valor)}
          />
        </div>
      </div>
      {/* Se oculta con "hidden" en vez de desmontarlo para no perder lo escrito en el formulario */}
      <div className="window-body" hidden={minimizada}>
        {children}
      </div>
      {estado && (
        <div className="status-bar" hidden={minimizada}>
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
