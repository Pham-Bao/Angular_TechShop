import { Injectable, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

const AUTH_KEY = 'miniphone_admin_auth';

/**
 * Đăng nhập giả để demo giao diện. Tài khoản: admin / admin123.
 * Khi có backend: gọi POST /auth/login, lưu JWT thay cho cờ này.
 */
@Injectable({ providedIn: 'root' })
export class AdminAuthService {
  login(username: string, password: string): boolean {
    const ok = username === 'admin' && password === 'admin123';
    if (ok) localStorage.setItem(AUTH_KEY, username);
    return ok;
  }

  logout(): void {
    localStorage.removeItem(AUTH_KEY);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem(AUTH_KEY);
  }

  get username(): string {
    return localStorage.getItem(AUTH_KEY) ?? '';
  }
}

export const adminAuthGuard: CanActivateFn = () => {
  const auth = inject(AdminAuthService);
  return auth.isLoggedIn() ? true : inject(Router).createUrlTree(['/admin/login']);
};
