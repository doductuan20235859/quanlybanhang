namespace backend.Modules.Products.DTOs
{
    public class UpdateStockDto
    {
        public int ProductId { get; set; }
        public string Color { get; set; }
        public string Size { get; set; }

        // Số lượng bạn muốn cập nhật thành (ví dụ: 16)
        public int StockQuantity { get; set; }
    }
}