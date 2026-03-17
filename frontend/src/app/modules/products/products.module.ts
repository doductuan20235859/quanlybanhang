import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

// 1. Nạp file Bản đồ bạn vừa tạo ở trên
import { ProductsRoutingModule } from './products-routing.module';

import { ProductListComponent } from './pages/product-list/product-list.component';
import { ProductCreateComponent } from './pages/product-create/product-create.component';
import { ReactiveFormsModule } from '@angular/forms';
import { ProductEditComponent } from './pages/product-edit/product-edit.component';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    ProductListComponent,
    ProductCreateComponent,
    ProductEditComponent,
  ],
  imports: [
    CommonModule,
    ProductsRoutingModule,
    ReactiveFormsModule,
    RouterModule,
  ],
})
export class ProductsModule {}
