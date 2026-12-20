import { useState } from "react";
import AgentesPage from "./pages/AgentesPage.jsx";
import CasosPage from "./pages/CasosPage.jsx";
import PruebasPage from "./pages/PruebasPage.jsx";

const PESTANAS = [
  { id: "casos", texto: "Casos", Pagina: CasosPage },
  { id: "agentes", texto: "Agentes", Pagina: AgentesPage },
  { id: "pruebas", texto: "Almacén de pruebas", Pagina: PruebasPage },
];

function App() {
  const [activa, setActiva] = useState("casos");
  const [aviso, setAviso] = useState("Listo");
  const { Pagina } = PESTANAS.find((pestana) => pestana.id === activa);

  return (
    <div className="min-h-screen bg-[#008080] p-4 sm:p-6">
      <div className="window mx-auto max-w-7xl">
        <div className="title-bar">
          <h1 className="title-bar-text">Comisaría 98 - Gestión del departamento</h1>
        </div>

        <div className="window-body">
          {/* Pestañas de 98.css */}
          <menu role="tablist">
            {PESTANAS.map((pestana) => (
              // El clic se recoge en toda la pestaña, no solo en el texto
              <li
                key={pestana.id}
                role="tab"
                aria-selected={pestana.id === activa}
                onClick={(event) => {
                  event.preventDefault();
                  setActiva(pestana.id);
                }}
              >
                <a href={`#${pestana.id}`}>{pestana.texto}</a>
              </li>
            ))}
          </menu>

          <div className="window" role="tabpanel">
            <div className="window-body bg-[#c0c0c0]">
              <Pagina onAviso={setAviso} />
            </div>
          </div>
        </div>

        <div className="status-bar">
          <p className="status-bar-field" role="status">
            {aviso}
          </p>
          <p className="status-bar-field">Expediente Abierto · Departamento de Investigación</p>
        </div>
      </div>
    </div>
  );
}

export default App;
