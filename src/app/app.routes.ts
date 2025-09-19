import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'login',
    loadComponent: () =>
      import('./features/auth/login.component').then((m) => m.LoginComponent),
  },
  // {
  //   path: 'register',
  //   loadComponent: () =>
  //     import('./features/auth/register.component').then(
  //       (m) => m.RegisterComponent
  //     ),
  // },
  {
    path: 'admin',
    loadComponent: () =>
      import('./modules/admin').then((m) => m.AdminDashboardComponent),
    canActivate: [
      () => import('./core/guards/auth.guard').then((m) => m.authGuard),
      () => import('./core/guards/role.guard').then((m) => m.adminGuard),
    ],
    children: [
      // { path: '', pathMatch: 'full', redirectTo: 'tasks' },
      { path: '', pathMatch: 'full', redirectTo: 'users' },
      {
        path: 'users',
        loadComponent: () =>
          import('./modules/admin').then((m) => m.UsersComponent),
      },
      {
        path: 'analytics',
        loadComponent: () =>
          import('./features/dashboard/admin-dashboard.component').then(
            (m) => m.AdminDashboardComponent
          ),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/dashboard/admin-dashboard.component').then(
            (m) => m.AdminDashboardComponent
          ),
      },
    ],
  },
  {
    path: 'manager',
    loadComponent: () =>
      import('./modules/manager').then((m) => m.ManagerDashboardComponent),
    canActivate: [
      () => import('./core/guards/auth.guard').then((m) => m.authGuard),
      () => import('./core/guards/role.guard').then((m) => m.managerGuard),
    ],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'task-cards' },
      {
        path: 'tasks',
        loadComponent: () =>
          import('./modules/manager').then((m) => m.TaskListComponent),
      },
      {
        path: 'team-tasks',
        loadComponent: () =>
          import('./modules/manager').then((m) => m.TaskListComponent),
      },
      {
        path: 'task-cards',
        loadComponent: () =>
          import('./modules/manager').then((m) => m.TaskCardsComponent),
      },
      {
        path: 'reports',
        loadComponent: () =>
          import('./features/dashboard/manager-dashboard.component').then(
            (m) => m.ManagerDashboardComponent
          ),
      },
      {
        path: 'team-members',
        loadComponent: () =>
          import('./features/users/users.component').then(
            (m) => m.UsersComponent
          ),
      },
    ],
  },
  {
    path: 'support',
    loadComponent: () =>
      import('./modules/support').then((m) => m.SupportDashboardComponent),
    canActivate: [
      () => import('./core/guards/auth.guard').then((m) => m.authGuard),
      () => import('./core/guards/role.guard').then((m) => m.supportGuard),
    ],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'tasks' },
      {
        path: 'tasks',
        loadComponent: () =>
          import('./modules/support').then((m) => m.SupportTaskListComponent),
      },
      {
        path: 'task-cards',
        loadComponent: () =>
          import('./modules/support').then((m) => m.SupportTaskCardsComponent),
      },
      {
        path: 'knowledge-base',
        loadComponent: () =>
          import('./features/dashboard/support-dashboard.component').then(
            (m) => m.SupportDashboardComponent
          ),
      },
      {
        path: 'faq',
        loadComponent: () =>
          import('./features/dashboard/support-dashboard.component').then(
            (m) => m.SupportDashboardComponent
          ),
      },
      {
        path: 'chat',
        loadComponent: () =>
          import('./features/dashboard/support-dashboard.component').then(
            (m) => m.SupportDashboardComponent
          ),
      },
    ],
  },
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
];
