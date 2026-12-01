namespace RedSkippaApis.DTOs
{
    public class AddUserDto
    {
        public required string Email { get; set; }
        public required string password { get; set; }
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public required string PhoneNumber { get; set; }
        public required string Region { get; set; }
        public string? MembershipNo { get; set; }
    }
}
