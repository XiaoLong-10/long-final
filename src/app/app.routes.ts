import { Routes } from '@angular/router';
// Update the import path to match the actual file name and location
import { ProductPage } from './product-page/product-page';
import { ProductDetail } from './product-detail/product-detail';
// Update the import path if the file is named differently or located elsewhere
import { Checkout } from './checkout/checkout';
// If the actual file is named 'checkout.component.ts' and exists in './checkout/', this should work.
// Otherwise, correct the path to match the actual location and filename, e.g.:
// import { Checkout } from './checkout/Checkout.component';
// import { Checkout } from './checkout/checkoutComponent';
import { Home } from './home/home';
import { Cart } from './cart/cart';

export const routes: Routes = [
  {
        path: '',
        component: Home
    },
    {
        path: 'cart', 
        component: Cart
    },
    {
        path: 'ProductDetail',
        component: ProductDetail
    },
    {
        path: 'checkout',
        component: Checkout
    },
    {
        path: 'product-page',
        component: ProductPage
    }
  ];
