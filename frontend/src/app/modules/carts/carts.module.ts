import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartListComponent } from './pages/cart-list/cart-list.component';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [{ path: '', component: CartListComponent }];
@NgModule({
  declarations: [CartListComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes), // 4. Nạp bản đồ con vào Module
  ],
})
export class CartsModule {}
