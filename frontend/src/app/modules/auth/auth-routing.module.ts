import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// 1. Nhớ import Component giao diện của bạn vào đây
import { LoginPageComponent } from './pages/login/login.component';

const routes: Routes = [
  {
    // Nếu người dùng gõ URL có chữ 'login' (ví dụ: localhost:4200/auth/login)
    path: 'login',
    // Thì Angular sẽ lôi cái Component này ra hiển thị
    component: LoginPageComponent,
  },
  {
    // Mẹo nhỏ: Đường dẫn mặc định.
    // Nếu họ chỉ gõ '/auth' mà không gõ gì thêm, tự động bẻ lái (redirect) họ vào trang login.
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}
