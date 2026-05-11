import { Routes } from '@angular/router';
import { LayoutComponent } from './layout/layout/layout.component';

export const routes: Routes = [
  // 1. HALAMAN LOGIN (Pintu Masuk Pertama)
  {
    path: '', // Kalau URL kosong
    loadComponent: () => import('./features/login/login.component').then(c => c.LoginComponent),
    pathMatch: 'full'
  },
  
  // 2. HALAMAN DASHBOARD (Dibungkus Layout/Sidebar/Header)
  {
    path: 'dashboard', // Harus lewat pintu '/dashboard'
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'live-fleet', pathMatch: 'full' },
      { 
        path: 'live-fleet', 
        loadComponent: () => import('./features/live-fleet/live-fleet.component').then(c => c.LiveFleetComponent) 
      },
      { 
        path: 'survey-topo', 
        loadComponent: () => import('./features/survey-topo/survey-topo.component').then(c => c.SurveyTopoComponent) 
      }
    ]
  },
  
  // 3. JIKA URL NGACO -> Balikin ke Login
  { path: '**', redirectTo: '' }
];