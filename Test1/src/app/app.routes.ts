import { Routes } from '@angular/router';
import { HomepageComponent } from './homepage/homepage';
import { CartComponent } from './cart/cart';

export const routes: Routes = [
  { path: '', component: HomepageComponent },
  { path: 'cart', component: CartComponent }
];
