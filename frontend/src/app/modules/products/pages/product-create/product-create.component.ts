import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-create',
  templateUrl: './product-create.component.html',
  styleUrls: ['./product-create.component.css'],
})
export class ProductCreateComponent {
  productForm: FormGroup;
  isSubmitting = false; // Biến để khóa nút bấm khi đang gửi API

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
  ) {
    // 1. Dựng khung Form với các quy tắc bắt buộc nhập
    this.productForm = this.fb.group({
      title: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0.1)]],
      description: ['', Validators.required],
      category: ['', Validators.required],
      image: [
        'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_t.png',
        Validators.required,
      ],
      // (Để sẵn 1 link ảnh mặc định cho bạn đỡ phải gõ)
    });
  }

  // 2. Hàm kích hoạt khi bấm nút "Lưu"
  onSubmit() {
    if (this.productForm.invalid) return;

    this.isSubmitting = true; // Khóa form lại để không bị bấm 2 lần

    // Gom dữ liệu từ form, tự động thêm id: 0 theo đúng payload yêu cầu
    const payload = {
      id: 0,
      ...this.productForm.value, // Lấy toàn bộ title, price, desc... từ form
    };

    // Gửi POST request lên Server
    this.http.post('https://fakestoreapi.com/products', payload).subscribe({
      next: (response) => {
        console.log('Thêm thành công! Server trả về:', response);
        alert('Đã thêm sản phẩm thành công!'); // Báo tin vui
        this.router.navigate(['/products']); // Chở tài xế quay về trang danh sách
      },
      error: (err) => {
        console.error('Lỗi rồi:', err);
        alert('Có lỗi xảy ra, vui lòng thử lại.');
        this.isSubmitting = false; // Mở khóa nút bấm nếu lỗi
      },
    });
  }
}
