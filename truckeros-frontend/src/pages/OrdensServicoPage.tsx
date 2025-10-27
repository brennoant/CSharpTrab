import { useEffect, useState } from "react";
import OrdemServicoService, { OrdemServico } from "../services/OrdemServicoService";

export default function OrdensServicoPage() {
  const [historico, setHistorico] = useState<OrdemServico[]>([]);
  const [novo, setNovo] = useState<{ veiculoId: number; titulo: string; descricaoAbertura?: string }>({
    veiculoId: 0,
    titulo: "",
    descricaoAbertura: "",
  });
  const [filtro, setFiltro] = useState<{ veiculoId?: number; status?: string }>({});

  const carregar = async () => {
    const data = await OrdemServicoService.historico(filtro.veiculoId, filtro.status);
    setHistorico(data);
  };

  useEffect(() => { carregar(); }, [filtro]);

  const abrir = async () => {
    await OrdemServicoService.abrir(novo);
    setNovo({ veiculoId: 0, titulo: "", descricaoAbertura: "" });
    carregar();
  };

  const fechar = async (id: number) => {
    const desc = prompt("Descrição de fechamento (opcional):") || "";
    await OrdemServicoService.fechar(id, desc);
    carregar();
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Ordens de Serviço</h2>

      <h3>Abrir nova OS</h3>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, maxWidth: 800 }}>
        <input type="number" placeholder="Veículo ID" value={novo.veiculoId} onChange={e => setNovo({ ...novo, veiculoId: Number(e.target.value) })} />
        <input placeholder="Título" value={novo.titulo} onChange={e => setNovo({ ...novo, titulo: e.target.value })} />
        <input placeholder="Descrição" value={novo.descricaoAbertura} onChange={e => setNovo({ ...novo, descricaoAbertura: e.target.value })} />
      </div>
      <div style={{ marginTop: 8 }}>
        <button onClick={abrir}>Abrir</button>
      </div>

      <h3 style={{ marginTop: 16 }}>Filtro</h3>
      <div style={{ display: "flex", gap: 8 }}>
        <input type="number" placeholder="Veículo ID" value={filtro.veiculoId ?? ""} onChange={e => setFiltro(f => ({ ...f, veiculoId: e.target.value ? Number(e.target.value) : undefined }))} />
        <select value={filtro.status ?? ""} onChange={e => setFiltro(f => ({ ...f, status: e.target.value || undefined }))}>
          <option value="">(todos)</option>
          <option value="Aberta">Aberta</option>
          <option value="Fechada">Fechada</option>
        </select>
        <button onClick={carregar}>Aplicar</button>
      </div>

      <h3 style={{ marginTop: 16 }}>Histórico</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {historico.map(o => (
          <li key={o.id} style={{ display: "flex", gap: 8, alignItems: "center", padding: 8, border: "1px solid #ddd", marginBottom: 8 }}>
            <span>#{o.id} • Veículo {o.veiculoId} • {o.titulo} • {o.status}</span>
            {o.status === "Aberta" && <button onClick={() => fechar(o.id!)} style={{ color: "red" }}>Fechar</button>}
          </li>
        ))}
      </ul>
    </div>
  );
}
