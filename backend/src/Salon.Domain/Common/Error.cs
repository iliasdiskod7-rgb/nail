namespace Salon.Domain.Common;

public enum ErrorType
{
    Validation,
    NotFound,
    Conflict,
    Unexpected,
}

/// <summary>A domain/application error. Mapped to ProblemDetails at the API edge.</summary>
public sealed record Error(string Code, string Message, ErrorType Type)
{
    public static Error Validation(string code, string message) => new(code, message, ErrorType.Validation);
    public static Error NotFound(string code, string message) => new(code, message, ErrorType.NotFound);
    public static Error Conflict(string code, string message) => new(code, message, ErrorType.Conflict);
}
