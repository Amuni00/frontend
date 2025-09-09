import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Task, TaskDto, User, Role } from '../models/api.models';
import { Observable } from 'rxjs';
import { ToastService } from '../shared/toast/toast.service';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiBase;

  public currentUser = signal<User | null>(null);

  constructor(private http: HttpClient, private toast: ToastService) { }

  // Tasks
  getAllTasks(): Observable<TaskDto[]> {
    // this.toast.show('Fetching tasks...', 'info', 1200);
    return this.http.get<TaskDto[]>(`${this.base}/get-tasks`);
  }

  createTask(payload: Task): Observable<any> {
    this.toast.show('Creating task...', 'info', 1200);
    return this.http.post(`${this.base}/create-task`, payload);
  }

  updateTask(id: number, payload: Task): Observable<any> {
    this.toast.show('Updating task...', 'info', 1200);
    return this.http.put(`${this.base}/update-task/${id}`, payload);
  }

  deleteTask(id: number): Observable<any> {
    this.toast.show('Deleting task...', 'info', 1200);
    return this.http.delete(`${this.base}/delete-task/${id}`);
  }

  assignTask(id: number, assignee: number) {
    this.toast.show('Assigning task...', 'info', 1200);
    console.log({ id, assignee });
    const assigneeVal = {
      assignee
    }
    return this.http.put(`${this.base}/assign-task/${id}`, assigneeVal);
  }

  // Users
  getAllUsers(): Observable<User[]> {
    //this.toast.show('Fetching users...', 'info', 1200);
    return this.http.get<User[]>(`${this.base}/admin/get-users`);
  }

  createUser(payload: User): Observable<any> {
    //  this.toast.show('Creating user...', 'info', 1200);
    return this.http.post(`${this.base}/admin/register-user`, payload);
  }

  updateUser(id: number, payload: User) {
    // this.toast.show('Updating user...', 'info', 1200);
    return this.http.put(`${this.base}/admin/update-user/${id}`, payload);
  }

  deleteUser(id: number) {
    // this.toast.show('Deleting user...', 'info', 1200);
    return this.http.delete(`${this.base}/admin/delete-user/${id}`);
  }

  getRoles() {
    // this.toast.show('Fetching roles...', 'info', 1200);
    return this.http.get<Role[]>(`${this.base}/get-roles`);
  }
}


