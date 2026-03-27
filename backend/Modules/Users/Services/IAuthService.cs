using System.Threading.Tasks;
using backend.Modules.Users.DTOs;

namespace backend.Modules.Users.Services
{
    // Interface này giống như một bản menu, chỉ ra Service này có thể làm được những món gì
    public interface IAuthService
    {
        Task<string> RegisterAsync(UserAuthDto request);
        Task<string> LoginAsync(UserAuthDto request);
    }
}