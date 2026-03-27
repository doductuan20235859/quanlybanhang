import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// 1. Phải import cái Khung giao diện mà bạn đã tạo
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { AuthGuard } from './core/guards/auth.guard';

const routes: Routes = [
  // --- KHU VỰC 1: CHƯA ĐĂNG NHẬP ---
  {
    path: 'auth',
    loadChildren: () =>
      import('./modules/auth/auth.module').then((m) => m.AuthModule),
  },

  // --- KHU VỰC 2: ĐÃ ĐĂNG NHẬP (Dùng Layout Vỏ bọc) ---
  {
    path: '',
    component: MainLayoutComponent, // Gọi Khung Sidebar + Trụ cột <router-outlet>,
    canActivate: [AuthGuard], // 2. ĐẶT VỆ SĨ Ở ĐÂY!
    children: [
      {
        path: 'products',
        loadChildren: () =>
          import('./modules/products/products.module').then(
            (m) => m.ProductsModule,
          ),
      },
      {
        path: 'users',
        loadChildren: () =>
          import('./modules/users/users.module').then((m) => m.UsersModule),
      },
      {
        path: 'carts',
        loadChildren: () =>
          import('./modules/carts/carts.module').then((m) => m.CartsModule),
      },
      // Nếu vào thẳng trang gốc, mặc định đẩy về màn hình quản lý sản phẩm
      { path: '', redirectTo: 'products', pathMatch: 'full' },
    ],
  },

  // --- KHU VỰC 3: BẪY LỖI 404 ---
  {
    path: '**',
    redirectTo: 'auth/login',
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
