using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using backend.Modules.Users.DTOs;
using backend.Modules.Users.Services;

namespace backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IAuthService _authService;

        // Tiêm Service vào Controller
        public AuthController(IAuthService authService)
        {
            _authService = authService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] UserAuthDto request)
        {
            try
            {
                var result = await _authService.RegisterAsync(request);
                return Ok(result); // Trả về HTTP 200 nếu suôn sẻ
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message); // Trả về HTTP 400 kèm câu thông báo lỗi
            }
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] UserAuthDto request)
        {
            try
            {
                var token = await _authService.LoginAsync(request);
                return Ok(new { Token = token });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}