import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Register } from './pages/register/register';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { TicketList } from './pages/ticket-list/ticket-list';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: 'register',
    component: Register
  },
  {
    path: 'dashboard',
    component: AdminDashboard
  },
  { 
    path: 'user-dashboard',
    component: DashboardComponent
  },
  {
    path: 'ticket-list',
    component: TicketList
  },
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  }
];