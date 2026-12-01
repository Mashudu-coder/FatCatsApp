using Microsoft.AspNetCore.Authentication;
using RedSkippaApis.Data;
using RedSkippaApis.DTOs;
using RedSkippaApis.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace RedSkippaApis.Services
{
    public class AuthService: IAuthService
    {
        private readonly RedSkippaContext _Context;
        public AuthService(RedSkippaContext context)
        {
            _Context = context;
        }

        //Create the Token service to generate a token when user logs in or uses

        //Api endpoint to add a user and create their

    }
}
