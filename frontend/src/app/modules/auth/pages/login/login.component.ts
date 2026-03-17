import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
// Giả định bạn đã tạo AuthService để thay thế cho useApp() Context của React
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'], // Hoặc .scss tùy project của bạn
})
export class LoginPageComponent implements OnInit {
  loginForm!: FormGroup;
  error: string = '';

  // Tiêm Router và AuthService qua Dependency Injection
  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  ngOnInit(): void {
    // Khởi tạo form với các Validator cơ bản
    this.loginForm = new FormGroup({
      username: new FormControl('', Validators.required),
      password: new FormControl('', Validators.required),
    });
  }

  onSubmit(): void {
    if (this.loginForm.invalid) return;

    this.error = '';
    const { username, password } = this.loginForm.value;

    // Thay vì dùng lệnh if, chúng ta gọi hàm và .subscribe() để "hứng" kết quả
    this.authService.login(username, password).subscribe({
      // Kịch bản 1 (Thay cho nhánh if true): Backend trả về API thành công (Mã 200)
      next: (response) => {
        // Lúc này Token đã tự động được lưu trong localStorage nhờ toán tử tap() bên Service.
        // Việc của Component bây giờ chỉ là chuyển trang.
        this.router.navigate(['/products']);
      },

      // Kịch bản 2 (Thay cho nhánh else): Backend báo lỗi (Sai pass, tài khoản không tồn tại...)
      error: (err) => {
        // Cập nhật biến error để HTML hiển thị khung màu đỏ
        this.error = 'Tên đăng nhập hoặc mật khẩu không đúng';
        console.error('Chi tiết lỗi:', err); // Log ra console để dev dễ debug
      },
    });
  }
}
