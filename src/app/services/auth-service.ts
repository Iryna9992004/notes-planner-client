import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { AuthResponseI } from '../types/auth-response';
import { Store } from '@ngrx/store';
import { deleteUser, setUser } from '../store/user/reducers/user.reducer';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private store$ = inject(Store);
  private router$ = inject(Router);
  private http = inject(HttpClient);

  handleLogin(email: string, password: string) {
    this.http
      .post<AuthResponseI>(
        `${environment.baseUrl}/auth/login`,
        { email, password },
        { withCredentials: true },
      )
      .subscribe({
        next: data => {
          console.log('data', data);
          this.store$.dispatch(setUser({ email: data.user.email }));
          localStorage.setItem('accessToken', data.accessToken);
          this.router$.navigate(['/dashboard']);
        },
        error: (err: Error) => {
          localStorage.removeItem('accessToken');
          console.error(err.message);
        },
      });
  }

  handleRegister(email: string, password: string) {
    this.http
      .post<AuthResponseI>(
        `${environment.baseUrl}/auth/register`,
        { email, password },
        { withCredentials: true },
      )
      .subscribe({
        next: data => {
          console.log(data);
          this.store$.dispatch(setUser({ email: data.user.email }));
          localStorage.setItem('accessToken', data.accessToken);
          this.router$.navigate(['/dashboard']);
        },
        error: (err: Error) => {
          this.store$.dispatch(deleteUser());
          localStorage.removeItem('accessToken');
          console.error(err);
        },
      });
  }

  handleRefresh() {
    this.http
      .get<AuthResponseI>(`${environment.baseUrl}/auth/refresh`, { withCredentials: true })
      .subscribe({
        next: data => {
          this.store$.dispatch(setUser({ email: data.user.email }));
          localStorage.setItem('accessToken', data.accessToken);
        },
        error: (err: Error) => {
          this.store$.dispatch(deleteUser());
          localStorage.removeItem('accessToken');
          console.error(err.message);
        },
      });
  }

  handleLogout() {
    this.http.delete(`${environment.baseUrl}/auth/logout`, { withCredentials: true }).subscribe({
      next: () => {
        this.store$.dispatch(deleteUser());
        localStorage.removeItem('accessToken');
        this.router$.navigate(['/auth']);
      },
      error: (err: Error) => {
        console.error(err.message);
      },
    });
  }
}
