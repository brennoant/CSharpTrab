import { useState } from "react";
import VeiculosPage from "./pages/VeiculosPage";
import OrdensServicoPage from "./pages/OrdensServicoPage";

export default function App() {
  const [pagina, setPagina] = useState<"veiculos" | "os">("veiculos");

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f5f7fa", minHeight: "100vh" }}>
      {/* Barra de Navegação */}
      <header
        style={{
          backgroundColor: "#1e3a8a",
          color: "#fff",
          padding: "12px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >
        <h1 style={{ margin: 0, fontSize: 20 }}>TruckerOS</h1>
        <nav style={{ display: "flex", gap: 12 }}>
          <button
            onClick={() => setPagina("veiculos")}
            style={pagina === "veiculos" ? btnNavActive : btnNav}
          >
            Veículos
          </button>
          <button
            onClick={() => setPagina("os")}
            style={pagina === "os" ? btnNavActive : btnNav}
          >
            Ordens de Serviço
          </button>
        </nav>
      </header>

      {/* Conteúdo */}
      <main style={{ padding: 24 }}>
        {pagina === "veiculos" && <VeiculosPage />}
        {pagina === "os" && <OrdensServicoPage />}
      </main>
    </div>
  );
}

const btnNav: React.CSSProperties = {
  background: "transparent",
  color: "#fff",
  border: "1px solid #fff",
  padding: "6px 12px",
  borderRadius: 4,
  cursor: "pointer"
};

const btnNavActive: React.CSSProperties = {
  ...btnNav,
  background: "#3b82f6",
  borderColor: "#3b82f6"
};
