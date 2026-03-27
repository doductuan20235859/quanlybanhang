using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using backend.Modules.Products.DTOs;
using backend.Modules.Products.Services;
using Microsoft.AspNetCore.Authorization;

namespace backend.Modules.Products
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly IProductService _productService;

        // Tiêm Service vào Controller
        public ProductsController(IProductService productService)
        {
            _productService = productService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var products = await _productService.GetAllAsync();
            return Ok(products);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            try
            {
                var product = await _productService.GetByIdAsync(id);
                return Ok(product);
            }
            catch (Exception ex)
            {
                return NotFound(ex.Message);
            }
        }
        // [Authorize(Roles = "Admin")]
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] ProductCreateUpdateDto request)
        {
            try
            {
                var product = await _productService.CreateAsync(request);
                return Ok(product);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [Authorize(Roles = "Admin")]
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] ProductCreateUpdateDto request)
        {
            try
            {
                var product = await _productService.UpdateAsync(id, request);
                return Ok(product);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        [Authorize(Roles = "Admin")]
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            try
            {
                await _productService.DeleteAsync(id);
                return Ok("Đã xóa sản phẩm thành công!");
            }
            catch (Exception ex)
            {
                return NotFound(ex.Message);
            }
        }
        // ... các API cũ

        [HttpPatch("update-stock")]
        [Authorize(Roles = "Admin")] // Chặn người lạ, chỉ Admin được sửa kho
        public async Task<IActionResult> UpdateStock([FromBody] UpdateStockDto request)
        {
            try
            {
                await _productService.UpdateStockAsync(request);
                return Ok(new { Message = "Đã cập nhật số lượng tồn kho thành công!" });
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        // ... các API cũ

        [HttpPost("variants")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> AddVariant([FromBody] ProductVariantCreateDto request)
        {
            try
            {
                var result = await _productService.AddVariantAsync(request);
                return Ok(result);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}