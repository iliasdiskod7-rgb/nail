using Salon.Domain.Common;

namespace Salon.Domain.Tests;

public class ResultTests
{
    [Fact]
    public void Success_result_exposes_value()
    {
        Result<int> result = 42;

        Assert.True(result.IsSuccess);
        Assert.Equal(42, result.Value);
    }

    [Fact]
    public void Failure_result_exposes_error_and_hides_value()
    {
        Result<int> result = Error.NotFound("service.not_found", "Service not found");

        Assert.True(result.IsFailure);
        Assert.Equal(ErrorType.NotFound, result.Error!.Type);
        Assert.Throws<InvalidOperationException>(() => result.Value);
    }
}
