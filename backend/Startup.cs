using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.OpenApi.Models;
using Microsoft.EntityFrameworkCore;
using backend.Data; // Gọi Thủ kho vào đây
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using backend.Modules.Users.Services;
using backend.Modules.Products.Services;


namespace backend
{

    public class Startup
    {
        public Startup(IConfiguration configuration)
        {
            Configuration = configuration;
        }

        public IConfiguration Configuration { get; }

        // Nơi đăng ký các dịch vụ (Services)
        public void ConfigureServices(IServiceCollection services)
        {
            var jwtKey = Configuration["Jwt:Key"];
            var keyBytes = Encoding.ASCII.GetBytes(jwtKey);
            services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
                .AddJwtBearer(options =>
                {
                    options.TokenValidationParameters = new TokenValidationParameters
                    {
                        ValidateIssuerSigningKey = true,
                        IssuerSigningKey = new SymmetricSecurityKey(keyBytes),
                        ValidateIssuer = true,
                        ValidIssuer = Configuration["Jwt:Issuer"],
                        ValidateAudience = false, // Tạm thời bỏ qua kiểm tra Audience cho dễ test
                        ValidateLifetime = true   // Kiểm tra token có hết hạn chưa
                    };
                });

            services.AddControllers();
            services.AddSwaggerGen(c =>
            {
                c.SwaggerDoc("v1", new OpenApiInfo { Title = "backend", Version = "v1" });
            });

            // ĐĂNG KÝ DATABASE Ở ĐÂY
            services.AddDbContext<AppDbContext>(options =>
                options.UseSqlServer(Configuration.GetConnectionString("DefaultConnection")));
            services.AddScoped<IAuthService, AuthService>();
            services.AddScoped<IProductService, ProductService>();
            services.AddCors(options =>
    {
        options.AddPolicy("AllowAngular", builder =>
        {
            builder.WithOrigins("http://localhost:4200") // Chỉ cho phép đúng cổng 4200 của Angular
                   .AllowAnyHeader()                     // Cho phép gửi kèm Token, Content-Type...
                   .AllowAnyMethod();                    // Cho phép mọi hành động GET, POST, PUT, DELETE
        });
    });

            services.AddControllers();
        }

        // Nơi cấu hình đường ống xử lý (Pipeline)
        // Nơi cấu hình đường ống xử lý (Pipeline)
        public void Configure(IApplicationBuilder app, IWebHostEnvironment env)
        {
            if (env.IsDevelopment())
            {
                app.UseDeveloperExceptionPage();
                app.UseSwagger();
                app.UseSwaggerUI(c => c.SwaggerEndpoint("/swagger/v1/swagger.json", "backend v1"));
            }

            app.UseHttpsRedirection();

            // 1. ĐỊNH TUYẾN: Phải đứng đầu tiên để biết Request muốn đi đâu
            app.UseRouting();

            // 2. CORS: Bắt buộc đứng SAU Routing và TRƯỚC Auth
            // Mở cửa cho Angular lọt qua
            app.UseCors("AllowAngular");

            // 3. XÁC THỰC: Kiểm tra Token (Ai đây?)
            app.UseAuthentication();

            // 4. PHÂN QUYỀN: Kiểm tra Role (Có quyền không?)
            app.UseAuthorization();

            // 5. ĐIỂM ĐẾN CUỐI CÙNG: Đưa vào Controller xử lý
            app.UseEndpoints(endpoints =>
            {
                endpoints.MapControllers();
            });
        }

    }
}