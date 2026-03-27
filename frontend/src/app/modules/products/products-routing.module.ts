import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Nhập các trang (Page Components) của bạn vào đây
import { ProductListComponent } from './pages/product-list/product-list.component';

const routes: Routes = [{ path: '', component: ProductListComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProductsRoutingModule {}
