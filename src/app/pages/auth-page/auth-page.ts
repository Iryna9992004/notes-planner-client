import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-auth-page',
  standalone: true,
  templateUrl: './auth-page.html',
})
export class AuthPage {
  currentAuthType$ = signal<'login' | 'register'>('login');

  setAuthType(type: 'login' | 'register') {
    this.currentAuthType$.set(type);
  }
}
