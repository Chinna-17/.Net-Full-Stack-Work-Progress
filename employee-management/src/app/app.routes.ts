
import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { AdminDashboard } from './pages/admin-dashboard/admin-dashboard';
import { EmployeeDashboard } from './pages/employee-dashboard/employee-dashboard';
import { EmployeeList } from './pages/employee-list/employee-list';
import { Unauthorized } from './pages/unauthorized/unauthorized';
import { userRoleGuard } from './guards/role/user-role-guard';
import { userAuthGuard } from './guards/auth/user-auth-guard';


export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'login',
    component: Login
  },

  {
    path: 'admin/dashboard',
    component: AdminDashboard,
    canActivate: [userAuthGuard, userRoleGuard],
    data: { role: 'ADMIN' }
  },

  {
    path: 'admin/employees',
    component: EmployeeList,
    canActivate: [userAuthGuard, userRoleGuard],
    data: { role: 'ADMIN' }
  },

  {
    path: 'employee/dashboard',
    component: EmployeeDashboard,
    canActivate: [userAuthGuard, userRoleGuard],
    data: { role: 'EMPLOYEE' }
  },

  {
    path: 'unauthorized',
    component: Unauthorized
  },

  {
    path: '**',
    redirectTo: 'login'
  }

];
