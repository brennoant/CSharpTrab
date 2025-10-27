import api from "./api";

export interface OrdemServico {
  id?: number;
  veiculoId: number;
  titulo: string;
  descricaoAbertura?: string;
  dataAbertura?: string;
  dataFechamento?: string | null;
  descricaoFechamento?: string | null;
  status?: string; // "Aberta" | "Fechada"
}

const OrdemServicoService = {
  historico: async (veiculoId?: number, status?: string) => {
    const params: any = {};
    if (veiculoId) params.veiculoId = veiculoId;
    if (status) params.status = status;
    const r = await api.get<OrdemServico[]>("/os/historico", { params });
    return r.data;
  },
  abrir: async (os: { veiculoId: number; titulo: string; descricaoAbertura?: string }) => {
    const r = await api.post("/os/abrir", os);
    return r.data; // { id: number }
  },
  fechar: async (id: number, descricaoFechamento?: string) => {
    const r = await api.post(`/os/${id}/fechar`, { descricaoFechamento });
    return r.data;
  },
  abertasPorPlaca: async (placa: string) => {
    const r = await api.get<OrdemServico[]>(`/os/abertas/${encodeURIComponent(placa)}`);
    return r.data;
  },
};

export default OrdemServicoService;
