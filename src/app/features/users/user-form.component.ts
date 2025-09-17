import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { Role } from '../../models/api.models';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [ReactiveFormsModule, NgFor, NgIf],
  template: `
  <form [formGroup]="form" class="grid gap-4">
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label class="block text-sm mb-1">First name</label>
        <input formControlName="firstName" required class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      <div>
        <label class="block text-sm mb-1">Last name</label>
        <input formControlName="lastName" required class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label class="block text-sm mb-1">Username</label>
        <input formControlName="username" required class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      <div>
        <label class="block text-sm mb-1">Email</label>
        <input type="email" formControlName="email" required class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <div>
        <label class="block text-sm mb-1">Phone</label>
        <input formControlName="phoneNumber" class="w-full px-3 py-2 border rounded" />
      </div>
      <div>
        <label class="block text-sm mb-1">Role</label>
        <select formControlName="roleId" required class="w-full px-3 py-2 border rounded">
          <option *ngFor="let r of roles" [value]="r.id ?? 0">{{ r.name }}</option>
        </select>
      </div>
    </div>
    <div *ngIf="data === null || data === undefined">
      <label class="block text-sm mb-1">Password</label>
      <input type="password" formControlName="password" required class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>
    <div class="flex items-center gap-2 justify-end">
      <button type="button" class="px-3 py-2 rounded bg-gray-100" (click)="cancel.emit()">Cancel</button>
      <button class="px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700" [disabled]="form.invalid || loading" (click)="save()">Save</button>
    </div>
  </form>
  `
})
export class UserFormComponent implements OnInit {
  @Input() data: any;
  @Output() closed = new EventEmitter<'saved' | 'closed'>();
  @Output() cancel = new EventEmitter<void>();
  @Input() loadUser: () => void = () => { };
  loading = false;
  roles: Role[] = [];
  form: FormGroup = new FormGroup({});
  constructor(private fb: FormBuilder, private api: ApiService) { }

  ngOnInit() {
    this.form = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: [''],
      password: ['', [Validators.required]],
      roleId: [null, Validators.required]
    });

    this.api.getRoles().subscribe({ next: (r) => this.roles = r || [] });
    if (this.data) {
      this.form.patchValue({
        firstName: this.data.firstName || '',
        lastName: this.data.lastName || '',
        username: this.data.username || '',
        email: this.data.email || '',
        phoneNumber: this.data.phoneNumber || '',
        roleId: this.data.role?.id || null
      });
      // Hide and disable password requirement on edit
      this.form.get('password')?.clearValidators();
      this.form.get('password')?.updateValueAndValidity();
    }
  }
  save() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.loading = true;
    const payload = {
      firstName: this.form.value.firstName,
      lastName: this.form.value.lastName,
      username: this.form.value.username,
      email: this.form.value.email,
      phoneNumber: this.form.value.phoneNumber,
      password: this.form.value.password,
      role: { id: this.form.value.roleId }
    } as any;
    const isUpdate = !!this.data?.id;
    const obs = isUpdate ? this.api.updateUser(this.data.id, payload) : this.api.createUser(payload);
    obs.subscribe({
      next: () => { this.closed.emit('saved'); },
      error: () => { this.loading = false; },
      complete: () => { this.loading = false; this.loadUser() }
    });
  }
}


