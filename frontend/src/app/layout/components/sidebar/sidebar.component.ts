import { Component } from '@angular/core';
import { Router } from '@angular/router'; // Import Router để chuyển trang
import { AuthService } from 'src/app/modules/auth/services/auth.service';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'], // (Hoặc .scss tùy dự án của bạn)
})
export class SidebarComponent {
  // Tiêm "Tài xế" Router vào
  constructor(
    private router: Router,
    private authService: AuthService,
  ) {}

  logout() {
    // 3. Nhờ chuyên gia an ninh hủy đúng cái thẻ 'sale_management_token'
    this.authService.logout();

    // 4. Chở người dùng về trang đăng nhập
    this.router.navigate(['/auth/login']);
  }
}
