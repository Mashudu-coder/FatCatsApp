using RedSkippaApis.DTOs;

namespace RedSkippaApis.Interfaces
{
    public interface IAuthService
    {
        //Methods that the AuthService can exucute
        //Handle CReating a user and their profile and Login with a response of Token
        Task<AuthResponseDto> CreateUserAsync(AddUserDto addUserDto);
        Task<AuthResponseDto> LogUserAsync(string email,  string password);
       
    }
}
