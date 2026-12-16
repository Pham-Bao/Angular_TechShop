import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { adminAuthGuard } from './admin-auth.service';
import { AdminLayoutComponent } from './layout/admin-layout.component';
import { AdminLoginComponent } from './login/admin-login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ProductListComponent } from './products/product-list.component';
import { ProductFormComponent } from './products/product-form.component';
import { BrandsComponent } from './brands/brands.component';
import { InquiriesComponent } from './inquiries/inquiries.component';
import { TestimonialsComponent } from './testimonials/testimonials.component';
import { SettingsComponent } from './settings/settings.component';
import { PhoneConfigComponent } from './phone-config/phone-config.component';

const routes: Routes = [
  { path: 'login', component: AdminLoginComponent },
  {
    path: '',
    component: AdminLayoutComponent,
    canActivate: [adminAuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent, title: 'Tổng quan · Admin' },
      { path: 'products', component: ProductListComponent, title: 'Sản phẩm · Admin' },
      { path: 'products/new', component: ProductFormComponent, title: 'Thêm sản phẩm · Admin' },
      { path: 'products/:id', component: ProductFormComponent, title: 'Sửa sản phẩm · Admin' },
      { path: 'phone-config', component: PhoneConfigComponent, title: 'Đời máy & Màu · Admin' },
      { path: 'brands', component: BrandsComponent, title: 'Hãng · Admin' },
      { path: 'inquiries', component: InquiriesComponent, title: 'Khách liên hệ · Admin' },
      { path: 'testimonials', component: TestimonialsComponent, title: 'Đánh giá khách · Admin' },
      { path: 'settings', component: SettingsComponent, title: 'Cài đặt shop · Admin' },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminRoutingModule {}
