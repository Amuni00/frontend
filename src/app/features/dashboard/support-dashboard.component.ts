import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { ApiService } from '../../core/api.service';

@Component({
  selector: 'app-support-dashboard',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen bg-gray-50">
      <!-- Header -->
      <header class="bg-white shadow-sm border-b">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex justify-between items-center h-16">
            <div class="flex items-center">
              <h1 class="text-xl font-semibold text-gray-900">Support Dashboard</h1>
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

              <a routerLink="/support/task-cards" routerLinkActive="bg-blue-100 text-blue-700"
                 class="block px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md">
                🎯 Assigned Tasks
              </a>
             
            </nav>
          </div>

          <!-- Main Content -->
          <div class="lg:col-span-3">
            <div class="bg-white rounded-lg shadow">
              <div class="p-6">
                <h2 class="text-lg font-medium text-gray-900 mb-4">Support Overview</h2>
                <!-- <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div class="bg-blue-50 p-4 rounded-lg">
                    <h3 class="text-sm font-medium text-blue-800">Open Tickets</h3>
                    <p class="text-2xl font-bold text-blue-900">{{ stats.openTickets }}</p>
                  </div>
                  <div class="bg-green-50 p-4 rounded-lg">
                    <h3 class="text-sm font-medium text-green-800">Resolved Today</h3>
                    <p class="text-2xl font-bold text-green-900">{{ stats.resolvedToday }}</p>
                  </div>
                  <div class="bg-red-50 p-4 rounded-lg">
                    <h3 class="text-sm font-medium text-red-800">High Priority</h3>
                    <p class="text-2xl font-bold text-red-900">{{ stats.highPriority }}</p>
                  </div>
                </div> -->
                
                <!-- Support Tools -->
                <!-- <div class="mb-6">
                  <div class="flex flex-wrap gap-3">
                    <button class="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-sm">
                      New Ticket
                    </button>
                    <button class="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 text-sm">
                      Quick Response
                    </button>
                    <button class="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 text-sm">
                      Escalate Issue
                    </button>
                    <button class="px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 text-sm">
                      Search KB
                    </button>
                  </div>
                </div> -->

                <!-- Recent Activity -->
                <!-- <div class="mb-6">
                  <h3 class="text-md font-medium text-gray-900 mb-3">Recent Activity</h3>
                  <div class="space-y-2">
                    <div class="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <span class="text-sm text-gray-600">Ticket #1234 - Password Reset</span>
                      <span class="text-xs text-gray-500">2 hours ago</span>
                    </div>
                    <div class="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <span class="text-sm text-gray-600">Ticket #1233 - Account Access</span>
                      <span class="text-xs text-gray-500">4 hours ago</span>
                    </div>
                    <div class="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                      <span class="text-sm text-gray-600">Ticket #1232 - Feature Request</span>
                      <span class="text-xs text-gray-500">6 hours ago</span>
                    </div>
                  </div>
                </div> -->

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
export class SupportDashboardComponent implements OnInit {
  currentUser: any;
  stats = {
    openTickets: 0,
    resolvedToday: 0,
    highPriority: 0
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
    // Load support-specific stats
    this.api.getAllTasks().subscribe(tasks => {
      const currentUserId = this.currentUser()?.id;
      
      // Open tickets (tasks assigned to support)
      this.stats.openTickets = tasks.filter(task => 
        task.assigneeName === `${this.currentUser()?.firstName} ${this.currentUser()?.lastName}` &&
        task.status !== 'Completed'
      ).length;
      
      // High priority tickets
      this.stats.highPriority = tasks.filter(task => 
        task.priority === 'High' && task.status !== 'Completed'
      ).length;
      
      // Resolved today (mock data for now)
      this.stats.resolvedToday = Math.floor(Math.random() * 10) + 1;
    });
  }
}
