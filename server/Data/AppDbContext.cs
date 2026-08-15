using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace IdentityApp.Data
{
    public class AppDbContext : IdentityDbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options)
            : base(options)
        {
        }

        //public DbSet<Deck> Decks => Set<Deck>();
        //public DbSet<Card> Cards => Set<Card>();

        protected override void OnModelCreating(ModelBuilder builder)
        {
            base.OnModelCreating(builder); //so identity can configure tables later
        }
    }

    public class AppUser : IdentityUser {}
}