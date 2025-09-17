import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserFormComponent } from './user-form.component';
import { ApiService } from '../../core/api.service';
import { User } from '../../models/api.models';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule, UserFormComponent],
  template: `
  <div class="space-y-4">
    <div class="flex items-center justify-between">
      <h2 class="text-2xl font-semibold">Users</h2>
      <button class="px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700" (click)="openCreate()">Add User</button>
    </div>

    <div *ngIf="showForm()" class="p-4 bg-blue-50 border rounded">
      <app-user-form [loadUser]="load" [data]="editingUser" (closed)="closeForm($event)" (cancel)="closeForm()"></app-user-form>
    </div>

    <div *ngIf="error()" class="p-3 rounded bg-red-50 text-red-700">{{ error() }}</div>
    <div *ngIf="loading()" class="flex items-center gap-2 text-gray-600">
      <span class="h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></span>
      Loading users...
    </div>

    <div *ngIf="!loading() && users().length === 0" class="p-6 text-center text-gray-500">No users found.</div>

    <div *ngIf="!loading() && users().length > 0" class="overflow-x-auto">
      <table class="min-w-full bg-white rounded-lg shadow">
        <thead class="bg-gray-50">
          <tr>
            <th class="text-left p-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Name</th>
            <th class="text-left p-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Username</th>
            <th class="text-left p-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Email</th>
            <th class="text-left p-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Role</th>
            <th class="text-left p-3 text-xs font-semibold uppercase tracking-wide text-gray-600">Actions</th>
          </tr>
        </thead>
        <tbody class="divide-y">
          <tr *ngFor="let u of users()" class="hover:bg-gray-50">
            <td class="p-3">
              <div class="font-medium">{{ u.firstName }} {{ u.lastName }}</div>
              <div class="text-xs text-gray-500">{{ u.phoneNumber || '—' }}</div>
            </td>
            <td class="p-3">{{ u.username }}</td>
            <td class="p-3">{{ u.email }}</td>
            <td class="p-3"><span class="px-2 py-1 rounded text-xs bg-gray-100 text-gray-700">{{ u.role?.name || '—' }}</span></td>
            <td class="p-3">
              <div class="flex items-center gap-2">
                <button class="px-2 py-1 text-blue-600 hover:underline" (click)="editUser(u)">Edit</button>
                <button class="px-2 py-1 text-red-600 hover:underline" (click)="deleteUser(u.id)">Delete</button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  `
})
export class UsersComponent implements OnInit {
  users = signal<User[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  showForm = signal(false);
  editingUser: User | null = null;

  constructor(private api: ApiService) { }

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.error.set(null);
    this.api.getAllUsers().subscribe({
      next: (list) => { this.users.set(list || []); console.log(this.users()); },
      error: () => { this.error.set('Failed to load users.'); this.loading.set(false); },
      complete: () => this.loading.set(false)
    });
  }

  openCreate() { this.editingUser = null; this.showForm.set(true); }
  editUser(user: User) { this.editingUser = user; this.showForm.set(true); }
  closeForm(result?: 'saved' | 'closed') { this.showForm.set(false); if (result === 'saved') this.load(); }
  deleteUser(id?: number) {
    console.log({ id })
    if (!id) return;
    if (!confirm('Delete this user?')) return;
    this.loading.set(true);
    this.api.deleteUser(id).subscribe({
      next: () => this.load(),
      error: () => { this.loading.set(false); this.error.set('Delete failed.'); },
      complete: () => this.loading.set(false)
    });
  }
}


