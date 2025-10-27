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
    <div style={{ padding: 16 }}>
      <h2>Veículos</h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, maxWidth: 800 }}>
        <input name="placa" placeholder="Placa" value={form.placa} onChange={onChange} />
        <input name="categoria" placeholder="Categoria" value={form.categoria} onChange={onChange} />
        <input name="chassi" placeholder="Chassi" value={form.chassi} onChange={onChange} />
        <input name="modelo" placeholder="Modelo" value={form.modelo} onChange={onChange} />
        <input name="marca" placeholder="Marca" value={form.marca} onChange={onChange} />
        <input name="ano" type="number" placeholder="Ano" value={form.ano} onChange={onChange} />
      </div>
      <div style={{ marginTop: 8 }}>
        <button onClick={salvar}>{editandoId ? "Atualizar" : "Salvar"}</button>
        {editandoId && <button onClick={() => { setEditandoId(null); setForm({ placa: "", categoria: "", chassi: "", modelo: "", marca: "", ano: new Date().getFullYear() }); }} style={{ marginLeft: 8 }}>Cancelar</button>}
      </div>

      <h3 style={{ marginTop: 16 }}>Lista</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {lista.map(v => (
          <li key={v.id} style={{ display: "flex", gap: 8, alignItems: "center", padding: 8, border: "1px solid #ddd", marginBottom: 8 }}>
            <span>{v.placa} - {v.marca}/{v.modelo} ({v.ano})</span>
            <button onClick={() => editar(v)}>Editar</button>
            <button onClick={() => excluir(v.id)} style={{ color: "red" }}>Excluir</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
