import { useEffect, useState } from "react";

const formatoHora = new Intl.DateTimeFormat("es-ES", { hour: "2-digit", minute: "2-digit" });

// Barra de tareas de Windows XP: botón de inicio, la ventana abierta y el reloj.
// Es decorativa salvo el botón de la ventana, que la restaura si está minimizada.
function BarraTareas({ titulo, minimizada, onAlternar }) {
  const [ahora, setAhora] = useState(() => new Date());

  // El reloj se actualiza cada 15 segundos para no ir un minuto por detrás
  useEffect(() => {
    const id = setInterval(() => setAhora(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="barra-tareas">
      <span className="boton-inicio" aria-hidden="true">
        inicio
      </span>
      <button
        type="button"
        className={`tarea ${minimizada ? "" : "tarea-activa"}`}
        aria-pressed={!minimizada}
        onClick={onAlternar}
      >
        <img src="/favicon.svg" alt="" width="16" height="16" />
        {titulo}
      </button>
      <time className="bandeja" dateTime={ahora.toISOString()}>
        {formatoHora.format(ahora)}
      </time>
    </footer>
  );
}

export default BarraTareas;
