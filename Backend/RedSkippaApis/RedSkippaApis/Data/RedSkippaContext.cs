using Microsoft.EntityFrameworkCore;

namespace RedSkippaApis.Data
{
    public class RedSkippaContext: DbContext
    {
        public RedSkippaContext(DbContextOptions<RedSkippaContext> options ): base(options)
        {
            
        }


        //Add you class to map to tables to Database
    }
}
