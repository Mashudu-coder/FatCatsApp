using Microsoft.IdentityModel.Tokens;
using RedSkippaApis.Interfaces;
using RedSkippaApis.Models.Enitities;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;

namespace RedSkippaApis.Services
{
    public class JwtService: IJwtService
    {
        //This is the the depency injecton for jwt configuration
        private readonly IConfiguration _Config;

        public JwtService(IConfiguration config)
        {
            _Config = config;
        }

        public Task<string> GenerateTokenAsync(User user)
        {
            //create the Claims for the user data
            var claims = new []
            {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Role, user.Role)
            };

            //Security Key: This is the key that signs the Jwt and it is used fopr verifications and for creating the signature
            var Key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_Config["Token:Key"]!));

            var Credentials = new SigningCredentials(Key,
                SecurityAlgorithms.HmacSha256);

            var Token = new JwtSecurityToken(
                issuer: _Config["Jwt:Issuer"],
                audience: _Config["Jwt:Audience"],
                claims:claims,
                expires: DateTime.UtcNow.AddHours(1),
               signingCredentials:Credentials

                
                );

            return new JwtSecurityTokenHandler().WriteToken(Token);


        }


    }
}
