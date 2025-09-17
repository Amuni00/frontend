import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { ApiService } from '../../core/api.service';
import { User } from '../../models/api.models';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <header class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-gray-900">Admin Dashboard</h1>
            </div>
            <div class="flex items-center space-x-4">
              <span class="text-sm text-gray-600">Welcome, {{ currentUser()?.firstName }} {{ currentUser()?.lastName }}</span>
              <button (click)="logout()" class="text-sm text-red-600 hover:text-red-800">Logout</button>
            </div>
          </div>
        </div>
      </header>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Sidebar -->
          <div class="lg:col-span-1">
            <nav class="space-y-2">
              <a routerLink="/admin/users" routerLinkActive="bg-blue-100 text-blue-700"
                 class="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                👥 User Management
              </a>
            </nav>
          </div>

          <!-- Main Content -->
          <div class="lg:col-span-3">
            <div class="bg-white rounded-lg shadow">
              <div class="p-6">
                <h2 class="text-lg font-medium text-gray-900 mb-4">Admin Overview</h2>
                <div class="grid grid-cols-1 md:grid-cols-1 gap-6 mb-6">
                  <div class="bg-blue-50 p-4 rounded-lg">
                    <h3 class="text-sm font-medium text-blue-800">Total Users</h3>
                    <p class="text-2xl font-bold text-blue-900">{{ stats.totalUsers }}</p>
                  </div>
                </div>
                <router-outlet></router-outlet>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class AdminDashboardComponent implements OnInit {
  currentUser: any;
  stats = {
    totalUsers: 0,
    activeTasks: 0,
    completedTasks: 0
  };

  constructor(private auth: AuthService, private api: ApiService) {
    this.currentUser = this.api.currentUser;
  }

  ngOnInit() {
    this.loadStats();
  }

  logout() {
    this.auth.logout();
  }

  loadStats() {
    // Load user stats
    this.api.getAllUsers().subscribe(users => {
      this.stats.totalUsers = users.length;
    });

    // Load task stats
    this.api.getAllTasks().subscribe(tasks => {
      this.stats.activeTasks = tasks.filter(task => task.status !== 'Completed').length;
      this.stats.completedTasks = tasks.filter(task => task.status === 'Completed').length;
    });
  }
}
