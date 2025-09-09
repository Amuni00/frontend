import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [ReactiveFormsModule, RouterLink],
    template: `
  <div class="min-h-screen grid place-items-center bg-gray-100">
    <div class="w-full max-w-md p-8 bg-white rounded-lg shadow">
      <h1 class="text-2xl font-semibold mb-6">Welcome back</h1>
      <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-4">
        <div>
          <label class="block text-sm mb-1">Username</label>
          <input formControlName="username" class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label class="block text-sm mb-1">Password</label>
          <input type="password" formControlName="password" class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <button class="w-full px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700" [disabled]="form.invalid || loading">Login</button>
      </form>
      <div class="text-sm text-gray-600 mt-4">Don't have an account? <a routerLink="/register" class="text-blue-600 hover:underline">Register</a></div>
    </div>
  </div>
  `
})
export class LoginComponent implements OnInit {
    loading = false;
    form: FormGroup = new FormGroup({});
    constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) { }

    submit() {
        if (this.form.invalid) return;
        this.loading = true;
        const { username, password } = this.form.value;
        this.auth.login(username || '', password || '').subscribe({
            next: () => this.router.navigateByUrl('/'),
            error: () => this.loading = false,
            complete: () => this.loading = false
        });
    }

    ngOnInit(): void {
        this.form = this.fb.group({ username: ['', Validators.required], password: ['', Validators.required] });
    }
}


