import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../service/auth-service';

export const matchUserGuard: CanMatchFn = (route, segments) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  if (authService.isUser() === 'user') {
    return true;
  }
  router.navigate(['/login']);
  return false;
};
