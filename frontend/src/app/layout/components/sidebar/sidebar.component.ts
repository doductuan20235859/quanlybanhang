import { Component } from '@angular/core';
import { Router } from '@angular/router'; // Import Router để chuyển trang

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'], // (Hoặc .scss tùy dự án của bạn)
})
export class SidebarComponent {
  // Tiêm "Tài xế" Router vào
  constructor(private router: Router) {}

  logout() {
    // 1. Xóa chìa khóa JWT khỏi localStorage
    localStorage.removeItem('token');

    // 2. Chở người dùng về lại trang đăng nhập
    this.router.navigate(['/auth/login']);
  }
}
