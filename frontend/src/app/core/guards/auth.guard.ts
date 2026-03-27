import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../../modules/auth/services/auth.service'; // Nhớ trỏ đúng đường dẫn tới AuthService của bạn nhé

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  // Tiêm AuthService (để check token) và Router (để chuyển trang)
  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}

  canActivate(): boolean {
    // Gọi hàm isLoggedIn() mà bạn đã viết sẵn trong AuthService
    if (this.authService.isLoggedIn()) {
      return true; // Có vé -> Gật đầu cho qua cổng
    } else {
      // Không có vé -> Đá văng về trang đăng nhập
      this.router.navigate(['/auth/login']);
      return false;
    }
  }
}
