import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, of, tap } from 'rxjs';
import { LoginModel, TokenResponseModel } from '../../models/auth.model';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/auth';

 login(payload: LoginModel): Observable<TokenResponseModel> {
    return this.http.post<TokenResponseModel>(`${this.apiUrl}/auth/login`, payload).pipe(
      catchError(err => {
        console.warn('Auth API falhou, usando mock.', err);
        const mock: TokenResponseModel = { token: 'mock-jwt-token' };
        return of(mock);
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }
}
