using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using RedSkippaApis.DTOs;
using RedSkippaApis.Interfaces;

namespace RedSkippaApis.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        public readonly IAuthService _authService;

        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }



    }
}
