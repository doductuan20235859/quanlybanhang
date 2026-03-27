using System.Collections.Generic;
using System.Threading.Tasks;
using backend.Modules.Products.DTOs;

namespace backend.Modules.Products.Services
{
    public interface IProductService
    {
        Task<List<ProductDto>> GetAllAsync();
        Task<ProductDto> GetByIdAsync(int id);
        Task<ProductDto> CreateAsync(ProductCreateUpdateDto request);
        Task<ProductDto> UpdateAsync(int id, ProductCreateUpdateDto request);
        Task<bool> DeleteAsync(int id);
        Task<bool> UpdateStockAsync(UpdateStockDto request);
        Task<ProductVariantDto> AddVariantAsync(ProductVariantCreateDto request);
    }
}