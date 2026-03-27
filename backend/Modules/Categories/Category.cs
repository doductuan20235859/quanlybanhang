using System.Collections.Generic;
using backend.Modules.Products; // Để thấy được class Product

namespace backend.Modules.Categories
{
    public class Category
    {
        public int Id { get; set; }
        public string Name { get; set; }
        
        public List<Product> Products { get; set; }
    }
}