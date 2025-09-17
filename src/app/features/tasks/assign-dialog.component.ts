import { Component, Inject, OnInit, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { User } from '../../models/api.models';
import { ToastService } from '../../shared/toast/toast.service';

@Component({
    selector: 'app-assign-dialog',
    standalone: true,
    imports: [CommonModule, FormsModule],
    template: `
  <div class="p-1">
    <h2 class="text-lg font-semibold mb-3">Assign task</h2>
    <div *ngIf="usersLoading()" class="flex items-center gap-2 text-gray-600 mb-2">
      <span class="h-4 w-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></span>
      Loading users...
    </div>
    <div *ngIf="usersError()" class="mb-2 p-2 rounded bg-red-50 text-red-700">{{ usersError() }}</div>
    <div *ngIf="!usersLoading() && users().length === 0" class="text-gray-500">No users found.</div>
    <div *ngIf="!usersLoading() && users().length > 0" class="space-y-3">
      <select class="w-full px-3 py-2 border rounded" [(ngModel)]="selectedId">
        <option [ngValue]="null">Select a user…</option>
        <option *ngFor="let u of users()" [ngValue]="u.id">{{ u.firstName }} {{ u.lastName }} ({{u.username}})</option>
      </select>
      <div class="flex justify-end gap-2">
        <button class="px-3 py-2 rounded bg-gray-100" (click)="close()">Cancel</button>
        <button class="px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700" [disabled]="!selectedId || submitting()" (click)="assign()">Assign</button>
      </div>
    </div>
  </div>
  `
})
export class AssignDialogComponent implements OnInit {
    users = signal<User[]>([]);
    usersLoading = signal(false);
    usersError = signal<string | null>(null);
    submitting = signal(false);
    selectedId: number | null = null;

    constructor(
        private api: ApiService,
        private toast: ToastService,
        private dialogRef: MatDialogRef<AssignDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: { taskId: number }
    ) { }

    ngOnInit() { this.loadUsers(); }

    loadUsers() {
        this.usersLoading.set(true);
        this.usersError.set(null);
        this.api.getSupportUsers().subscribe({
            next: (list) => this.users.set(list as User[]),
            error: () => { this.usersError.set('Failed to load users.'); this.usersLoading.set(false); },
            complete: () => this.usersLoading.set(false)
        });
    }

    assign() {
        if (!this.selectedId) return;
        this.submitting.set(true);
        this.api.assignTask(this.data.taskId, this.selectedId).subscribe({
            next: (response: any) => {
                this.toast.show('Task assigned', 'success', 2000);
                this.submitting.set(false);
                this.dialogRef.close('assigned');
                console.log(response);
            },
            error: (err: any) => {
                // if (err?.successText == "OK") {
                //     this.toast.show('Task assigned', 'success', 2000);
                // }
                // this.toast.show('Assign failed', 'error', 2500); this.submitting.set(false); 
                this.dialogRef.close('assigned');
                this.submitting.set(false);
                console.log(err);
            },
            complete: () => this.submitting.set(false)
        });
    }

    close() { this.dialogRef.close(); }
}


