import { HttpRequest, HttpHandlerFn, HttpHeaders } from '@angular/common/http';
import { authInterceptor } from './auth.interceptor.ts';

describe('authInterceptor', () => {
  let mockNext: jest.Mock;
  let mockRequest: HttpRequest<any>;

  beforeEach(() => {
    mockNext = jest.fn();
    mockRequest = new HttpRequest('GET', '/api/test');
    localStorage.clear();
  });

  it('deve adicionar o token no header quando existir no localStorage', () => {
    localStorage.setItem('token', 'meuToken123');

    authInterceptor(mockRequest, mockNext as unknown as HttpHandlerFn);

    expect(mockNext).toHaveBeenCalledWith(
      expect.objectContaining({
        headers: expect.any(HttpHeaders)
      })
    );

    const reqChamado = mockNext.mock.calls[0][0] as HttpRequest<any>;
    expect(reqChamado.headers.get('Authorization')).toBe('Bearer meuToken123');
  });

  it('não deve adicionar o header Authorization quando não houver token', () => {
    authInterceptor(mockRequest, mockNext as unknown as HttpHandlerFn);

    const reqChamado = mockNext.mock.calls[0][0] as HttpRequest<any>;
    expect(reqChamado.headers.has('Authorization')).toBe(false);
  });
});
