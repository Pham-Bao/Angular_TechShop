import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AdminAuthService } from '../admin-auth.service';

@Component({
  selector: 'app-admin-login',
  template: `
    <div class="login-wrap">
      <form class="login-card" (ngSubmit)="submit()">
        <div class="logo">M</div>
        <h1>MiniPhone Admin</h1>
        <p class="sub">Đăng nhập để quản lý máy</p>

        <label class="form-label">Tài khoản</label>
        <input class="form-control mb-3" name="username" [(ngModel)]="username" autocomplete="username" required>

        <label class="form-label">Mật khẩu</label>
        <input class="form-control mb-3" type="password" name="password" [(ngModel)]="password" autocomplete="current-password" required>

        <div class="alert alert-danger py-2" *ngIf="error">{{ error }}</div>

        <button class="btn btn-primary w-100" type="submit">Đăng nhập</button>
        <p class="hint">Tài khoản demo: <b>admin</b> / <b>admin123</b></p>
      </form>
    </div>
  `,
  styles: [`
    .login-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: #f5f5f7; padding: 16px; }
    .login-card { width: 100%; max-width: 380px; background: #fff; border: 1px solid #e8e8ed; border-radius: 16px; padding: 32px; }
    .logo { width: 44px; height: 44px; border-radius: 12px; background: #0071e3; color: #fff; font-weight: 700; font-size: 20px;
            display: flex; align-items: center; justify-content: center; margin-bottom: 16px; }
    h1 { font-size: 22px; font-weight: 700; margin: 0; }
    .sub { color: #6e6e73; margin: 4px 0 24px; }
    .form-label { font-size: 13px; font-weight: 600; }
    .hint { margin: 16px 0 0; font-size: 13px; color: #8e8e93; text-align: center; }
  `],
})
export class AdminLoginComponent {
  username = '';
  password = '';
  error = '';

  constructor(private auth: AdminAuthService, private router: Router) {
    if (auth.isLoggedIn()) this.router.navigate(['/admin/dashboard']);
  }

  submit(): void {
    if (this.auth.login(this.username.trim(), this.password)) {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.error = 'Sai tài khoản hoặc mật khẩu';
    }
  }
}
