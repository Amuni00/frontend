import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Observable, tap } from 'rxjs';
import { ToastService } from '../shared/toast/toast.service';
import { User } from '../models/api.models';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private tokenKey = 'TM_TOKEN';
  private userKey = 'TM_USER';
  private usernameKey = 'TM_USERNAME';
  private roleKey = 'TM_ROLE';
  private base = environment.apiBase;

  constructor(private api: ApiService, private http: HttpClient, private toast: ToastService) { 
    // Initialize user from localStorage on service creation
    try {
      // If token is expired or invalid, clear auth state
      const tok = this.getToken();
      if (tok && this.isTokenExpired(tok)) {
        this.clearCorruptedData();
      }
      const user = this.getUser();
      if (user) {
        this.api.currentUser.set(user);
      }
    } catch (error) {
      console.warn('Failed to initialize user from localStorage:', error);
      // Clear any invalid data
      this.clearCorruptedData();
    }
  }

  setToken(token: string) { 
    console.log('Setting token:', token); // Debug log
    localStorage.setItem(this.tokenKey, token); 
  }
  getToken(): string | null { 
    const token = localStorage.getItem(this.tokenKey);
    console.log('Getting token:', token); // Debug log
    return token; 
  }

  setUsername(username: string) {
    console.log('Setting username:', username); // Debug log
    localStorage.setItem(this.usernameKey, username);
  }
  getUsername(): string | null {
    const username = localStorage.getItem(this.usernameKey);
    console.log('Getting username:', username); // Debug log
    return username;
  }

  setRole(role: string) {
    console.log('Setting role:', role); // Debug log
    localStorage.setItem(this.roleKey, role);
  }
  getRole(): string | null {
    const role = localStorage.getItem(this.roleKey);
    console.log('Getting role:', role); // Debug log
    return role;
  }
  
  setUser(user: User) { 
    localStorage.setItem(this.userKey, JSON.stringify(user));
    this.api.currentUser.set(user);
  }
  getUser(): User | null { 
    const userStr = localStorage.getItem(this.userKey);
    if (!userStr) return null;
    
    try {
      return JSON.parse(userStr);
    } catch (error) {
      console.warn('Failed to parse user data from localStorage:', error);
      // Clear invalid data
      localStorage.removeItem(this.userKey);
      return null;
    }
  }
  
  isLoggedIn(): boolean { 
    const token = this.getToken();
    if (!token) return false;
    return !this.isTokenExpired(token);
  }

  private parseJwt(token: string): any | null {
    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;
      const payload = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      const decoded = JSON.parse(decodeURIComponent(atob(payload).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')));
      return decoded;
    } catch {
      return null;
    }
  }

  isTokenExpired(token: string): boolean {
    const payload = this.parseJwt(token);
    if (!payload || typeof payload.exp !== 'number') {
      // If cannot determine, treat as expired to be safe
      return true;
    }
    const nowSeconds = Math.floor(Date.now() / 1000);
    return payload.exp <= nowSeconds;
  }
  
  getUserRole(): string | null {
    // First try to get role from separate storage
    const storedRole = this.getRole();
    if (storedRole) {
      return storedRole;
    }
    
    // Fallback to getting role from user object
    const user = this.getUser();
    return user?.role?.name || null;
  }
  
  hasRole(role: string): boolean {
    return this.getUserRole() === role;
  }
  
  logout() {
    try {
      localStorage.clear();
      this.api.currentUser.set(null);
      // Replace history entry so back button won't return to protected pages
      window.location.replace('/login');
    } catch (error) {
      console.warn('Logout navigation failed, falling back to href:', error);
      window.location.href = '/login';
    }
  }

  clearCorruptedData() {
    try {
      localStorage.removeItem(this.tokenKey);
      localStorage.removeItem(this.userKey);
      localStorage.removeItem(this.usernameKey);
      localStorage.removeItem(this.roleKey);
      this.api.currentUser.set(null);
    } catch (error) {
      console.warn('Failed to clear localStorage:', error);
    }
  }

  login(username: string, password: string): Observable<any> {
    // this.toast.show('Signing in...', 'info', 1200);
    return this.http.post<any>(`${this.base}/auth/login-user`, { username, password }).pipe(
      tap({
        next: (res) => {
        console.log('Full login response:', res); // Debug log
        
        // Extract data from your backend response structure
        const responseData = res.data;
        if (!responseData) {
          console.error('No data field in response');
          this.toast.show('Login failed: Invalid response structure', 'error', 3000);
          return;
        }
        
        // Extract token from data.token
        const token = responseData.token;
        console.log('Token found:', token); // Debug log
        
        // Extract user from data.user
        const user = responseData.user;
        console.log('User found:', user); // Debug log
        
        // Extract username and role
        const username = user?.username;
        const role = user?.role?.name;
        
        console.log('Username:', username); // Debug log
        console.log('Role:', role); // Debug log
        
        if (token) {
          this.setToken(token);
        } else {
          console.error('No token found in response');
          this.toast.show('Login failed: No token received', 'error', 3000);
        }
        
        if (user) {
          this.setUser(user);
        } else {
          console.error('No user data found in response');
          this.toast.show('Login failed: No user data received', 'error', 3000);
        }
        
        if (username) {
          this.setUsername(username);
        }
        
        if (role) {
          this.setRole(role);
        }
        },
        error: (err: any) => {
          // Surface invalid credentials if backend returns 401 or similar
          if (err?.status === 401 || err?.status === 403) {
            //this.toast.show('Invalid username or password', 'error', 2500);
          }
        }
      })
    );
  }

  register(payload: any): Observable<any> {
    this.toast.show('Creating account...', 'info', 1200);
    return this.http.post(`${this.base}/auth/register`, payload);
  }
}


