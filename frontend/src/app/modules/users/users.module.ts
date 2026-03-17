import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserListComponent } from './pages/user-list/user-list.component';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [{ path: '', component: UserListComponent }];
@NgModule({
  declarations: [UserListComponent],
  imports: [
    CommonModule,
    RouterModule.forChild(routes), // 4. Nạp bản đồ con vào Module
  ],
})
export class UsersModule {}
