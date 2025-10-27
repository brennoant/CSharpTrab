namespace TruckerOS.Models
{
    public class Veiculo
    {
        public int? Id { get; set; }
        public string Placa { get; set; } = string.Empty;
        public string Categoria {  get; set; } = string.Empty;
        public string Chassi { get; set; } = string.Empty;
        public string Modelo {  get; set; } = string.Empty;
        public string Marca {  get; set; } = string.Empty;
        public int Ano { get; set; }
    }
}
