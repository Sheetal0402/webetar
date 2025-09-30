import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  // Public routes
  {
    path: '',
    loadComponent: () => import('./pages/landing/landing').then(m => m.Landing)
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/auth').then(m => m.AuthComponent)
  },
  
  // Protected dashboard routes
  {
    path: 'dashboard',
    loadComponent: () => import('./layout/dashboard-layout/dashboard-layout').then(m => m.DashboardLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: '',
        loadComponent: () => import('./pages/dashboard-overview/dashboard-overview').then(m => m.DashboardOverviewComponent)
      },
      {
        path: 'habits',
        loadComponent: () => import('./pages/habits/habits').then(m => m.HabitsComponent)
      },
      {
        path: 'journal',
        loadComponent: () => import('./pages/journal/journal').then(m => m.JournalComponent)
      },
      {
        path: 'progress',
        loadComponent: () => import('./pages/progress/progress').then(m => m.ProgressComponent)
      }
    ]
  },
  
  // Redirect any unknown paths to landing
  {
    path: '**',
    redirectTo: ''
  }
];
