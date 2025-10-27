using MySql.Data.MySqlClient;
using TruckerOS.Models;

namespace TruckerOS.Services
{
    public class VeiculoService
    {
        private readonly string _connectionString;

        public VeiculoService(IConfiguration config)
        {
            _connectionString = config.GetConnectionString("DefaultConnection") ?? string.Empty;
        }

        // Inserir
        public int Inserir(Veiculo v)
        {
            using var conn = new MySqlConnection(_connectionString);
            conn.Open();

            var cmd = new MySqlCommand(@"
                INSERT INTO veiculos (placa, categoria, chassi, modelo, marca, ano)
                VALUES (@placa, @categoria, @chassi, @modelo, @marca, @ano);
                SELECT LAST_INSERT_ID();", conn);

            cmd.Parameters.AddWithValue("@placa", v.Placa);
            cmd.Parameters.AddWithValue("@categoria", v.Categoria);
            cmd.Parameters.AddWithValue("@chassi", v.Chassi);
            cmd.Parameters.AddWithValue("@modelo", v.Modelo);
            cmd.Parameters.AddWithValue("@marca", v.Marca);
            cmd.Parameters.AddWithValue("@ano", v.Ano);

            return Convert.ToInt32(cmd.ExecuteScalar());
        }

        // Listar todos
        public List<Veiculo> ListarTodos()
        {
            var lista = new List<Veiculo>();
            using var conn = new MySqlConnection(_connectionString);
            conn.Open();

            var cmd = new MySqlCommand("SELECT * FROM veiculos", conn);
            using var reader = cmd.ExecuteReader();

            while (reader.Read())
            {
                lista.Add(new Veiculo
                {
                    Id = reader.GetInt32("id"),
                    Placa = reader.GetString("placa"),
                    Categoria = reader.GetString("categoria"),
                    Chassi = reader.GetString("chassi"),
                    Modelo = reader.GetString("modelo"),
                    Marca = reader.GetString("marca"),
                    Ano = reader.GetInt32("ano")
                });
            }
            return lista;
        }

        // Buscar por placa
        public Veiculo? ObterPorPlaca(string placa)
        {
            using var conn = new MySqlConnection(_connectionString);
            conn.Open();

            var cmd = new MySqlCommand("SELECT * FROM veiculos WHERE placa=@placa", conn);
            cmd.Parameters.AddWithValue("@placa", placa);

            using var reader = cmd.ExecuteReader();
            if (reader.Read())
            {
                return new Veiculo
                {
                    Id = reader.GetInt32("id"),
                    Placa = reader.GetString("placa"),
                    Categoria = reader.GetString("categoria"),
                    Chassi = reader.GetString("chassi"),
                    Modelo = reader.GetString("modelo"),
                    Marca = reader.GetString("marca"),
                    Ano = reader.GetInt32("ano")
                };
            }
            return null;
        }

        // Atualizar
        public bool Atualizar(Veiculo v)
        {
            using var conn = new MySqlConnection(_connectionString);
            conn.Open();

            var cmd = new MySqlCommand(@"
                UPDATE veiculos
                SET placa=@placa, categoria=@categoria, chassi=@chassi, modelo=@modelo, marca=@marca, ano=@ano
                WHERE id=@id", conn);

            cmd.Parameters.AddWithValue("@id", v.Id);
            cmd.Parameters.AddWithValue("@placa", v.Placa);
            cmd.Parameters.AddWithValue("@categoria", v.Categoria);
            cmd.Parameters.AddWithValue("@chassi", v.Chassi);
            cmd.Parameters.AddWithValue("@modelo", v.Modelo);
            cmd.Parameters.AddWithValue("@marca", v.Marca);
            cmd.Parameters.AddWithValue("@ano", v.Ano);

            return cmd.ExecuteNonQuery() > 0;
        }

        // Remover
        public bool Remover(int id)
        {
            using var conn = new MySqlConnection(_connectionString);
            conn.Open();

            var cmd = new MySqlCommand("DELETE FROM veiculos WHERE id=@id", conn);
            cmd.Parameters.AddWithValue("@id", id);

            return cmd.ExecuteNonQuery() > 0;
        }
    }
}
