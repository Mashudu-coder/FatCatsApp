using Microsoft.EntityFrameworkCore;
using RedSkippaApis.Models.Enitities;

namespace RedSkippaApis.Data
{
    public class RedSkippaContext: DbContext
    {
        public RedSkippaContext(DbContextOptions<RedSkippaContext> options ): base(options)
        {
            
        }

        DbSet<User> Users { get; set; }
        DbSet<Member> Members { get; set; }
        DbSet<MemberShip> MembersShip { get; set; }
        //Add you class to map to tables to Database
    }
}
