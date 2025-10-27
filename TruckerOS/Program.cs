using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.OpenApi.Models;
using TruckerOS.Models;
using TruckerOS.Services;

namespace TruckerOS
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // ===== DI (Services) =====
            builder.Services.AddScoped<VeiculoService>();
            builder.Services.AddScoped<OrdemServicoService>();


            // ===== Swagger =====
            builder.Services.AddEndpointsApiExplorer();
            builder.Services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "TruckerOS API", Version = "v1" });
            });

            // ===== CORS (dev liberado) =====
            builder.Services.AddCors(opt =>
            {
                opt.AddPolicy("dev", p => p.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod());
            });

            var app = builder.Build();

            app.UseCors("dev");
            app.UseSwagger();
            app.UseSwaggerUI();

            // ===================== DTOs =====================
            // (Definidos dentro do namespace, fora de top-level statements)
            // Vide final do arquivo (ap�s a classe Program)

            // ===================== Health =====================
            app.MapGet("/", () => Results.Ok(new { ok = true, name = "TruckerOS API", ts = DateTime.UtcNow }));

            // ===================== VE�CULOS =====================

            // Cadastrar
            app.MapPost("/api/veiculos", (VeiculoService svc, CreateVeiculoDto dto) =>
            {
                if (string.IsNullOrWhiteSpace(dto.Placa))
                    return Results.BadRequest("Placa � obrigat�ria.");

                var id = svc.Inserir(new Veiculo
                {
                    Placa = dto.Placa.Trim().ToUpper(),
                    Categoria = dto.Categoria,
                    Chassi = dto.Chassi,
                    Modelo = dto.Modelo,
                    Marca = dto.Marca,
                    Ano = dto.Ano
                });

                var criado = svc.ObterPorPlaca(dto.Placa.Trim().ToUpper());
                return Results.Created($"/api/veiculos/{id}", criado);
            });

            // Listar
            app.MapGet("/api/veiculos", (VeiculoService svc) =>
            {
                var lista = svc.ListarTodos();
                return Results.Ok(lista);
            });

            // Alterar
            app.MapPut("/api/veiculos/{id:int}", (VeiculoService svc, int id, UpdateVeiculoDto dto) =>
            {
                var ok = svc.Atualizar(new Veiculo
                {
                    Id = id,
                    Placa = dto.Placa.Trim().ToUpper(),
                    Categoria = dto.Categoria,
                    Chassi = dto.Chassi,
                    Modelo = dto.Modelo,
                    Marca = dto.Marca,
                    Ano = dto.Ano
                });

                return ok ? Results.NoContent() : Results.NotFound();
            });

            // Deletar
            app.MapDelete("/api/veiculos/{id:int}", (VeiculoService svc, int id) =>
            {
                var ok = svc.Remover(id);
                return ok ? Results.NoContent() : Results.NotFound();
            });

            // ===================== ORDENS DE SERVI�O =====================

            // Abrir
            app.MapPost("/api/os/abrir", (OrdemServicoService svc, OpenOsDto dto) =>
            {
                if (dto.VeiculoId <= 0) return Results.BadRequest("VeiculoId inv�lido.");
                if (string.IsNullOrWhiteSpace(dto.Titulo)) return Results.BadRequest("T�tulo obrigat�rio.");

                var id = svc.Abrir(new OrdemServico
                {
                    VeiculoId = dto.VeiculoId,
                    Titulo = dto.Titulo,
                    DescricaoAbertura = dto.DescricaoAbertura,
                    DataAbertura = DateTime.Now,
                    Status = "Aberta"
                });

                return Results.Created($"/api/os/{id}", new { Id = id });
            });

            // Fechar
            app.MapPost("/api/os/{id:int}/fechar", (OrdemServicoService svc, int id, CloseOsDto body) =>
            {
                var ok = svc.Fechar(id, body?.DescricaoFechamento);
                return ok ? Results.Ok(new { Id = id, Status = "Fechada" }) : Results.NotFound();
            });

            // Hist�rico (opcionalmente filtra por veiculoId e/ou status)
            app.MapGet("/api/os/historico", (OrdemServicoService svc, int? veiculoId, string? status) =>
            {
                var lista = svc.ListarOS(veiculoId, status);
                return Results.Ok(lista);
            });

            // OS abertas por placa (todas as abertas daquela placa)
            app.MapGet("/api/os/abertas/{placa}", (OrdemServicoService svc, string placa) =>
            {
                var abertas = svc.ObterPorPlaca(placa.Trim().ToUpper());
                return Results.Ok(abertas);
            });

            app.Run();
        }
    }

    // ===================== DTOs (no mesmo arquivo/namespace) =====================
    public record CreateVeiculoDto(string Placa, string Categoria, string Chassi, string Modelo, string Marca, int Ano);
    public record UpdateVeiculoDto(string Placa, string Categoria, string Chassi, string Modelo, string Marca, int Ano);

    public record OpenOsDto(int VeiculoId, string Titulo, string? DescricaoAbertura);
    public record CloseOsDto(string? DescricaoFechamento);
}
