import { useEffect, useState } from "react";
import VeiculosService, { Veiculo } from "../services/VeiculosService";

export default function VeiculosPage() {
  const [lista, setLista] = useState<Veiculo[]>([]);
  const [form, setForm] = useState<Veiculo>({
    placa: "",
    categoria: "",
    chassi: "",
    modelo: "",
    marca: "",
    ano: new Date().getFullYear(),
  });
  const [editandoId, setEditandoId] = useState<number | null>(null);

  const carregar = async () => {
    const data = await VeiculosService.listar();
    setLista(data);
  };

  useEffect(() => { carregar(); }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: name === "ano" ? Number(value) : value }));
  };

  const salvar = async () => {
    if (editandoId) {
      await VeiculosService.atualizar(editandoId, form);
      setEditandoId(null);
    } else {
      await VeiculosService.criar(form);
    }
    setForm({ placa: "", categoria: "", chassi: "", modelo: "", marca: "", ano: new Date().getFullYear() });
    carregar();
  };

  const editar = (v: Veiculo) => {
    setForm(v);
    setEditandoId(v.id!);
  };

  const excluir = async (id?: number) => {
    if (!id) return;
    await VeiculosService.remover(id);
    carregar();
  };

  return (
    <div style={{ padding: 24, backgroundColor: "#f5f7fa", minHeight: "100vh" }}>
      <h2 style={{ color: "#1e3a8a", marginBottom: 16 }}>Veículos</h2>

      {/* Formulário */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 12,
        maxWidth: 800,
        background: "#fff",
        padding: 16,
        borderRadius: 8,
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
      }}>
        <input name="placa" placeholder="Placa" value={form.placa} onChange={onChange} style={inputStyle} />
        <input name="categoria" placeholder="Categoria" value={form.categoria} onChange={onChange} style={inputStyle} />
        <input name="chassi" placeholder="Chassi" value={form.chassi} onChange={onChange} style={inputStyle} />
        <input name="modelo" placeholder="Modelo" value={form.modelo} onChange={onChange} style={inputStyle} />
        <input name="marca" placeholder="Marca" value={form.marca} onChange={onChange} style={inputStyle} />
        <input name="ano" type="number" placeholder="Ano" value={form.ano} onChange={onChange} style={inputStyle} />
      </div>

      {/* Botões */}
      <div style={{ marginTop: 12 }}>
        <button onClick={salvar} style={btnPrimary}>
          {editandoId ? "Atualizar" : "Salvar"}
        </button>
        {editandoId && (
          <button
            onClick={() => { setEditandoId(null); setForm({ placa: "", categoria: "", chassi: "", modelo: "", marca: "", ano: new Date().getFullYear() }); }}
            style={btnSecondary}
          >
            Cancelar
          </button>
        )}
      </div>

      {/* Lista */}
      <h3 style={{ marginTop: 24, color: "#1e40af" }}>Lista de Veículos</h3>
      <ul style={{ listStyle: "none", padding: 0, maxWidth: 800 }}>
        {lista.map(v => (
          <li key={v.id} style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 12,
            background: "#fff",
            border: "1px solid #e5e7eb",
            borderRadius: 6,
            marginBottom: 8,
            boxShadow: "0 1px 3px rgba(0,0,0,0.05)"
          }}>
            <span style={{ fontWeight: 500 }}>{v.placa} — {v.marca}/{v.modelo} ({v.ano})</span>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => editar(v)} style={btnSecondary}>Editar</button>
              <button onClick={() => excluir(v.id)} style={btnDanger}>Excluir</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "8px 10px",
  borderRadius: 4,
  border: "1px solid #cbd5e1",
  outline: "none"
};

const btnPrimary: React.CSSProperties = {
  backgroundColor: "#1e40af",
  color: "#fff",
  padding: "8px 16px",
  border: "none",
  borderRadius: 4,
  cursor: "pointer",
  marginRight: 8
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
  padding: "8px 16px",
  border: "none",
  borderRadius: 4,
  cursor: "pointer"
};
