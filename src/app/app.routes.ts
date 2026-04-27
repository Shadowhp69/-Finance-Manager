import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent) },
  { path: 'transactions/add', loadComponent: () => import('./pages/add-transaction/add-transaction').then(m => m.AddTransactionComponent) },
  { path: 'transactions/edit/:id', loadComponent: () => import('./pages/add-transaction/add-transaction').then(m => m.AddTransactionComponent) },
  { path: 'reports', loadComponent: () => import('./pages/reports/reports').then(m => m.ReportsComponent) },
];

