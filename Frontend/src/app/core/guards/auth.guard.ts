import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // A token that exists but fails the check has expired.
  const expired = !!authService.getToken();
  authService.logout();

  return router.createUrlTree(['/login'], {
    queryParams: expired ? { reason: 'session-expired' } : {}
  });
};
