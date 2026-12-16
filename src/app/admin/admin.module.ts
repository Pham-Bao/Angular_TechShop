import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminRoutingModule } from './admin-routing.module';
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
import { LabelPipe, VndPipe } from './admin-pipes';

@NgModule({
  declarations: [
    AdminLayoutComponent,
    AdminLoginComponent,
    DashboardComponent,
    ProductListComponent,
    ProductFormComponent,
    BrandsComponent,
    InquiriesComponent,
    TestimonialsComponent,
    SettingsComponent,
    PhoneConfigComponent,
    VndPipe,
    LabelPipe,
  ],
  imports: [CommonModule, FormsModule, AdminRoutingModule],
})
export class AdminModule {}
