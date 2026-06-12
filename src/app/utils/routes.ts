import { Routes } from '@angular/router';
import { AuthPage } from '../pages/auth-page/auth-page';
import { Dashboard } from '../pages/dashboard/dashboard';

export const routes: Routes = [
  { path: '', component: AuthPage },
  { path: 'auth', component: AuthPage },
  { path: 'dashboard', component: Dashboard },
];
