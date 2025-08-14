import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { UsersResultModel, UserModel, CreateUserModel, UpdateUserModel } from '../../models/user.model';

@Injectable({ providedIn: 'root' })
export class UsersService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiBaseUrl;

  getAll(opts: {
    _page?: number; _size?: number; _order?: string;
    username?: string; email?: string; status?: string; role?: string;
  } = {}): Observable<UsersResultModel> {
    let params = new HttpParams();
    Object.entries(opts).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') params = params.set(k, String(v));
    });

    return this.http.get<UsersResultModel>(`${this.apiUrl}/users`, { params }).pipe(
      catchError(err => {
        console.warn('Users API falhou (GetAll), usando mock.', err);
        const mock: UsersResultModel = {
          data: [
            { id: 1, username: 'admin', email: 'admin@devstore.com', role: 'Admin', status: 'Active' },
            { id: 2, username: 'lucas', email: 'lucas@devstore.com', role: 'User', status: 'Active' },
            { id: 3, username: 'marina', email: 'marina@devstore.com', role: 'User', status: 'Inactive' },
          ] as UserModel[],
          totalItems: 3,
          currentPage: 1,
          totalPages: 1
        };
        return of(mock);
      })
    );
  }

  getById(id: number): Observable<UserModel> {
    return this.http.get<UserModel>(`${this.apiUrl}/users/${id}`).pipe(
      catchError(err => {
        console.warn('Users API falhou (GetById), usando mock.', err);
        const list = [
          { id: 1, username: 'admin', email: 'admin@devstore.com', role: 'Admin', status: 'Active' },
          { id: 2, username: 'lucas', email: 'lucas@devstore.com', role: 'User', status: 'Active' }
        ] as UserModel[];
        return of(list.find(u => u.id === id) ?? list[0]);
      })
    );
  }

  create(dto: CreateUserModel): Observable<UserModel> {
    return this.http.post<UserModel>(`${this.apiUrl}/users`, dto).pipe(
      catchError(err => {
        console.warn('Users API falhou (Create), usando mock.', err);
        const mock: UserModel = {
          id: 999,
          username: dto.username,
          email: dto.email,
          role: dto.role,
          status: dto.status
        };
        return of(mock);
      })
    );
  }

  update(id: number, dto: UpdateUserModel): Observable<UserModel> {
    return this.http.put<UserModel>(`${this.apiUrl}/users/${id}`, dto).pipe(
      catchError(err => {
        console.warn('Users API falhou (Update), usando mock.', err);
        const mock: UserModel = {
          id,
          username: dto.username,
          email: dto.email,
          role: dto.role,
          status: dto.status
        };
        return of(mock);
      })
    );
  }

  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/users/${id}`).pipe(
      catchError(err => {
        console.warn('Users API falhou (Delete), usando mock.', err);
        return of({ message: 'User deleted successfully (mock)' });
      })
    );
  }
}
