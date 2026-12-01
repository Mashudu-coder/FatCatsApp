namespace RedSkippaApis.Models.Enitities
{
    public class User
    {
        public Guid Id { get; set; }
        public required string Email { get; set; }
        public required string password {  get; set; }
        public required string Role { get; set; }
        public required DateTime CreatedDate { get; set; }

        //Relationship to   Member Profile
        public required Member Member { get; set; }


    }
}
