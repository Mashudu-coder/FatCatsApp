namespace RedSkippaApis.Models.Enitities
{
    public class Member
    {
        public Guid Id { get; set; }
        public int UserId { get; set; } //User Table FK to their profile
        public required string FirstName { get; set; }
        public required  string LastName { get; set; }
        public DateTime DOB { get; set; }
        public required User User { get; set; }
        

    }
}
