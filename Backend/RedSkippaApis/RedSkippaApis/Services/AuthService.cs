using RedSkippaApis.DTOs;
using RedSkippaApis.Interfaces;

namespace RedSkippaApis.Services
{
    public class AuthService: IAuthService
    {
        private readonly IAuthService _authService;

        public AuthService(IAuthService authService)
        {
            _authService = authService;
        }

        //Create the Token service to generate a token when user logs in or uses

        //Api endpoint to add a user and create their
        
    }
}
