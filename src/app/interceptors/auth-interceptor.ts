import {
  HttpEvent,
  HttpHandler,
  HttpHeaders,
  HttpInterceptor,
  HttpRequest,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const token = localStorage.getItem('accessToken');

    if (!token) {
      return next.handle(req);
    }

    const headers = new HttpHeaders({
      authorization: `Bearer ${token}`,
    });

    return next.handle(
      req.clone({
        withCredentials: true,
        headers,
      }),
    );
  }
}
