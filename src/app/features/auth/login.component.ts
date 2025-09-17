import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [ReactiveFormsModule,CommonModule],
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
        <p *ngIf="errorMsg" class="text-sm text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">
          {{ errorMsg }}
        </p>
      </form>
      
    </div>
  </div>
  `
})
export class LoginComponent implements OnInit {
    loading = false;
    form: FormGroup = new FormGroup({});
    errorMsg: string | null = null;
    constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) { }

    submit() {
        if (this.form.invalid) return;
        this.loading = true;
        this.errorMsg = null;
        const { username, password } = this.form.value;
        this.auth.login(username || '', password || '').subscribe({
            next: (response) => {
                console.log('Login component received:', response); // Debug log
                
                // Extract user role from the response data structure
                const responseData = response.data;
                const user = responseData?.user;
                // Store user id in local storage
                if (user?.id != null) {
                    localStorage.setItem('userId', String(user.id));
                }
                const userRole = user?.role?.name;
                
                console.log('User role determined:', userRole); // Debug log
                
                if (userRole === 'Admin') {
                    this.router.navigateByUrl('/admin');
                } else if (userRole === 'Manager') {
                    this.router.navigateByUrl('/manager');
                } else if (userRole === 'Support') {
                    this.router.navigateByUrl('/support/task-cards');
                } else {
                    console.warn('Unknown user role:', userRole);
                    // Default fallback
                    this.router.navigateByUrl('/login');
                }
            },
            error: (error) => {
                console.error('Login error:', error);
                this.errorMsg = 'Incorrect username or password';
                this.loading = false;
            },
            complete: () => this.loading = false
        });
    }

    ngOnInit(): void {
        this.form = this.fb.group({ username: ['', Validators.required], password: ['', Validators.required] });
    }
}


