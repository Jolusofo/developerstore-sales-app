import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { UsersResultModel, UserModel } from '../../models/user.model';
import { UsersService } from './user.service';

describe('UsersService', () => {
  let service: UsersService;
  let httpMock: jest.Mocked<HttpClient>;

  beforeEach(() => {
    const httpClientSpy = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn(),
    } as unknown as jest.Mocked<HttpClient>;

    TestBed.configureTestingModule({
      providers: [
        UsersService,
        { provide: HttpClient, useValue: httpClientSpy }
      ]
    });

    service = TestBed.inject(UsersService);
    httpMock = TestBed.inject(HttpClient) as jest.Mocked<HttpClient>;
  });

  describe('getAll', () => {
    it('deve retornar usuários da API', (done) => {
      const mockResponse: UsersResultModel = {
        data: [{ id: 1, username: 'test', email: 'test@test.com', role: 'User', status: 'Active' }],
        totalItems: 1,
        currentPage: 1,
        totalPages: 1
      };
      httpMock.get.mockReturnValue(of(mockResponse));

      service.getAll().subscribe(res => {
        expect(res).toEqual(mockResponse);
        expect(httpMock.get).toHaveBeenCalledWith(
          `${environment.apiBaseUrl}/users`,
          { params: expect.anything() }
        );
        done();
      });
    });

    it('deve retornar mock em caso de erro', (done) => {
      httpMock.get.mockReturnValue(throwError(() => new Error('API down')));

      service.getAll().subscribe(res => {
        expect(res.data.length).toBe(3);
        done();
      });
    });
  });

  describe('getById', () => {
    it('deve retornar um usuário da API', (done) => {
      const mockUser: UserModel = { id: 1, username: 'test', email: 'test@test.com', role: 'User', status: 'Active' };
      httpMock.get.mockReturnValue(of(mockUser));

      service.getById(1).subscribe(res => {
        expect(res).toEqual(mockUser);
        done();
      });
    });

    it('deve retornar mock em caso de erro', (done) => {
      httpMock.get.mockReturnValue(throwError(() => new Error('API down')));

      service.getById(99).subscribe(res => {
        expect(res.username).toBe('admin');
        done();
      });
    });
  });

  describe('create', () => {
    it('deve criar usuário via API', (done) => {
      const dto = { username: 'new', email: 'new@test.com', role: 'User', status: 'Active' };
      const mockUser: UserModel = { id: 5, ...dto };
      httpMock.post.mockReturnValue(of(mockUser));

      service.create(dto).subscribe(res => {
        expect(res).toEqual(mockUser);
        expect(httpMock.post).toHaveBeenCalledWith(`${environment.apiBaseUrl}/users`, dto);
        done();
      });
    });

    it('deve retornar mock em caso de erro', (done) => {
      const dto = { username: 'new', email: 'new@test.com', role: 'User', status: 'Active' };
      httpMock.post.mockReturnValue(throwError(() => new Error('API down')));

      service.create(dto).subscribe(res => {
        expect(res.id).toBe(999);
        done();
      });
    });
  });

  describe('update', () => {
    it('deve atualizar usuário via API', (done) => {
      const dto = { username: 'upd', email: 'upd@test.com', role: 'User', status: 'Active' };
      const mockUser: UserModel = { id: 1, ...dto };
      httpMock.put.mockReturnValue(of(mockUser));

      service.update(1, dto).subscribe(res => {
        expect(res).toEqual(mockUser);
        expect(httpMock.put).toHaveBeenCalledWith(`${environment.apiBaseUrl}/users/1`, dto);
        done();
      });
    });

    it('deve retornar mock em caso de erro', (done) => {
      const dto = { username: 'upd', email: 'upd@test.com', role: 'User', status: 'Active' };
      httpMock.put.mockReturnValue(throwError(() => new Error('API down')));

      service.update(1, dto).subscribe(res => {
        expect(res.id).toBe(1);
        done();
      });
    });
  });

  describe('delete', () => {
    it('deve deletar usuário via API', (done) => {
      httpMock.delete.mockReturnValue(of({ message: 'ok' }));

      service.delete(1).subscribe(res => {
        expect(res.message).toBe('ok');
        expect(httpMock.delete).toHaveBeenCalledWith(`${environment.apiBaseUrl}/users/1`);
        done();
      });
    });

    it('deve retornar mock em caso de erro', (done) => {
      httpMock.delete.mockReturnValue(throwError(() => new Error('API down')));

      service.delete(1).subscribe(res => {
        expect(res.message).toContain('mock');
        done();
      });
    });
  });
});
