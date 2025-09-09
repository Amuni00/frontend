import { Injectable, signal } from '@angular/core';

export interface Toast {
    id: number;
    message: string;
    type: 'info' | 'success' | 'error';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
    toasts = signal<Toast[]>([]);
    private nextId = 1;

    show(message: string, type: Toast['type'] = 'info', durationMs = 3000) {
        const toast: Toast = { id: this.nextId++, message, type };
        this.toasts.update(list => [toast, ...list]);
        setTimeout(() => this.dismiss(toast.id), durationMs);
    }

    dismiss(id: number) {
        this.toasts.update(list => list.filter(t => t.id !== id));
    }
}


