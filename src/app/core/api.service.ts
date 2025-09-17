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
    return this.http.get<TaskDto[]>(`${this.base}/task/get-tasks`);
  }

  addTaskRemark(id: number, remark: string) {
    this.toast.show('Submitting remark...', 'info', 1200);
    return this.http.post(`${this.base}/task/tasks/${id}/remarks`, { remark }, { responseType: 'text' as 'json' });
  }

  completeTask(id: number, remark: string) {
    this.toast.show('Completing task...', 'info', 1200);
    return this.http.put(`${this.base}/task/complete-task/${id}`, { remark }, { responseType: 'text' as 'json' });
  }

  createTask(payload: Task): Observable<any> {
    return this.http.post(`${this.base}/task/create-task`, payload, { responseType: 'text' as 'json' });
  }

  updateTask(id: number, payload: Task): Observable<any> {
    return this.http.put(`${this.base}/task/update-task/${id}`, payload, { responseType: 'text' as 'json' });
  }

  deleteTask(id: number): Observable<any> {
    this.toast.show('Deleting task...', 'info', 1200);
    return this.http.delete(`${this.base}/task/delete-task/${id}`, { responseType: 'text' as 'json' });
  }

  assignTask(id: number, assignee: number) {
    this.toast.show('Assigning task...', 'info', 1200);
    console.log({ id, assignee });
    const assigneeVal = {
      assignee
    }
    return this.http.put(`${this.base}/task/assign-task/${id}`, assigneeVal);
  }

  // Users
  getAllUsers(): Observable<User[]> {
    //this.toast.show('Fetching users...', 'info', 1200);
    return this.http.get<User[]>(`${this.base}/admin/get-users`);
  }

  createUser(payload: User): Observable<any> {
    this.toast.show('Creating user...', 'info', 1200);
    return this.http.post(`${this.base}/admin/register-user`, payload, { responseType: 'text' as 'json' });
  }

  updateUser(id: number, payload: User) {
    this.toast.show('Updating user...', 'info', 1200);
    return this.http.put(`${this.base}/admin/update-user/${id}`, payload, { responseType: 'text' as 'json' });
  }

  deleteUser(id: number) {
    this.toast.show('Deleting user...', 'info', 1200);
    return this.http.delete(`${this.base}/admin/delete-user/${id}`, { responseType: 'text' as 'json' });
  }

  getRoles() {
    // this.toast.show('Fetching roles...', 'info', 1200);
    return this.http.get<Role[]>(`${this.base}/admin/get-roles`);
  }
  getSupportUsers(){
    return this.http.get(`${this.base}/admin/get-support-users`);
  }
}


