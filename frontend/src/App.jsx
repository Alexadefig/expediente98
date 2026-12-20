import { useState } from "react";
import BarraTareas from "./components/BarraTareas.jsx";
import AgentesPage from "./pages/AgentesPage.jsx";
import CasosPage from "./pages/CasosPage.jsx";
import PruebasPage from "./pages/PruebasPage.jsx";

const PESTANAS = [
  { id: "casos", texto: "Casos", Pagina: CasosPage },
  { id: "agentes", texto: "Agentes", Pagina: AgentesPage },
  { id: "pruebas", texto: "Almacén de pruebas", Pagina: PruebasPage },
];

const TITULO = "Comisaría 98";

function App() {
  const [activa, setActiva] = useState("casos");
  const [aviso, setAviso] = useState("Listo");
  const [maximizada, setMaximizada] = useState(false);
  const [minimizada, setMinimizada] = useState(false);
  const { Pagina } = PESTANAS.find((pestana) => pestana.id === activa);

  return (
    <div className="escritorio">
      {/* Al minimizar, la ventana se oculta con "hidden" y no se desmonta:
          así no se pierden los datos del formulario ni la pestaña abierta */}
      <main className={`zona-ventanas ${maximizada ? "" : "p-4 sm:p-8"}`} hidden={minimizada}>
        <div className={`window ventana-principal mx-auto ${maximizada ? "maximizada" : "max-w-7xl"}`}>
          <div className="title-bar">
            <h1 className="title-bar-text">
              <img src="/favicon.svg" alt="" width="16" height="16" />
              {TITULO} - Gestión del departamento
            </h1>
            {/* XP.css dibuja los iconos según el aria-label, que por eso va en inglés */}
            <div className="title-bar-controls">
              <button type="button" aria-label="Minimize" title="Minimizar" onClick={() => setMinimizada(true)} />
              <button
                type="button"
                aria-label={maximizada ? "Restore" : "Maximize"}
                title={maximizada ? "Restaurar" : "Maximizar"}
                onClick={() => setMaximizada((valor) => !valor)}
              />
            </div>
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
      </main>

      <BarraTareas titulo={TITULO} minimizada={minimizada} onAlternar={() => setMinimizada((valor) => !valor)} />
    </div>
  );
}

export default App;
