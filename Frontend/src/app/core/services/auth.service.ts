import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { LoginRequest } from '../models/auth/login-request.model';
import { LoginResponse } from '../models/auth/login-response.model';

// Must exactly match the role name seeded by the backend.
export const HR_ADMIN_ROLE = 'HR Admin';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/Auth';

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/login`,
      request
    ).pipe(
      tap(response => {
        sessionStorage.setItem('authToken', response.token);
        sessionStorage.setItem('userEmail', response.email);
        sessionStorage.setItem('userRoles', JSON.stringify(response.roles));
        sessionStorage.setItem('tokenExpiry', response.expiresAt);
      })
    );
  }

  getToken(): string | null {
    return sessionStorage.getItem('authToken');
  }

  getUserEmail(): string | null {
    return sessionStorage.getItem('userEmail');
  }

  getUserRoles(): string[] {
    try {
      const roles: unknown = JSON.parse(
        sessionStorage.getItem('userRoles') || '[]'
      );

      return Array.isArray(roles) ? roles : [];
    } catch {
      return [];
    }
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    const expiry = sessionStorage.getItem('tokenExpiry');

    return !!token && !!expiry &&
      new Date(expiry).getTime() > Date.now();
  }

  hasRole(role: string): boolean {
    return this.getUserRoles().includes(role);
  }

  logout(): void {
    sessionStorage.removeItem('authToken');
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('userRoles');
    sessionStorage.removeItem('tokenExpiry');
  }
}
