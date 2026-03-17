import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css'],
})
export class ProductEditComponent implements OnInit {
  productForm: FormGroup;
  productId!: number;
  isLoading = true; // Chờ lấy dữ liệu cũ xong mới hiện Form
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private route: ActivatedRoute, // Trợ lý chuyên đọc URL
  ) {
    // 1. Dựng sẵn cái khung Form trống
    this.productForm = this.fb.group({
      title: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0.1)]],
      description: ['', Validators.required],
      category: ['', Validators.required],
      image: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    // 2. Lấy số ID từ thanh địa chỉ (Ví dụ: /products/5/edit -> Lấy số 5)
    this.productId = Number(this.route.snapshot.paramMap.get('id'));

    // 3. Gọi API lấy thông tin cũ của sản phẩm số 5
    this.http
      .get(`https://fakestoreapi.com/products/${this.productId}`)
      .subscribe({
        next: (data: any) => {
          // MA THUẬT: Hàm patchValue tự động khớp tên các trường trong data với Form và điền vào
          this.productForm.patchValue(data);
          this.isLoading = false; // Tắt chữ "Đang tải", hiện Form ra
        },
        error: (err) => {
          console.error('Lỗi khi lấy dữ liệu cũ:', err);
          alert('Không tìm thấy sản phẩm!');
          this.router.navigate(['/products']);
        },
      });
  }

  // 4. Hàm kích hoạt khi bấm nút "Cập nhật"
  onSubmit() {
    if (this.productForm.invalid) return;

    this.isSubmitting = true;

    // Chuẩn bị gói hàng PUT
    const payload = {
      id: this.productId,
      ...this.productForm.value,
    };

    // Gửi PUT request lên Server
    this.http
      .put(`https://fakestoreapi.com/products/${this.productId}`, payload)
      .subscribe({
        next: (response) => {
          console.log('Sửa thành công! Server trả về:', response);
          alert('Đã cập nhật sản phẩm thành công!');
          this.router.navigate(['/products']); // Quay về danh sách
        },
        error: (err) => {
          console.error('Lỗi khi sửa:', err);
          alert('Có lỗi xảy ra, vui lòng thử lại.');
          this.isSubmitting = false;
        },
      });
  }
}
