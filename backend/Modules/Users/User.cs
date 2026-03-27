namespace backend.Modules.Users
{
    // Định nghĩa các quyền có sẵn
    public enum UserRole
    {
        Customer = 0,
        Admin = 1
    }

    public class User
    {
        public int Id { get; set; }
        public string Username { get; set; }
        public string PasswordHash { get; set; }

        // Sửa từ string thành enum UserRole
        public UserRole Role { get; set; }
    }
}