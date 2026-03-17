import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// 1. Phải import Module hỗ trợ xử lý Form của Angular
import { ReactiveFormsModule } from '@angular/forms';

import { AuthRoutingModule } from './auth-routing.module';

// 2. Phải import Component giao diện Đăng nhập vào đây
import { LoginPageComponent } from './pages/login/login.component';

@NgModule({
  declarations: [
    // 3. Đăng ký hộ khẩu cho Component: Báo cho Module biết "Tôi quản lý Component này"
    LoginPageComponent,
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    // 4. Tiêm sức mạnh của Reactive Forms vào Module này
    ReactiveFormsModule,
  ],
})
export class AuthModule {}
