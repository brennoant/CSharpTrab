import api from "./api";

export interface Veiculo {
  id?: number;
  placa: string;
  categoria: string;
  chassi: string;
  modelo: string;
  marca: string;
  ano: number;
}

const VeiculosService = {
  listar: async () => {
    const r = await api.get<Veiculo[]>("/veiculos");
    return r.data;
  },
  criar: async (v: Veiculo) => {
    const r = await api.post("/veiculos", v);
    return r.data;
  },
  atualizar: async (id: number, v: Veiculo) => {
    const r = await api.put(`/veiculos/${id}`, v);
    return r.data;
  },
  remover: async (id: number) => {
    const r = await api.delete(`/veiculos/${id}`);
    return r.data;
  },
};

export default VeiculosService;
