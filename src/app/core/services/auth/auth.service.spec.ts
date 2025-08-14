import { TestBed } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { LoginModel, TokenResponseModel } from '../../models/auth.model';

describe('AuthService', () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [AuthService]
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
    localStorage.clear();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('deve fazer login com sucesso', () => {
    const payload: LoginModel = { username: 'teste', password: '123' };
    const mockResponse: TokenResponseModel = { token: 'jwt-token' };

    service.login(payload).subscribe(res => {
      expect(res.token).toBe('jwt-token');
    });

    const req = httpMock.expectOne('http://localhost:5000/api/auth/auth/login');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('deve retornar mock de login quando API falhar', () => {
    const payload: LoginModel = { username: 'teste', password: '123' };

    service.login(payload).subscribe(res => {
      expect(res.token).toBe('mock-jwt-token');
    });

    const req = httpMock.expectOne('http://localhost:5000/api/auth/auth/login');
    req.error(new ErrorEvent('Erro de rede'));
  });

  it('deve remover token ao fazer logout', () => {
    localStorage.setItem('token', 'abc');
    service.logout();
    expect(localStorage.getItem('token')).toBeNull();
  });

  it('deve verificar autenticação corretamente', () => {
    expect(service.isAuthenticated()).toBe(false);
    localStorage.setItem('token', 'abc');
    expect(service.isAuthenticated()).toBe(true);
  });
});
