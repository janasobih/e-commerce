import { Routes } from '@angular/router';

import { Home as FrontendHome } from './frontend/home/home';
import { Contact as FrontendContact } from './frontend/contact/contact';
import { Policy as FrontendPolicy } from './frontend/policy/policy';
import { Fac } from './frontend/faq/fac';
import { Product as FrontendProduct } from './frontend/product/product';
import { About as frontendAbout } from './frontend/about/about';
import { ProductDetails } from './frontend/product-details/product-details';
import { Login } from './frontend/login/login';
import { SignUp } from './frontend/sign-up/sign-up';
import { UserProfile } from './frontend/user-profile/user-profile';
import { Frontend } from './frontend/frontend';

import { Dashboard } from './dashboard/dashboard';
import { Home } from './dashboard/home/home';
import { Hero } from './dashboard/hero/hero';
import { Product } from './dashboard/product/product';
import { Category } from './dashboard/category/category';
import { SubCategory } from './dashboard/sub-category/sub-category';
import { Policy } from './dashboard/policy/policy';
import { FAQs } from './dashboard/faqs/faqs';
import { About } from './dashboard/about/about';
import { Contact } from './dashboard/contact/contact';
import { Reviews } from './dashboard/reviews/reviews';
import { Orders } from './dashboard/orders/orders';

import { Notfound } from './shared/notfound/notfound';
import { adminGuardGuard } from './core/guards/admin-guard-guard';
import { authGuardGuard } from './core/guards/auth-guard-guard';
import { Cart } from './frontend/cart/cart';
import { CheckOut } from './frontend/check-out/check-out';

export const routes: Routes = [
  {
    path: '',
    component: Frontend,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: FrontendHome },
      { path: 'product', component: FrontendProduct },
      { path: 'products/:slug', component: ProductDetails },
      { path: 'cart', component: Cart },
      { path: 'checkout', component: CheckOut },
      { path: 'about', component: frontendAbout },
      { path: 'faqs', component: Fac },
      { path: 'policy', component: FrontendPolicy },
      { path: 'contact', component: FrontendContact },
      { path: 'login', component: Login },
      { path: 'signup', component: SignUp },
      { path: 'userprofile', component: UserProfile, canActivate: [authGuardGuard] },
    ],
  },

  {
    path: 'dashboard',
    component: Dashboard,
    canActivate: [adminGuardGuard],
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'hero', component: Hero },
      { path: 'products', component: Product },
      { path: 'category', component: Category },
      { path: 'subcategory', component: SubCategory },
      { path: 'about', component: About },
      { path: 'reviews', component: Reviews },
      { path: 'orders', component: Orders },
      { path: 'policy', component: Policy },
      { path: 'faqs', component: FAQs },
      { path: 'contact', component: Contact },
    ],
  },

  { path: '**', component: Notfound },
];
