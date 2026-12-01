namespace Salon.Domain.Common;

/// <summary>Base for entities. Guid v7 ids are time-ordered, so they index well in PostgreSQL.</summary>
public abstract class Entity
{
    public Guid Id { get; protected init; } = Guid.CreateVersion7();
}
