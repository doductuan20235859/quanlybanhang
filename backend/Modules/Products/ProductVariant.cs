namespace backend.Modules.Products
{
    public class ProductVariant
    {
        public int Id { get; set; }

        // Khóa ngoại liên kết về bảng Product gốc
        public int ProductId { get; set; }
        public Product Product { get; set; }

        // Các thuộc tính chi tiết
        public string Color { get; set; } // Ví dụ: "Đỏ", "Đen", "Trắng"
        public string Size { get; set; }  // Ví dụ: "S", "M", "L", "XL"

        // Cực kỳ quan trọng: Quản lý tồn kho cho TỪNG loại màu/size
        public int StockQuantity { get; set; }

        // (Tùy chọn) Nếu size XL bán đắt hơn size S, bạn có thể thêm cột Price ở đây
        // public decimal? Price { get; set; } 
    }
}