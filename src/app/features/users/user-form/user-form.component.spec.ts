import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserFormComponent } from './user-form.component';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { UsersService } from '../../../core/services/user/user.service';

describe('UserFormComponent', () => {
  let component: UserFormComponent;
  let fixture: ComponentFixture<UserFormComponent>;
  let mockUsersService: any;
  let mockActivatedRoute: any;
  let mockRouter: any;

  const mockUser = {
    id: 1,
    username: 'testUser',
    email: 'test@example.com',
    role: 'Admin',
    status: 'Active',
    password: 'password123'
  };

  beforeEach(async () => {

    mockUsersService = {
      getById: jest.fn().mockReturnValue(of(mockUser)),
      create: jest.fn().mockReturnValue(of({})),
      update: jest.fn().mockReturnValue(of({})),
    };

    mockActivatedRoute = {
      snapshot: {
        paramMap: {
          get: jest.fn()
        }
      }
    };

    mockRouter = {
      navigate: jest.fn()
    };


    await TestBed.configureTestingModule({
      imports: [


      ],
      providers: [
        FormBuilder,
        { provide: UsersService, useValue: mockUsersService },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
        { provide: Router, useValue: mockRouter },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserFormComponent);
    component = fixture.componentInstance;
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar o formulário com valores padrão para um novo usuário', () => {

    mockActivatedRoute.snapshot.paramMap.get.mockReturnValue(null);
    fixture.detectChanges();

    expect(component.isEdit).toBe(false);
    expect(component.form.get('username')?.value).toBe('');
    expect(component.form.get('email')?.value).toBe('');
    expect(component.form.get('role')?.value).toBe('User');
    expect(component.form.get('status')?.value).toBe('Active');
    expect(component.form.get('password')?.value).toBe('');
  });

  it('deve carregar os dados do usuário e setar isEdit como true quando um id for passado na rota', () => {

    mockActivatedRoute.snapshot.paramMap.get.mockReturnValue('1');
    fixture.detectChanges();

    expect(component.isEdit).toBe(true);
    expect(component.userId).toBe(1);
    expect(mockUsersService.getById).toHaveBeenCalledWith(1);
    expect(component.form.get('username')?.value).toBe(mockUser.username);
    expect(component.form.get('email')?.value).toBe(mockUser.email);
    expect(component.form.get('role')?.value).toBe(mockUser.role);
    expect(component.form.get('status')?.value).toBe(mockUser.status);
  });

  it('deve chamar create e navegar para "/users" ao salvar um novo usuário', () => {
    mockActivatedRoute.snapshot.paramMap.get.mockReturnValue(null);
    fixture.detectChanges();

    component.form.patchValue(mockUser);

    component.save();

    expect(mockUsersService.create).toHaveBeenCalledWith({
      username: 'testUser',
      email: 'test@example.com',
      role: 'Admin',
      status: 'Active',
      password: 'password123'
    });
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/users']);
  });

  it('deve chamar update e navegar para "/users" ao salvar um usuário existente', () => {
    mockActivatedRoute.snapshot.paramMap.get.mockReturnValue('1');
    fixture.detectChanges();

    component.form.patchValue(mockUser);
    component.save();

    expect(mockUsersService.update).toHaveBeenCalledWith(1, {
      username: 'testUser',
      email: 'test@example.com',
      role: 'Admin',
      status: 'Active',
      password: 'password123'
    });
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/users']);
  });

  it('não deve salvar se o formulário for inválido', () => {
    mockActivatedRoute.snapshot.paramMap.get.mockReturnValue(null);
    fixture.detectChanges();


    component.form.get('email')?.setValue('invalid-email');
    component.save();

    expect(mockUsersService.create).not.toHaveBeenCalled();
    expect(mockUsersService.update).not.toHaveBeenCalled();
    expect(mockRouter.navigate).not.toHaveBeenCalled();
  });
});
