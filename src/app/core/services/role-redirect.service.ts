import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleRedirectService {
  constructor(private auth: AuthService, private router: Router) {}

  redirectBasedOnRole(): void {
    if (!this.auth.isLoggedIn()) {
      this.router.navigate(['/login']);
      return;
    }

    const userRole = this.auth.getUserRole();
    switch (userRole) {
      case 'Admin':
        this.router.navigate(['/admin']);
        break;
      case 'Manager':
        this.router.navigate(['/manager']);
        break;
      case 'Support':
        this.router.navigate(['/support']);
        break;
      default:
        this.router.navigate(['/login']);
        break;
    }
  }
}
