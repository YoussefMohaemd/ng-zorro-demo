import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [

  { path: '', redirectTo: 'auth/login', pathMatch: 'full' },

  {
    path: 'auth',
    children: [
      {
        path: 'login',
        loadComponent: () =>
          import('./features/pages/auth/login.component').then(c => c.LoginComponent),
        data: { layout: false },
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./features/pages/auth/register.component').then(c => c.RegisterComponent),
        data: { layout: false },
      },
      {
        path: 'forgot-password',
        loadComponent: () =>
          import('./features/pages/auth/forgot-password.component').then(c => c.ForgotPasswordComponent),
        data: { layout: false },
      },
      {
        path: 'reset-password',
        loadComponent: () =>
          import('./features/pages/auth/reset-password.component').then(c => c.ResetPasswordComponent),
        data: { layout: false },
      },
      { path: '', redirectTo: 'login', pathMatch: 'full' },
    ],
  },

  {
    path: 'dashboard',
    canMatch: [AuthGuard],
    loadComponent: () =>
      import('./features/pages/dashboard/dashboard.component').then(c => c.DashboardComponent),
  },

  {
    path: 'products',
    canMatch: [AuthGuard],
    loadComponent: () =>
      import('./features/pages/products/products.component').then(c => c.ProductsComponent),
  },

  {
    path: 'products/:id',
    canMatch: [AuthGuard],
    loadComponent: () =>
      import('./features/pages/product-detail/product-detail.component').then(c => c.ProductDetailComponent),
  },

  {
    path: 'orders',
    canMatch: [AuthGuard],
    loadComponent: () =>
      import('./features/pages/orders/orders.component').then(c => c.OrdersComponent),
  },

  {
    path: 'users',
    canMatch: [AuthGuard],
    loadComponent: () =>
      import('./features/pages/users/users.component').then(c => c.UsersComponent),
  },

  { path: '**', redirectTo: '/dashboard' },
];