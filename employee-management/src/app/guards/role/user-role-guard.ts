import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth';

export const userRoleGuard: CanActivateFn = (route, state) => {

  const authservice = inject(AuthService);
  const router = inject(Router)

  const user = authservice.getUser();
  const requiredRole = route.data['role'];

  if (!user) {
    router.navigate(['/login']);
    return false;
  }

  if (user.role !== requiredRole) {
    router.navigate(['/unauthorized']);
    return false;
  }

  return true;

};
