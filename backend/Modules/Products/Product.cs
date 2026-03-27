using System.Collections.Generic;
using backend.Modules.Categories; // Để thấy được class Category

namespace backend.Modules.Products
{
    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }

        public int CategoryId { get; set; }
        public Category Category { get; set; }
        public List<ProductVariant> ProductVariants { get; set; }
    }
}