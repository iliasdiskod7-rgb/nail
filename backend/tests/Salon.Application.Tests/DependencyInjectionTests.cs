using Microsoft.Extensions.DependencyInjection;

namespace Salon.Application.Tests;

public class DependencyInjectionTests
{
    [Fact]
    public void AddApplication_builds_a_valid_container()
    {
        var provider = new ServiceCollection().AddApplication().BuildServiceProvider(validateScopes: true);

        Assert.NotNull(provider);
    }
}
