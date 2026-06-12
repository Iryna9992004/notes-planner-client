import { Component, inject, signal } from '@angular/core';
import { AuthService } from './services/auth-service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: true,
})
export class App {
  protected readonly title = signal('client');
  authService = inject(AuthService);

  OnInit() {
    this.authService.handleRefresh();
  }

  handleLogout() {
    this.authService.handleLogout();
  }
}
