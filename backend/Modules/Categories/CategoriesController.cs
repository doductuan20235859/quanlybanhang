using System.Linq;
using Microsoft.AspNetCore.Mvc;
using backend.Data;

namespace backend.Modules.Categories
{
    [Route("api/[controller]")]
    [ApiController]
    public class CategoriesController : ControllerBase
    {
        private readonly AppDbContext _context;

        // "Tiêm" (Inject) Thủ kho AppDbContext vào đây để dùng
        public CategoriesController(AppDbContext context)
        {
            _context = context;
        }

        // 1. API lấy danh sách Danh mục
        [HttpGet]
        public IActionResult GetAll()
        {
            var categories = _context.Categories.ToList();
            return Ok(categories);
        }

        // 2. API thêm mới Danh mục
        [HttpPost]
        public IActionResult Create([FromBody] Category category)
        {
            _context.Categories.Add(category);
            _context.SaveChanges(); // Lệnh này thực sự lưu dữ liệu xuống SQL Server
            
            return Ok(category);
        }
    }
}