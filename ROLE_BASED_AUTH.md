# Role-Based Authentication System

This Angular application implements a comprehensive role-based authentication system with three distinct user roles: **Admin**, **Manager**, and **Support**.

## Features

### 🔐 Authentication
- **Login Endpoint**: `/api/auth/login-user`
- **Username/Password Authentication**
- **JWT Token Management**
- **User Session Persistence**

### 👥 User Roles

#### Admin Dashboard (`/admin`)
- **Full System Access**
- User Management
- Task Management
- Analytics & Reports
- System Settings
- All Tasks Overview

#### Manager Dashboard (`/manager`)
- **Team Management**
- Task Assignment
- Team Reports
- Task Reviews
- Team Member Management

#### Support Dashboard (`/support`)
- **Customer Support**
- Ticket Management
- Knowledge Base Access
- Live Chat Support
- FAQ Management

## 🚀 Getting Started

1. **Start the Application**
   ```bash
   ng serve
   ```

2. **Login Process**
   - Navigate to `http://localhost:4200`
   - You'll be redirected to the login page
   - Enter username and password
   - System will redirect you to the appropriate dashboard based on your role

## 🛡️ Security Features

### Route Guards
- **Authentication Guard**: Ensures user is logged in
- **Role Guards**: Restricts access based on user roles
  - `adminGuard`: Admin-only routes
  - `managerGuard`: Manager-only routes
  - `supportGuard`: Support-only routes

### Automatic Redirects
- **Unauthorized Access**: Redirects to appropriate dashboard
- **Session Expiry**: Redirects to login page
- **Role Mismatch**: Redirects to correct dashboard

## 📁 File Structure

```
src/app/
├── core/
│   ├── auth.service.ts              # Authentication service
│   ├── guards/
│   │   ├── auth.guard.ts           # Basic auth guard
│   │   └── role.guard.ts           # Role-based guards
│   └── services/
│       └── role-redirect.service.ts # Role-based navigation
├── features/
│   ├── auth/
│   │   └── login.component.ts      # Login form
│   └── dashboard/
│       ├── admin-dashboard.component.ts    # Admin interface
│       ├── manager-dashboard.component.ts  # Manager interface
│       └── support-dashboard.component.ts  # Support interface
└── app.routes.ts                   # Route configuration
```

## 🔧 Configuration

### Environment Setup
Update `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiBase: 'http://localhost:8081/api'  // Your backend API URL
};
```

### Backend API Requirements
The backend should provide:
- `POST /api/auth/login-user` - Returns `{ token: string, user: User }`
- User object should include role information: `{ role: { name: 'Admin'|'Manager'|'Support' } }`

## 🎯 Usage Examples

### Checking User Role
```typescript
// In any component
constructor(private auth: AuthService) {}

ngOnInit() {
  if (this.auth.hasRole('Admin')) {
    // Admin-specific logic
  }
}
```

### Role-Based Navigation
```typescript
// Automatic redirect based on role
this.roleRedirect.redirectBasedOnRole();
```

## 🚨 Security Notes

- All routes are protected by authentication guards
- Role-based access control prevents unauthorized access
- JWT tokens are stored securely in localStorage
- User sessions persist across browser refreshes
- Automatic logout on token expiry

## 🔄 Flow Diagram

```
App Start → Check Auth → Login Page
    ↓
User Login → Validate Credentials → Get User Role
    ↓
Role Check → Redirect to Dashboard
    ↓
Admin → /admin | Manager → /manager | Support → /support
```

## 📝 Testing

To test different roles, ensure your backend returns users with the following role names:
- `Admin` - Full access
- `Manager` - Management features
- `Support` - Support features

The system will automatically redirect users to the appropriate dashboard based on their role.
