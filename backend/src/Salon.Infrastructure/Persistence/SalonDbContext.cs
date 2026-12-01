using Microsoft.EntityFrameworkCore;

namespace Salon.Infrastructure.Persistence;

public sealed class SalonDbContext(DbContextOptions<SalonDbContext> options) : DbContext(options)
{
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(SalonDbContext).Assembly);
    }
}
