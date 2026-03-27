namespace backend.Modules.Products.DTOs
{
    // DTO này dùng để HỨNG dữ liệu từ Angular gửi lên khi Thêm hoặc Sửa sản phẩm
    public class ProductCreateUpdateDto
    {
        public string Name { get; set; }
        public string Description { get; set; }
        public int CategoryId { get; set; }

        // (Tạm thời chúng ta thêm mới thông tin cơ bản của Product trước, 
        // phần thêm hàng loạt Variant sẽ làm thành một API riêng cho dễ quản lý)
    }
}