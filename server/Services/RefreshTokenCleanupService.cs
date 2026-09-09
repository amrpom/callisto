using Data;
using Microsoft.EntityFrameworkCore;

public class RefreshTokenCleanupService : BackgroundService
{
    // scoped. AppDbContext is scoped to individual http requests, while bg service lives while the app does, so it needs to make its own scope
    private readonly IServiceScopeFactory _scopeFactory;

    public RefreshTokenCleanupService(IServiceScopeFactory scopeFactory)
    {
        _scopeFactory = scopeFactory;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            using var scope = _scopeFactory.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

            var cutoff = DateTime.UtcNow.AddDays(-30);
            var stale = db.RefreshTokens.Where(t => t.ExpiresAt < cutoff || (t.RevokedAt != null && t.RevokedAt < cutoff));

            await stale.ExecuteDeleteAsync(stoppingToken);
            await Task.Delay(TimeSpan.FromHours(24), stoppingToken); // every day
        }
    }
}