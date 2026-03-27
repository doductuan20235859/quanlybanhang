namespace backend.Modules.Users.DTOs
{
    // Lớp DTO hứng dữ liệu từ ngoài vào khi Đăng ký / Đăng nhập
    public class UserAuthDto
    {
        public string Username { get; set; }
        public string Password { get; set; }
    }
}