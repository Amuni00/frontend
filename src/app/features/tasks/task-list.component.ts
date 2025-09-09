import { Component, OnInit, signal } from '@angular/core';
import { NgIf, CommonModule, DatePipe, NgClass } from '@angular/common';
import { ApiService } from '../../core/api.service';
import { TaskDto, User } from '../../models/api.models';
import { CursorRuleDirective } from '../../shared/directives/cursor-rule.directive';
import { TaskFormComponent } from './task-form.component';
import { ToastService } from '../../shared/toast/toast.service';
import { MatDialog } from '@angular/material/dialog';
import { AssignDialogComponent } from './assign-dialog.component';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, CursorRuleDirective, TaskFormComponent],
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {
  tasks = signal<TaskDto[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  users = signal<User[]>([]);
  usersLoading = signal(false);
  usersError = signal<string | null>(null);
  showForm = signal(false);
  editingTask: TaskDto | null = null;
  assigningId = signal<number | null>(null);

  displayedColumns = ['id', 'title', 'assigneeName', 'status', "Due Date", 'Assign', "Actions"];

  constructor(private api: ApiService, private toast: ToastService, private dialog: MatDialog) { }

  ngOnInit() { this.load(); }

  load() {
    this.loading.set(true);
    this.error.set(null);
    this.api.getAllTasks().subscribe({
      next: (r) => { this.tasks.set(r); console.log(r) },
      error: (e) => { console.error(e); this.error.set('Failed to load tasks.'); },
      complete: () => this.loading.set(false)
    });
  }

  private loadUsers() {
    this.usersLoading.set(true);
    this.usersError.set(null);
    this.api.getAllUsers().subscribe({
      next: (list) => this.users.set(list || []),
      error: () => { this.usersError.set('Failed to load users.'); this.usersLoading.set(false); },
      complete: () => this.usersLoading.set(false)
    });
  }

  openCreate() { this.editingTask = null; this.showForm.set(true); if (this.users().length === 0) this.loadUsers(); }
  closeForm(result?: 'saved' | 'closed') { this.showForm.set(false); if (result === 'saved') this.load(); }
  editTask(task: TaskDto) { this.editingTask = task; this.showForm.set(true); }
  openAssign(task: TaskDto) {
    if (!task.id) return;
    const ref = this.dialog.open(AssignDialogComponent, { data: { taskId: task.id } });
    ref.afterClosed().subscribe(res => { if (res === 'assigned') this.load(); });
  }
  deleteTask(id?: number) {
    if (!id) return;
    if (!confirm('Delete this task?')) return;
    this.loading.set(true);
    this.api.deleteTask(id).subscribe({
      next: () => this.load(),
      error: () => { this.loading.set(false); this.error.set('Delete failed.'); }
    });
  }

  assignTaskTo(taskId: number | undefined, userIdStr: string) {
    if (!taskId) return;
    const userId = Number(userIdStr);
    if (!userId) return;
    this.assigningId.set(taskId);
    this.api.assignTask(taskId, +userId).subscribe({
      next: (response) => {
        this.toast.show('Task assigned', 'success', 2000); this.load(); console.log(response);
      },
      // error: (err: any) => { this.toast.show(err?.message, 'error', 2500); this.assigningId.set(null); console.log(err) },
      // complete: () => this.assigningId.set(null)
    });
  }
}


