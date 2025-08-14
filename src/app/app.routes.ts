import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';

export const appRoutes: Routes = [

  {
    path: 'auth',
    loadComponent: () =>
      import('./features/auth/login.component').then(m => m.LoginComponent)
  },


  {
    path: 'products',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/products/products.component').then(m => m.ProductsComponent)
  },


  {
    path: 'carts',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/carts/cart.component').then(m => m.CartComponent)
  },


  {
    path: 'checkout',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/checkout/checkout.component').then(m => m.CheckoutComponent)
  },


  {
    path: 'sales',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/sales/sales-list.component').then(m => m.SalesListComponent)
  },


  {
    path: 'users',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./features/users/users-list.component').then(m => m.UsersListComponent)
  },


  { path: '', redirectTo: 'auth', pathMatch: 'full' },

  {
    path: '**',
    loadComponent: () =>
      import('./features/auth/login.component').then(m => m.LoginComponent)
  }
];
