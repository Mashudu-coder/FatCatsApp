using RedSkippaApis.DTOs;
using RedSkippaApis.Models.Enitities;

namespace RedSkippaApis.Interfaces
{
    public interface IJwtService
    {
        Task<string> GenerateTokenAsync(User user);
    }
}
