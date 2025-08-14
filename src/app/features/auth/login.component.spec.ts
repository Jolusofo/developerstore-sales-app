import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { AuthService } from '../../core/services/auth/auth.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authServiceMock: jest.Mocked<AuthService>;
  let routerMock: jest.Mocked<Router>;

  beforeEach(async () => {
    authServiceMock = {
      login: jest.fn()
    } as any;

    routerMock = {
      navigate: jest.fn()
    } as any;

    await TestBed.configureTestingModule({
      imports: [LoginComponent, ReactiveFormsModule],
      providers: [
        { provide: AuthService, useValue: authServiceMock },
        { provide: Router, useValue: routerMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('não deve enviar se o formulário for inválido', () => {
    component.form.setValue({ username: '', password: '' });
    component.submit();
    expect(authServiceMock.login).not.toHaveBeenCalled();
  });

  it('deve chamar AuthService.login e navegar para /products no sucesso', () => {
    const formValue = { username: 'user', password: '123456' };
    component.form.setValue(formValue);
    authServiceMock.login.mockReturnValue(of({} as any));

    component.submit();

    expect(authServiceMock.login).toHaveBeenCalledWith(formValue);
    expect(routerMock.navigate).toHaveBeenCalledWith(['/products']);
  });

  it('deve exibir mensagem de erro quando AuthService.login falhar', () => {
    const formValue = { username: 'user', password: '123456' };
    component.form.setValue(formValue);
    authServiceMock.login.mockReturnValue(
      throwError(() => ({ error: { message: 'Credenciais inválidas' } }))
    );

    component.submit();

    expect(authServiceMock.login).toHaveBeenCalledWith(formValue);
    expect(component.errorMessage).toBe('Credenciais inválidas');
    expect(component.loading).toBe(false);
  });
});
