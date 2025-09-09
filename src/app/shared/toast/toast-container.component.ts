import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from './toast.service';

@Component({
    selector: 'app-toast-container',
    standalone: true,
    imports: [CommonModule],
    template: `
  <div class="fixed top-4 right-4 z-50 space-y-2 w-[90vw] max-w-sm">
    <div *ngFor="let t of toasts()" class="px-4 py-3 rounded shadow text-white"
         [ngClass]="{
           'bg-blue-600': t.type === 'info',
           'bg-green-600': t.type === 'success',
           'bg-red-600': t.type === 'error'
         }">
      {{ t.message }}
    </div>
  </div>
  `
})
export class ToastContainerComponent {
    toasts = computed(() => this.toastService.toasts());
    constructor(private toastService: ToastService) { }
}


