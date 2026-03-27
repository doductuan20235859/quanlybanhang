import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ProductService } from '../../services/product.service'; // Import Service
import { Product } from 'src/app/core/models/product.model';
import { ProductDetailComponent } from '../product-detail/product-detail.component';
import { ProductFormComponent } from '../product-form/product-form.component';
// (Import ProductFormComponent nếu bạn muốn nút Thêm hoạt động)

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
})
export class ProductListComponent implements OnInit {
  // Biến chứa danh sách sản phẩm lấy từ Backend
  products: Product[] = [];
  isLoading = true; // Biến trạng thái đang tải

  // Tiêm Service và Dialog vào constructor
  constructor(
    private productService: ProductService,
    private dialog: MatDialog,
  ) {}

  // Khi trang vừa load xong
  ngOnInit(): void {
    this.loadProducts();
  }

  // Hàm gọi Service để lấy dữ liệu
  loadProducts() {
    this.isLoading = true;
    this.productService.getProducts().subscribe({
      next: (data) => {
        this.products = data; // Gán dữ liệu trả về vào biến
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Lỗi khi lấy sản phẩm:', err);
        this.isLoading = false;
        // (Nên thêm thông báo lỗi cho người dùng ở đây)
      },
    });
  }

  /**
   * Hàm XEM CHI TIẾT
   * Khi bấm nút, sẽ mở Popup ProductDetailComponent và ném dữ liệu Variants vào đó
   */
  viewDetails(product: Product) {
    const dialogRef = this.dialog.open(ProductDetailComponent, {
      width: '800px', // Cho popup rộng ra chút để hiển thị form cho đẹp
      data: {
        productId: product.id, // BẮT BUỘC THÊM DÒNG NÀY ĐỂ GỌI API
        productName: product.name,
        variants: product.variants,
      },
    });
    dialogRef.afterClosed().subscribe((isChanged: any) => {
      // Nếu Popup báo ra là "Có thay đổi đấy" (isChanged = true)
      if (isChanged) {
        // GỌI LẠI HÀM LẤY DANH SÁCH TỪ BACKEND ĐỂ LÀM MỚI DỮ LIỆU!
        // (Bạn hãy thay this.loadProducts() bằng đúng tên hàm load dữ liệu của bạn nhé, ví dụ: this.ngOnInit() hoặc this.getAllProducts() )
        this.loadProducts();
      }
    });
  }

  // Cập nhật lại hàm mở Form
  openAddProductDialog() {
    const dialogRef = this.dialog.open(ProductFormComponent, {
      width: '500px',
    });

    // Lắng nghe khi Popup đóng lại
    dialogRef.afterClosed().subscribe((formData) => {
      // Nếu formData có tồn tại (tức là người dùng bấm "Lưu" chứ không phải bấm "Hủy" hoặc click ra ngoài)
      if (formData) {
        // Hiện trạng thái loading nếu bạn muốn (tùy chọn)
        this.isLoading = true;

        // Gọi Service bắn API POST
        this.productService.addProduct(formData).subscribe({
          next: (response) => {
            console.log('🎉 Đã thêm sản phẩm thành công!', response);
            // THÀNH CÔNG: Gọi lại hàm lấy danh sách để giao diện tự cập nhật sản phẩm mới
            this.loadProducts();
          },
          error: (err) => {
            console.error('❌ Lỗi khi thêm sản phẩm:', err);
            this.isLoading = false;
            // Ở dự án thực tế, bạn có thể dùng MatSnackBar để hiện thông báo lỗi màu đỏ ở góc màn hình
            alert('Thêm sản phẩm thất bại. Vui lòng kiểm tra Console.');
          },
        });
      }
    });
  }
}
