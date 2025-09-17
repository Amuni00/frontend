import { Component, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../core/api.service';
import { TaskDto } from '../../models/api.models';
import { FormsModule } from '@angular/forms';
import { ToastService } from '../../shared/toast/toast.service';

@Component({
  selector: 'app-task-cards',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task-cards.component.html'
})
export class TaskCardsComponent implements OnInit {
  tasks = signal<TaskDto[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);
  remarks = signal<Record<number, string>>({});
  submittingId = signal<number | null>(null);

  constructor(private api: ApiService, private toast: ToastService, private router: Router) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set(null);
    this.api.getAllTasks().subscribe({
      next: r => {
        const userIdStr = localStorage.getItem('userId');
        const currentUserId = userIdStr ? parseInt(userIdStr, 10) : null;
        const isSupport = this.router.url.startsWith('/support');
        const isManager = this.router.url.startsWith('/manager');
        let list = r || [];
        if (currentUserId != null) {
          if (isSupport) {
            list = list.filter((t: any) => t?.assigneeId === currentUserId);
          } else if (isManager) {
            list = list.filter((t: any) => t?.creatorId === currentUserId);
          }
        }
        this.tasks.set(list);
        if (isSupport) {
          console.log('Support TaskCards tasks (filtered by assigneeId):', list);
        } else if (isManager) {
          console.log('Manager TaskCards tasks (filtered by creatorId):', list);
        }
      },
      error: () => this.error.set('Failed to load tasks.'),
      complete: () => this.loading.set(false)
    });
  }

  isManagerView(): boolean { return this.router.url.startsWith('/manager'); }

  setRemark(taskId: number | undefined, value: string) {
    if (!taskId) return;
    this.remarks.set({ ...this.remarks(), [taskId]: value });
  }

  submitRemark(taskId: number | undefined) {
    if (!taskId) return;
    const remark = this.remarks()[taskId] || '';
    if (!remark.trim()) {
      this.toast.show('Please enter a remark.', 'error', 1500);
      return;
    }
    this.submittingId.set(taskId);
    const isSupport = this.router.url.startsWith('/support');
    const req$ = isSupport
      ? this.api.completeTask(taskId, remark)
      : this.api.addTaskRemark(taskId, remark);
    req$.subscribe({
      next: () => {
        if (isSupport) {
          this.toast.show('Task marked as COMPLETED', 'success', 1500);
        } else {
          this.toast.show('Remark submitted', 'success', 1500);
        }
        this.remarks.set({ ...this.remarks(), [taskId]: '' });
        this.load();
      },
      error: () => this.toast.show(isSupport ? 'Failed to complete task' : 'Failed to submit remark', 'error', 2000),
      complete: () => this.submittingId.set(null)
    });
  }
}


