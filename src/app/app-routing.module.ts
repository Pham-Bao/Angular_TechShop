import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductPageComponent } from './product-page/product-page.component';
import { HomePageComponent } from './home-page/home-page.component';
import { ProductDetailComponent } from './product-detail/product-detail.component'; // Điều chỉnh đường dẫn import nếu cần
import { BuyProductComponent } from './buy-product/buy-product.component';
import { CustomerAppreciationComponent } from './customer-appreciation/customer-appreciation.component';
import { AccessoriesPageComponent } from './accessories-page/accessories-page.component';
import { UsedPhonesPageComponent } from './used-phones-page/used-phones-page.component';
import { ServicesPageComponent } from './services-page/services-page.component';
const routes: Routes = [
  { path: '', redirectTo: '/home-page', pathMatch: 'full' }, // Đây là route mặc định
  { path: 'product-page', component: ProductPageComponent },
  { path: 'may-cu', component: UsedPhonesPageComponent },
  { path: 'home-page', component: HomePageComponent },
  { path: 'cart-to-payment', loadChildren: () => import('./cart-to-payment/cart-to-payment.module').then(m => m.CartToPaymentModule) },
  { path: 'product-detail', component: ProductDetailComponent },
  { path: 'buy-product', component: BuyProductComponent },
  { path: 'chi-an-khach-hang', component: CustomerAppreciationComponent },
  { path: 'phu-kien', component: AccessoriesPageComponent },
  { path: 'dich-vu', component: ServicesPageComponent },
  { path: 'admin', loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule) },


];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
