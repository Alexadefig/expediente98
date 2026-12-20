import { RECURSOS } from "../config/recursos.js";
import { useRecurso } from "../hooks/useRecurso.js";
import RecursoPage from "./RecursoPage.jsx";

// Las pruebas necesitan la lista de casos y de agentes para elegir en el formulario.
// Se reutiliza el mismo hook useRecurso.
function PruebasPage({ onAviso }) {
  const casos = useRecurso("casos");
  const agentes = useRecurso("agentes");

  const relaciones = {
    casos: { items: casos.items, resumen: (c) => `${c.codigo} · ${c.titulo}` },
    // Los agentes que no están en activo se marcan para que se vean al editar pruebas antiguas
    agentes: {
      items: agentes.items,
      resumen: (a) => `${RECURSOS.agentes.resumen(a)}${a.activo ? "" : " - no activo"}`,
    },
  };

  return <RecursoPage recurso="pruebas" relaciones={relaciones} onAviso={onAviso} />;
}

export default PruebasPage;
