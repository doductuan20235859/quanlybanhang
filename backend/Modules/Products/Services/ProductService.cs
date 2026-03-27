using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.EntityFrameworkCore;
using backend.Data;
using backend.Modules.Products.DTOs;

namespace backend.Modules.Products.Services
{
    public class ProductService : IProductService
    {
        private readonly AppDbContext _context;

        public ProductService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<List<ProductDto>> GetAllAsync()
        {
            return await _context.Products
                .Select(p => new ProductDto
                {
                    Id = p.Id,
                    Name = p.Name,
                    Description = p.Description,
                    CategoryName = p.Category.Name,

                    Variants = p.ProductVariants.Select(v => new ProductVariantDto
                    {
                        Id = v.Id,
                        Color = v.Color,
                        Size = v.Size,
                        StockQuantity = v.StockQuantity
                    }).ToList()
                })
                .ToListAsync();
        }

        public async Task<ProductDto> GetByIdAsync(int id)
        {
            var product = await _context.Products
                .Where(p => p.Id == id)
                .Select(p => new ProductDto
                {
                    Id = p.Id,
                    Name = p.Name,
                    Description = p.Description,
                    CategoryName = p.Category.Name,
                    Variants = p.ProductVariants.Select(v => new ProductVariantDto
                    {
                        Id = v.Id,
                        Color = v.Color,
                        Size = v.Size,
                        StockQuantity = v.StockQuantity
                    }).ToList()
                })
                .FirstOrDefaultAsync();

            if (product == null) throw new Exception("Không tìm thấy sản phẩm!");
            return product;
        }

        public async Task<ProductDto> CreateAsync(ProductCreateUpdateDto request)
        {
            // Kiểm tra Category có tồn tại không (tùy chọn nhưng nên có)
            var categoryExists = await _context.Categories.AnyAsync(c => c.Id == request.CategoryId);
            if (!categoryExists) throw new Exception("Danh mục không tồn tại!");

            var newProduct = new Product
            {
                Name = request.Name,
                Description = request.Description,
                CategoryId = request.CategoryId
            };

            _context.Products.Add(newProduct);
            await _context.SaveChangesAsync();

            // Trả về DTO của sản phẩm vừa tạo
            return await GetByIdAsync(newProduct.Id);
        }

        public async Task<ProductDto> UpdateAsync(int id, ProductCreateUpdateDto request)
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null) throw new Exception("Không tìm thấy sản phẩm để sửa!");

            product.Name = request.Name;
            product.Description = request.Description;
            product.CategoryId = request.CategoryId;

            await _context.SaveChangesAsync();

            return await GetByIdAsync(product.Id);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var product = await _context.Products.FindAsync(id);
            if (product == null) throw new Exception("Không tìm thấy sản phẩm để xóa!");

            _context.Products.Remove(product);
            await _context.SaveChangesAsync();
            return true;
        }
        public async Task<bool> UpdateStockAsync(UpdateStockDto request)
        {
            // Tìm chính xác cái áo Đỏ, Size M của ProductId = 1
            var variant = await _context.ProductVariants
                .FirstOrDefaultAsync(v => v.ProductId == request.ProductId
                                       && v.Color == request.Color
                                       && v.Size == request.Size);

            // Nếu không tìm thấy thì báo lỗi
            if (variant == null)
            {
                throw new Exception("Không tìm thấy phân loại sản phẩm này!");
            }

            // 💡 PRO-TIP cho bạn khi đi phỏng vấn:
            // Hiện tại bạn đang yêu cầu "Ghi đè thành 16" -> Dùng dấu "="
            variant.StockQuantity = request.StockQuantity;

            // NẾU sau này bạn muốn làm chức năng Khách mua hàng (trừ đi) 
            // hoặc Nhập kho (cộng thêm), bạn chỉ cần đổi thành: 
            // variant.StockQuantity += request.StockQuantity; (Truyền số âm thì tự thành trừ)

            await _context.SaveChangesAsync(); // Đẩy lệnh UPDATE xuống Database

            return true;
        }
        public async Task<ProductVariantDto> AddVariantAsync(ProductVariantCreateDto request)
        {
            // 1. Kiểm tra xem Sản phẩm gốc (Áo/Quần) có tồn tại không
            var productExists = await _context.Products.AnyAsync(p => p.Id == request.ProductId);
            if (!productExists)
            {
                throw new Exception("Không tìm thấy sản phẩm gốc để thêm biến thể!");
            }

            // 2. CHỐNG TRÙNG LẶP: Kiểm tra Màu và Size này đã có mặt trong hệ thống chưa
            var variantExists = await _context.ProductVariants
                .AnyAsync(v => v.ProductId == request.ProductId
                            && v.Color == request.Color
                            && v.Size == request.Size);

            if (variantExists)
            {
                throw new Exception("Phân loại Màu và Size này đã tồn tại! Vui lòng dùng API Cập nhật số lượng.");
            }

            // 3. Nếu mọi thứ hợp lệ -> Tạo mới
            var newVariant = new ProductVariant
            {
                ProductId = request.ProductId,
                Color = request.Color,
                Size = request.Size,
                StockQuantity = request.StockQuantity
            };

            _context.ProductVariants.Add(newVariant);
            await _context.SaveChangesAsync();

            // 4. Trả về DTO để Frontend cập nhật ngay lên giao diện
            return new ProductVariantDto
            {
                Id = newVariant.Id,
                Color = newVariant.Color,
                Size = newVariant.Size,
                StockQuantity = newVariant.StockQuantity
            };
        }
    }
}