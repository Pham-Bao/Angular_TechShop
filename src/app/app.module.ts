import { LOCALE_ID, NgModule } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeVi from '@angular/common/locales/vi';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations'; // Import BrowserAnimationsModule


import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HomeComponent } from './home-page/home/home.component';
import { ProductNewComponent } from './home-page/product-new/product-new.component';
import { SupportComponent } from './home-page/support/support.component';
import { FooterComponent } from './home-page/footer/footer.component';
import { ProductComponent } from './home-page/product/product.component';
import { SpecialtyStoresComponent } from './home-page/specialty-stores/specialty-stores.component';
import { ShopComponent } from './home-page/Dropdown/shop/shop.component';
import { IphoneComponent } from './home-page/Dropdown/iphone/iphone.component';
import { IpadComponent } from './home-page/Dropdown/ipad/ipad.component';
import { MacComponent } from './home-page/Dropdown/mac/mac.component';
import { WatchComponent } from './home-page/Dropdown/watch/watch.component';
import { AirPodsComponent } from './home-page/Dropdown/air-pods/air-pods.component';
import { TVHomeComponent } from './home-page/Dropdown/tvhome/tvhome.component';
import { FunComponent } from './home-page/Dropdown/fun/fun.component';
import { AccessoryComponent } from './home-page/Dropdown/accessory/accessory.component';
import { SearchComponent } from './home-page/Dropdown/search/search.component';
import { CartComponent } from './home-page/Dropdown/cart/cart.component';
import { ProductPageComponent } from './product-page/product-page.component';
import { HomePageComponent } from './home-page/home-page.component';
import { ProductImageComponent } from './product-page/product-image/product-image.component';
import { CarouselComponent } from './product-page/carousel/carousel.component';
import { VideoIphoneComponent } from './product-page/video-iphone/video-iphone.component';
import { LearnIphoneComponent } from './product-page/learn-iphone/learn-iphone.component';
import { ProductIphoneComponent } from './product-page/product-iphone/product-iphone.component';
import { AccessoriesForIphoneComponent } from './product-page/accessories-for-iphone/accessories-for-iphone.component';
import { ProductIconsComponent } from './product-page/product-icons/product-icons.component';
import { ProductDetailComponent } from './product-detail/product-detail.component';
import { NavProductDetailComponent } from './product-detail/nav-product-detail/nav-product-detail.component';
import { VideoProductComponent } from './product-detail/video-product/video-product.component';
import { SlideVideoProductComponent } from './product-detail/slide-video-product/slide-video-product.component';
import { OverviewProductComponent } from './product-detail/overview-product/overview-product.component';
import { TitanComponent } from './product-detail/titan/titan.component';
import { BuyProductComponent } from './buy-product/buy-product.component';
import { ProductOptionComponent } from './buy-product/product-option/product-option.component';
import { CustomerAppreciationComponent } from './customer-appreciation/customer-appreciation.component';
import { AccessoriesPageComponent } from './accessories-page/accessories-page.component';
import { UsedPhonesPageComponent } from './used-phones-page/used-phones-page.component';
import { NewPhonesComponent } from './product-page/new-phones/new-phones.component';
import { ServicesPageComponent } from './services-page/services-page.component';
import { PhotoDeckComponent } from './customer-appreciation/photo-deck/photo-deck.component';
import { ProductNotificationModalComponent } from './modal/components/product-notification-modal/product-notification-modal.component';



// Định dạng số, giá tiền kiểu Việt Nam: 22.999.000
registerLocaleData(localeVi);

@NgModule({
  declarations: [
    CustomerAppreciationComponent,
    PhotoDeckComponent,
    ServicesPageComponent,
    AccessoriesPageComponent,
    UsedPhonesPageComponent,
    NewPhonesComponent,
    AppComponent,
    NavbarComponent,
    HomeComponent,
    ProductNewComponent,
    SupportComponent,
    FooterComponent,
    ProductComponent,
    SpecialtyStoresComponent,
    ShopComponent,
    IphoneComponent,
    IpadComponent,
    MacComponent,
    WatchComponent,
    AirPodsComponent,
    TVHomeComponent,
    FunComponent,
    AccessoryComponent,
    SearchComponent,
    CartComponent,
    ProductPageComponent,
    HomePageComponent,
    ProductImageComponent,
    CarouselComponent,
    VideoIphoneComponent,
    LearnIphoneComponent,
    ProductIphoneComponent,
    AccessoriesForIphoneComponent,
    ProductIconsComponent,
    ProductDetailComponent,
    NavProductDetailComponent,
    VideoProductComponent,
    SlideVideoProductComponent,
    OverviewProductComponent,
    TitanComponent,
    BuyProductComponent,
    ProductOptionComponent,
    ProductNotificationModalComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
  ],
  providers: [{ provide: LOCALE_ID, useValue: 'vi' }],
  bootstrap: [AppComponent]
})
export class AppModule { }
