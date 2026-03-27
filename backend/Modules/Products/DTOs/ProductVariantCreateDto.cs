namespace backend.Modules.Products.DTOs
{
    public class ProductVariantCreateDto
    {
        public int ProductId { get; set; }
        public string Color { get; set; }
        public string Size { get; set; }
        public int StockQuantity { get; set; }
    }
}