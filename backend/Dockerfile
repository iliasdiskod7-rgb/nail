# syntax=docker/dockerfile:1
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY Directory.Build.props Salon.slnx ./
COPY src/Salon.Domain/Salon.Domain.csproj src/Salon.Domain/
COPY src/Salon.Application/Salon.Application.csproj src/Salon.Application/
COPY src/Salon.Infrastructure/Salon.Infrastructure.csproj src/Salon.Infrastructure/
COPY src/Salon.Api/Salon.Api.csproj src/Salon.Api/
RUN dotnet restore src/Salon.Api/Salon.Api.csproj
COPY src/ src/
RUN dotnet publish src/Salon.Api/Salon.Api.csproj -c Release -o /app --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS runtime
WORKDIR /app
ENV ASPNETCORE_HTTP_PORTS=8080
EXPOSE 8080
COPY --from=build /app ./
USER $APP_UID
ENTRYPOINT ["dotnet", "Salon.Api.dll"]
