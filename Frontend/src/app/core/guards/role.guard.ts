import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService, HR_ADMIN_ROLE } from '../services/auth.service';

// UI protection only. The backend must still enforce authorization.
export const roleGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.hasRole(HR_ADMIN_ROLE)) {
    return true;
  }

  // Every protected page is HR Admin only, so end the session
  // and explain why on the login page.
  authService.logout();

  return router.createUrlTree(['/login'], {
    queryParams: { reason: 'access-denied' }
  });
};
