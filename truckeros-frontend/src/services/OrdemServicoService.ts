import api from "./api";

export interface OrdemServico {
  id?: number;
  veiculoId: number;
  titulo: string;
  descricaoAbertura?: string;
  dataAbertura?: string;
  dataFechamento?: string;
  descricaoFechamento?: string;
  status: string;
}

const OrdemServicoService = {
  historico: async (veiculoId?: number, status?: string): Promise<OrdemServico[]> => {
    const res = await api.get("/os/historico", {
      params: { veiculoId, status },
    });
    return res.data;
  },

  abrir: async (os: Omit<OrdemServico, "id" | "status">): Promise<void> => {
    await api.post("/os/abrir", os);
  },

  fechar: async (id: number, descricaoFechamento?: string): Promise<void> => {
    await api.post(`/os/${id}/fechar`, { descricaoFechamento });
  },
};

export default OrdemServicoService;
