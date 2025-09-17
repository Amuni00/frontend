import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ApiService } from '../../core/api.service';
import { ToastService } from '../../shared/toast/toast.service';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
  <form [formGroup]="form" class="grid gap-4">
    <div>
      <label class="block text-sm mb-1">Title</label>
      <input formControlName="title" required class="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500" />
    </div>
    <div>
      <label class="block text-sm mb-1">Description</label>
      <textarea formControlName="description" class="w-full px-3 py-2 border rounded h-24 focus:outline-none focus:ring-2 focus:ring-blue-500"></textarea>
    </div>
    <div class="grid grid-cols-3 gap-3">
      <div>
        <label class="block text-sm mb-1">Due date</label>
        <input type="date" formControlName="dueDate" required class="w-full px-3 py-2 border rounded" [attr.min]="todayString" />
      </div>
      <div>
        <label class="block text-sm mb-1">Priority</label>
        <select formControlName="priority" required class="w-full px-3 py-2 border rounded">
          <option value="LOW">LOW</option>
          <option value="MEDIUM">MEDIUM</option>
          <option value="HIGH">HIGH</option>
        </select>
      </div>
      
    </div>
    <div class="flex items-center gap-2 justify-end">
      <button type="button" class="px-3 py-2 rounded bg-gray-100" (click)="cancel.emit()">Cancel</button>
      <button class="px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-700" [disabled]="form.invalid || loading" (click)="save()">Save</button>
    </div>
  </form>
  `
})
export class TaskFormComponent implements OnInit, OnChanges {
  @Input() data: any;
  @Output() closed = new EventEmitter<'saved' | 'closed'>();
  @Output() cancel = new EventEmitter<void>();
  loading = false;
  form: FormGroup = new FormGroup({});
  todayString = '';
	constructor(private fb: FormBuilder, private api: ApiService, private toast: ToastService) { }
  ngOnInit() {
    const today = new Date();
    this.todayString = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    this.form = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      dueDate: ['', [Validators.required, this.nonPastDateValidator.bind(this)]],
      // creator: [1],
      priority: ['MEDIUM', Validators.required],
      status: ['OPEN']
    });
    this.prefillFromInput();
  }
  ngOnChanges(changes: SimpleChanges) {
    if (changes['data'] && !changes['data'].firstChange && this.form) {
      this.prefillFromInput();
    }
  }
  private prefillFromInput() {
    if (!this.data) return;
    const d = this.data;
    const due = d.dueDate ? new Date(d.dueDate) : null;
    const yyyyMMdd = due ? `${due.getFullYear()}-${String(due.getMonth() + 1).padStart(2, '0')}-${String(due.getDate()).padStart(2, '0')}` : '';
    this.form.patchValue({
      title: d.title || '',
      description: d.description || '',
      dueDate: yyyyMMdd,
      priority: d.priority || 'MEDIUM',
      status: d.status || 'OPEN'
    });
  }
  save() {
    if (this.form.invalid) { this.form.markAllAsTouched(); this.toast.show('Please fill all required fields', 'error', 2000); return; }
    const userIdStr = localStorage.getItem('userId');
    const creatorId = userIdStr ? parseInt(userIdStr, 10) : null;
    const formVal = {
      ...this.form.value,
      ...(creatorId != null ? { creator: { id: creatorId } } : {})
    };

    console.log(formVal);
    this.loading = true;
		const isUpdate = !!this.data?.id;
		const obs = isUpdate ? this.api.updateTask(this.data.id, formVal) : this.api.createTask(formVal);
		obs.subscribe({
			next: () => { this.toast.show(isUpdate ? 'Task updated successfully' : 'Task created successfully', 'success', 2000); this.closed.emit('saved'); },
      error: (err) => {
        if (err?.type === 'validation' && err.payload) {
          Object.keys(err.payload).forEach(field => {
            const ctrl = this.form.get(field);
            if (ctrl) ctrl.setErrors({ server: err.payload[field].join(' ') });
          });
        }
        this.loading = false;
      },
      complete: () => this.loading = false
    });
  }

  private nonPastDateValidator(control: any) {
    const value = control?.value as string;
    if (!value) return null;
    const selected = new Date(value);
    selected.setHours(0,0,0,0);
    const today = new Date();
    today.setHours(0,0,0,0);
    return selected < today ? { pastDate: true } : null;
  }
}


