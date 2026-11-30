namespace RedSkippaApis.Models.Enitities
{
    public class User
    {
        public Guid Id { get; set; }
        public required string Name { get; set; }
        public required string Surname {  get; set; }
        public required string Email { get; set; }
        public required string password {  get; set; }
    }
}
