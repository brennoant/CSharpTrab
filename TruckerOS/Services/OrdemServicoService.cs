using MySql.Data.MySqlClient;
using TruckerOS.Models;

namespace TruckerOS.Services
{
    public class OrdemServicoService
    {
        private readonly string _connectionString;

        public OrdemServicoService(IConfiguration config)
        {
            _connectionString = config.GetConnectionString("DefaultConnection") ?? string.Empty;
        }

        // Abrir nova OS
        public int Abrir(OrdemServico os)
        {
            using var conn = new MySqlConnection(_connectionString);
            conn.Open();

            var cmd = new MySqlCommand(@"
                INSERT INTO ordem_servico (veiculo_id, titulo, descricao_abertura, data_abertura, status)
                VALUES (@veiculo_id, @titulo, @descricao_abertura, @data_abertura, @status);
                SELECT LAST_INSERT_ID();", conn);

            cmd.Parameters.AddWithValue("@veiculo_id", os.VeiculoId);
            cmd.Parameters.AddWithValue("@titulo", os.Titulo);
            cmd.Parameters.AddWithValue("@descricao_abertura", os.DescricaoAbertura ?? "");
            cmd.Parameters.AddWithValue("@data_abertura", os.DataAbertura);
            cmd.Parameters.AddWithValue("@status", os.Status);

            return Convert.ToInt32(cmd.ExecuteScalar());
        }

        // Fechar OS
        public bool Fechar(int id, string? descricaoFechamento)
        {
            using var conn = new MySqlConnection(_connectionString);
            conn.Open();

            var cmd = new MySqlCommand(@"
                UPDATE ordem_servico
                SET status='Fechada', data_fechamento=@data_fechamento, descricao_fechamento=@descricao_fechamento
                WHERE id=@id", conn);

            cmd.Parameters.AddWithValue("@id", id);
            cmd.Parameters.AddWithValue("@data_fechamento", DateTime.Now);
            cmd.Parameters.AddWithValue("@descricao_fechamento", descricaoFechamento ?? "");

            return cmd.ExecuteNonQuery() > 0;
        }

        // Listar OS (com filtro opcional por veículo e/ou status)
        public List<OrdemServico> ListarOS(int? veiculoId, string? status)
        {
            var lista = new List<OrdemServico>();
            using var conn = new MySqlConnection(_connectionString);
            conn.Open();

            var query = "SELECT * FROM ordem_servico WHERE 1=1";
            if (veiculoId.HasValue) query += " AND veiculo_id=@veiculoId";
            if (!string.IsNullOrWhiteSpace(status)) query += " AND status=@status";

            var cmd = new MySqlCommand(query, conn);

            if (veiculoId.HasValue)
                cmd.Parameters.AddWithValue("@veiculoId", veiculoId.Value);
            if (!string.IsNullOrWhiteSpace(status))
                cmd.Parameters.AddWithValue("@status", status);

            using var reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                lista.Add(new OrdemServico
                {
                    Id = reader.GetInt32("id"),
                    VeiculoId = reader.GetInt32("veiculo_id"),
                    Titulo = reader.GetString("titulo"),
                    DescricaoAbertura = reader.GetString("descricao_abertura"),
                    DataAbertura = reader.GetDateTime("data_abertura"),
                    DataFechamento = reader.IsDBNull(reader.GetOrdinal("data_fechamento")) 
                        ? null 
                        : reader.GetDateTime("data_fechamento"),
                    DescricaoFechamento = reader.IsDBNull(reader.GetOrdinal("descricao_fechamento")) 
                        ? null 
                        : reader.GetString("descricao_fechamento"),
                    Status = reader.GetString("status")
                });
            }

            return lista;
        }

        // Buscar OS abertas de um veículo pela placa
        public List<OrdemServico> ObterPorPlaca(string placa)
        {
            var lista = new List<OrdemServico>();
            using var conn = new MySqlConnection(_connectionString);
            conn.Open();

            var cmd = new MySqlCommand(@"
                SELECT os.* 
                FROM ordem_servico os
                INNER JOIN veiculos v ON os.veiculo_id = v.id
                WHERE v.placa=@placa AND os.status='Aberta'", conn);

            cmd.Parameters.AddWithValue("@placa", placa);

            using var reader = cmd.ExecuteReader();
            while (reader.Read())
            {
                lista.Add(new OrdemServico
                {
                    Id = reader.GetInt32("id"),
                    VeiculoId = reader.GetInt32("veiculo_id"),
                    Titulo = reader.GetString("titulo"),
                    DescricaoAbertura = reader.GetString("descricao_abertura"),
                    DataAbertura = reader.GetDateTime("data_abertura"),
                    DataFechamento = reader.IsDBNull(reader.GetOrdinal("data_fechamento")) 
                        ? null 
                        : reader.GetDateTime("data_fechamento"),
                    DescricaoFechamento = reader.IsDBNull(reader.GetOrdinal("descricao_fechamento")) 
                        ? null 
                        : reader.GetString("descricao_fechamento"),
                    Status = reader.GetString("status")
                });
            }

            return lista;
        }
    }
}
