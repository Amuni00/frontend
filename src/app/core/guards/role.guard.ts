import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth.service';

export const createRoleGuard = (allowedRoles: string[]): CanActivateFn => {
  return () => {
    const auth = inject(AuthService);
    const router = inject(Router);
    
    if (!auth.isLoggedIn()) {
      router.navigate(['/login']);
      return false;
    }
    
    const userRole = auth.getUserRole();
    if (!userRole || !allowedRoles.includes(userRole)) {
      // Redirect to appropriate dashboard based on user's actual role
      const userActualRole = auth.getUserRole();
      if (userActualRole === 'Admin') {
        router.navigate(['/admin']);
      } else if (userActualRole === 'Manager') {
        router.navigate(['/manager']);
      } else if (userActualRole === 'Support') {
        router.navigate(['/support']);
      } else {
        router.navigate(['/login']);
      }
      return false;
    }
    
    return true;
  };
};

export const adminGuard = createRoleGuard(['Admin']);
export const managerGuard = createRoleGuard(['Manager']);
export const supportGuard = createRoleGuard(['Support']);
