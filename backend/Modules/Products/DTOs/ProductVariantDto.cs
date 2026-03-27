namespace backend.Modules.Products.DTOs
{
    // DTO này cực kỳ mỏng nhẹ, chỉ chứa đúng những gì Frontend cần để vẽ các nút bấm
    public class ProductVariantDto
    {
        public int Id { get; set; }
        public string Color { get; set; }
        public string Size { get; set; }
        public int StockQuantity { get; set; }
    }
}