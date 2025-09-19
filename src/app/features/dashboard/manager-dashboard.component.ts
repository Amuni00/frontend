import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { ApiService } from '../../core/api.service';

@Component({
  selector: 'app-manager-dashboard',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <header class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-gray-900">
                Manager Dashboard
              </h1>
            </div>
            <div class="flex items-center space-x-4">
              <span class="text-sm text-gray-600"
                >Welcome, {{ currentUser()?.firstName }}
                {{ currentUser()?.lastName }}</span
              >
              <button
                (click)="logout()"
                class="text-sm text-red-600 hover:text-red-800"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Sidebar -->
          <div class="lg:col-span-1">
            <nav class="space-y-2">
              <a
                routerLink="/manager/tasks"
                routerLinkActive="bg-blue-100 text-blue-700"
                class="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md"
              >
                📋 My Tasks
              </a>
              <!-- <a
                routerLink="/manager/team-tasks"
                routerLinkActive="bg-blue-100 text-blue-700"
                class="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md"
              >
                👥 Team Tasks
              </a> -->
              <a
                routerLink="/manager/task-cards"
                routerLinkActive="bg-blue-100 text-blue-700"
                class="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md"
              >
                🎯 Task Details
              </a>
              <!-- <a
                routerLink="/manager/team-members"
                routerLinkActive="bg-blue-100 text-blue-700"
                class="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md"
              >
                👤 Team Members
              </a> -->
            </nav>
          </div>

          <!-- Main Content -->
          <div class="lg:col-span-3">
            <div class="bg-white rounded-lg shadow">
              <div class="p-6">
                <h2 class="text-lg font-medium text-gray-900 mb-4">
                  Manager Overview
                </h2>

                <router-outlet></router-outlet>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [],
})
export class ManagerDashboardComponent implements OnInit {
  currentUser: any;
  stats = {
    myTasks: 0,
    teamTasks: 0,
    pendingReviews: 0,
  };

  constructor(private auth: AuthService, private api: ApiService) {
    this.currentUser = this.api.currentUser;
  }

  ngOnInit() {
    this.loadTasks();
  }

  logout() {
    this.auth.logout();
  }

  loadTasks() {
    // Load task stats for manager
    this.api.getAllTasks().subscribe((tasks) => {
      const currentUserId = this.currentUser()?.id;

      // My tasks
      this.stats.myTasks = tasks.filter(
        (task) =>
          task.assigneeName ===
          `${this.currentUser()?.firstName} ${this.currentUser()?.lastName}`
      ).length;

      // Team tasks (assuming manager can see all tasks for now)
      this.stats.teamTasks = tasks.length;

      // Pending reviews (tasks that need manager approval)
      this.stats.pendingReviews = tasks.filter(
        (task) => task.status === 'Pending Review'
      ).length;
    });
  }
}
