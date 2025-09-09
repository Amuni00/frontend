import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, tap } from 'rxjs';
import { ToastService } from '../shared/toast/toast.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'TM_TOKEN';
  private base = environment.apiBase;

  constructor(private api: ApiService, private http: HttpClient, private toast: ToastService) { }

  setToken(token: string) { localStorage.setItem(this.tokenKey, token); }
  getToken(): string | null { return localStorage.getItem(this.tokenKey); }
  isLoggedIn(): boolean { return !!this.getToken(); }
  logout() { localStorage.removeItem(this.tokenKey); this.api.currentUser.set(null); }

  login(username: string, password: string): Observable<{ token: string }> {
    this.toast.show('Signing in...', 'info', 1200);
    return this.http.post<{ token: string }>(`${this.base}/auth/login`, { username, password }).pipe(
      tap(res => this.setToken(res.token))
    );
  }

  register(payload: any): Observable<any> {
    this.toast.show('Creating account...', 'info', 1200);
    return this.http.post(`${this.base}/auth/register`, payload);
  }
}


