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
    <div className="escritorio min-h-screen p-4 sm:p-8">
      <div className="window ventana-principal mx-auto max-w-7xl">
        <div className="title-bar">
          <h1 className="title-bar-text">
            <img src="/favicon.svg" alt="" width="16" height="16" />
            Comisaría 98 - Gestión del departamento
          </h1>
        </div>

        <div className="window-body">
          {/* Pestañas de XP.css: cada una es un botón, así responde al clic en toda su superficie */}
          <menu role="tablist">
            {PESTANAS.map((pestana) => (
              <button
                key={pestana.id}
                type="button"
                role="tab"
                aria-selected={pestana.id === activa}
                onClick={() => setActiva(pestana.id)}
              >
                {pestana.texto}
              </button>
            ))}
          </menu>

          <div role="tabpanel">
            <Pagina onAviso={setAviso} />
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
