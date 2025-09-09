import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [ReactiveFormsModule, RouterLink],
    template: `
  <div class="min-h-screen grid place-items-center bg-gray-100">
    <div class="w-full max-w-md p-8 bg-white rounded-lg shadow">
      <h1 class="text-2xl font-semibold mb-6">Create your account</h1>
      <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-4">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm mb-1">First name</label>
            <input formControlName="firstName" class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label class="block text-sm mb-1">Last name</label>
            <input formControlName="lastName" class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
          </div>
        </div>
        <div>
          <label class="block text-sm mb-1">Email</label>
          <input type="email" formControlName="email" class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label class="block text-sm mb-1">Username</label>
          <input formControlName="username" class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <div>
          <label class="block text-sm mb-1">Password</label>
          <input type="password" formControlName="password" class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
        </div>
        <button class="w-full px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700" [disabled]="form.invalid || loading">Create account</button>
      </form>
      <div class="text-sm text-gray-600 mt-4">Already have an account? <a routerLink="/login" class="text-blue-600 hover:underline">Sign in</a></div>
    </div>
  </div>
  `
})
export class RegisterComponent implements OnInit {
    loading = false;
    form: FormGroup = new FormGroup({});
    constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) { }
    submit() {
        if (this.form.invalid) return;
        this.loading = true;
        this.auth.register(this.form.value).subscribe({
            next: () => this.router.navigateByUrl('/login'),
            error: () => this.loading = false,
            complete: () => this.loading = false
        });
    }

    ngOnInit(): void {
        this.form = this.fb.group({
            firstName: ['', Validators.required],
            lastName: ['', Validators.required],
            email: ['', [Validators.required, Validators.email]],
            username: ['', Validators.required],
            password: ['', Validators.required],
        });
    }
}


