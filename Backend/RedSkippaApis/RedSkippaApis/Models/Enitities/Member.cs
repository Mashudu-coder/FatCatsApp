namespace RedSkippaApis.Models.Enitities
{
    public class Member
    {
        public Guid Id { get; set; }
        public Guid UserId { get; set; } //User Table FK to their profile
        public required string FirstName { get; set; }
        public required  string LastName { get; set; }
        public required string PhoneNumber { get; set; }
        public required string Region { get; set; }
        public string? MembershipNo { get; set; }

        //Relatioship between the User Indetuity and their profile
        public required User User { get; set; }
        

    }
}
