// Controllers/HealthController.cs
using IdentityApp.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[Route("api/[controller]")]
public class HealthController : ControllerBase
{
    private readonly AppDbContext _db;

    public HealthController(AppDbContext db)
    {
        _db = db;
    }

    [HttpGet]
    public async Task<IActionResult> Get()
    {
        // proves the app can actually talk to Postgres, not just that it starts
        var canConnect = await _db.Database.CanConnectAsync();
        var userCount = canConnect ? await _db.Users.CountAsync() : -1;

        return Ok(new
        {
            status = "ok",
            database = canConnect ? "connected" : "unreachable",
            userCount
        });
    }
}