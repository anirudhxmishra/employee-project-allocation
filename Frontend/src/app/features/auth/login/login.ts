import { Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

import {
  AuthService,
  HR_ADMIN_ROLE
} from '../../../core/services/auth.service';

const ACCESS_DENIED_MESSAGE =
  'Your account does not have access to this portal.';

const REASON_MESSAGES: Record<string, string> = {
  'session-expired': 'Your session has expired. Please sign in again.',
  'access-denied': ACCESS_DENIED_MESSAGE
};

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly isLoading = signal(false);
  readonly errorMessage = signal('');
  readonly noticeMessage = signal('');
  readonly showPassword = signal(false);
  readonly currentYear = new Date().getFullYear();

  loginForm = this.fb.nonNullable.group({
    email: ['', [
      Validators.required,
      Validators.email
    ]],
    password: ['', [
      Validators.required
    ]]
  });

  constructor() {
    this.route.queryParamMap
      .pipe(takeUntilDestroyed())
      .subscribe(params => {
        const reason = params.get('reason') ?? '';
        this.noticeMessage.set(REASON_MESSAGES[reason] ?? '');
      });
  }

  togglePassword(): void {
    this.showPassword.update(visible => !visible);
  }

  onSubmit(): void {
    if (this.loginForm.invalid || this.isLoading()) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.errorMessage.set('');
    this.noticeMessage.set('');

    this.authService.login(this.loginForm.getRawValue()).subscribe({
      next: () => {
        this.isLoading.set(false);

        if (!this.authService.hasRole(HR_ADMIN_ROLE)) {
          this.authService.logout();
          this.errorMessage.set(ACCESS_DENIED_MESSAGE);
          return;
        }

        this.router.navigateByUrl('/dashboard');
      },
      error: (error) => {
        this.isLoading.set(false);

        if (error.status === 401) {
          this.errorMessage.set('Invalid email or password.');
        } else {
          this.errorMessage.set(
            'Unable to sign in. Please try again later.'
          );
        }
      }
    });
  }
}
