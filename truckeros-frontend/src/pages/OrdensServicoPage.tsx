import { useEffect, useState } from "react";
import OrdemServicoService, { OrdemServico } from "../services/OrdemServicoService";

export default function OrdensServicoPage() {
  const [lista, setLista] = useState<OrdemServico[]>([]);
  const [form, setForm] = useState<{ veiculoId: number; titulo: string; descricaoAbertura?: string }>({
    veiculoId: 0,
    titulo: "",
    descricaoAbertura: "",
  });
  const [filtro, setFiltro] = useState<{ veiculoId?: number; status?: string }>({});

  const carregar = async () => {
    const data = await OrdemServicoService.historico(filtro.veiculoId, filtro.status);
    setLista(data);
  };

  useEffect(() => { carregar(); }, [filtro]);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: name === "veiculoId" ? Number(value) : value }));
  };

  const abrir = async () => {
    if (!form.veiculoId || !form.titulo) {
      alert("Veículo e título são obrigatórios.");
      return;
    }
    await OrdemServicoService.abrir(form);
    setForm({ veiculoId: 0, titulo: "", descricaoAbertura: "" });
    carregar();
  };

  const fechar = async (id: number) => {
    const desc = prompt("Descrição de fechamento (opcional):") || "";
    await OrdemServicoService.fechar(id, desc);
    carregar();
  };

  return (
    <div style={{ padding: 24, backgroundColor: "#f5f7fa", minHeight: "100vh" }}>
      <h2 style={{ color: "#1e3a8a", marginBottom: 16 }}>Ordens de Serviço</h2>

      {/* Abrir nova OS */}
      <div style={{
        background: "#fff",
        padding: 16,
        borderRadius: 8,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        maxWidth: 800,
        marginBottom: 20
      }}>
        <h3 style={{ marginBottom: 12, color: "#1e40af" }}>Abrir nova OS</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
          <input
            name="veiculoId"
            type="number"
            placeholder="Veículo ID"
            value={form.veiculoId || ""}
            onChange={onChange}
            style={inputStyle}
          />
          <input
            name="titulo"
            placeholder="Título"
            value={form.titulo}
            onChange={onChange}
            style={inputStyle}
          />
          <input
            name="descricaoAbertura"
            placeholder="Descrição"
            value={form.descricaoAbertura || ""}
            onChange={onChange}
            style={inputStyle}
          />
        </div>
        <div style={{ marginTop: 12 }}>
          <button onClick={abrir} style={btnPrimary}>Abrir OS</button>
        </div>
      </div>

      {/* Filtro */}
      <div style={{
        background: "#fff",
        padding: 16,
        borderRadius: 8,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        maxWidth: 800,
        marginBottom: 20
      }}>
        <h3 style={{ marginBottom: 12, color: "#1e40af" }}>Filtro</h3>
        <div style={{ display: "flex", gap: 12 }}>
          <input
            type="number"
            placeholder="Veículo ID"
            value={filtro.veiculoId ?? ""}
            onChange={e => setFiltro(f => ({ ...f, veiculoId: e.target.value ? Number(e.target.value) : undefined }))}
            style={inputStyle}
          />
          <select
            value={filtro.status ?? ""}
            onChange={e => setFiltro(f => ({ ...f, status: e.target.value || undefined }))}
            style={inputStyle}
          >
            <option value="">(todos)</option>
            <option value="Aberta">Aberta</option>
            <option value="Fechada">Fechada</option>
          </select>
          <button onClick={carregar} style={btnSecondary}>Aplicar</button>
        </div>
      </div>

      {/* Histórico */}
      <div style={{
        background: "#fff",
        padding: 16,
        borderRadius: 8,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        maxWidth: 800
      }}>
        <h3 style={{ marginBottom: 12, color: "#1e40af" }}>Histórico</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {lista.map(o => (
            <li
              key={o.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: 12,
                background: "#f9fafb",
                border: "1px solid #e5e7eb",
                borderRadius: 6,
                marginBottom: 8
              }}
            >
              <span>
                <b>#{o.id}</b> • Veículo {o.veiculoId} • {o.titulo} • 
                <span style={{ color: o.status === "Aberta" ? "#1e40af" : "#065f46", fontWeight: 600 }}> {o.status}</span>
              </span>
              {o.status === "Aberta" && (
                <button onClick={() => fechar(o.id!)} style={btnDanger}>Fechar</button>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "8px 10px",
  borderRadius: 4,
  border: "1px solid #cbd5e1",
  outline: "none",
  flex: 1
};

const btnPrimary: React.CSSProperties = {
  backgroundColor: "#1e40af",
  color: "#fff",
  padding: "8px 16px",
  border: "none",
  borderRadius: 4,
  cursor: "pointer"
};

const btnSecondary: React.CSSProperties = {
  backgroundColor: "#e5e7eb",
  color: "#1e3a8a",
  padding: "8px 16px",
  border: "none",
  borderRadius: 4,
  cursor: "pointer"
};

const btnDanger: React.CSSProperties = {
  backgroundColor: "#dc2626",
  color: "#fff",
  padding: "6px 12px",
  border: "none",
  borderRadius: 4,
  cursor: "pointer"
};
