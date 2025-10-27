using MySql.Data.MySqlClient;

namespace TruckerOS.DataBase
{
    public static class ConexaoDB
    {
        private static string connStr = "server=127.0.0.1;port=3306;database=truckeros_fleet;user=root;password=Bre@2256795;";
        public static MySqlConnection GetConnection()
        {
            return new MySqlConnection(connStr);
        }
    }
}
