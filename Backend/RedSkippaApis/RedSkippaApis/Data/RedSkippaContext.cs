using Microsoft.EntityFrameworkCore;
using RedSkippaApis.Models.Enitities;

namespace RedSkippaApis.Data
{
    public class RedSkippaContext : DbContext
    {
        public RedSkippaContext(DbContextOptions<RedSkippaContext> options) : base(options)
        {

        }

        DbSet<User> Users { get; set; }
        DbSet<Member> Members { get; set; }

        //My Onmodel Builders
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            //Setting the one to one relationship between member and User and also enstablish the FK 
            

            modelBuilder.Entity<User>()
                .HasOne(u => u.Member)
                .WithOne(m => m.User)
                .HasForeignKey<Member>(m => m.UserId);

            modelBuilder.Entity<User>()
                .HasIndex(u => u.Email)
                .IsUnique();
        }

    }
}
