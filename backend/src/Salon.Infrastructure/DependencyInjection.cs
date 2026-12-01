using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Salon.Infrastructure.Persistence;

namespace Salon.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services)
    {
        // Options are resolved lazily, so the app can start without a database
        // (e.g. build-time OpenAPI generation); the first real DB use fails loudly instead.
        services.AddDbContext<SalonDbContext>((sp, options) =>
            options.UseNpgsql(GetConnectionString(sp), npgsql => npgsql.MigrationsHistoryTable("__ef_migrations"))
                   .UseSnakeCaseNamingConvention());

        return services;
    }

    public static string GetConnectionString(IServiceProvider services) =>
        services.GetRequiredService<IConfiguration>().GetConnectionString("Database")
        ?? throw new InvalidOperationException(
            "Connection string 'Database' is not configured. Set the ConnectionStrings__Database environment variable.");
}
