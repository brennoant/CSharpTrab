namespace TruckerOS.Models
{
    public class OrdemServico
    {
        public int? Id { get; set; }
        public int VeiculoId { get; set; }

        public string Titulo { get; set; } = string.Empty;
        public string? DescricaoAbertura { get; set; }

        public DateTime DataAbertura { get; set; }
        public DateTime? DataFechamento { get; set; }

        public string? DescricaoFechamento { get; set; }

        /// <summary>
        /// Use "Aberta" ou "Fechada" (string simples para casar com a tabela).
        /// </summary>
        public string Status { get; set; } = "Aberta";
    }
}
