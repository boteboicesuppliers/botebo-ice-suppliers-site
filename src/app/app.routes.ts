import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { AboutUs } from './pages/about-us/about-us';
import { Products } from './pages/products/products';
import { Faqs } from './pages/faqs/faqs';
import { ContactUs } from './pages/contact-us/contact-us';
import { Order } from './pages/order/order';
import { PrivacyPolicy } from './pages/privacy-policy/privacy-policy';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'about-us', component: AboutUs },
  { path: 'products', component: Products },
  { path: 'faqs', component: Faqs },
  { path: 'contact-us', component: ContactUs },
  { path: 'order', component: Order },
  { path: 'privacy-policy', component: PrivacyPolicy },
  { path: '**', redirectTo: '' },
];