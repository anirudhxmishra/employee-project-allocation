import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

import { AuthService } from '../services/auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const token = authService.getToken();

  // Do not attach a token to the login request. A 401 from login means
  // wrong credentials, so the login page handles it.
  if (!token || req.url.includes('/api/Auth/login')) {
    return next(req);
  }

  const authReq = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(authReq).pipe(
    catchError((error: HttpErrorResponse) => {
      // Redirect only if the rejected token is still the current one. This
      // prevents repeat redirects when several requests fail together.
      if (error.status === 401 && authService.getToken() === token) {
        authService.logout();
        router.navigate(['/login'], {
          queryParams: { reason: 'session-expired' },
          replaceUrl: true
        });
      }

      return throwError(() => error);
    })
  );
};
