import { Routes } from '@angular/router';
import { Login } from './login/login';
import { authGuard } from '../Service/auth.guard';
import { noAuthGuard } from '../Service/auth.guard';

export const routes: Routes = [
     // Public Routes
  {
    path: 'login',
    component: Login,
    canActivate: [noAuthGuard],
  },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full',
  }
];
