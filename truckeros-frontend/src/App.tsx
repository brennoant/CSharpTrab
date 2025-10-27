import { useState } from "react";
import VeiculosPage from "./pages/VeiculosPage";
import OrdensServicoPage from "./pages/OrdensServicoPage";

export default function App() {
  const [tab, setTab] = useState<"veiculos" | "os">("veiculos");
  return (
    <div style={{ padding: 16 }}>
      <nav style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <button onClick={() => setTab("veiculos")} disabled={tab==="veiculos"}>Veículos</button>
        <button onClick={() => setTab("os")} disabled={tab==="os"}>Ordens de Serviço</button>
      </nav>
      {tab === "veiculos" ? <VeiculosPage /> : <OrdensServicoPage />}
    </div>
  );
}
