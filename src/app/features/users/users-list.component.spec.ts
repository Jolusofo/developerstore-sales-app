import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UsersListComponent } from './users-list.component';
import { UsersService } from '../../core/services/user/user.service';
import { of, throwError } from 'rxjs';
import { UserModel } from '../../core/models/user.model';
import { RouterTestingModule } from '@angular/router/testing';

describe('UsersListComponent', () => {
  let component: UsersListComponent;
  let fixture: ComponentFixture<UsersListComponent>;
  let mockUsersService: any;
  let confirmSpy: jest.SpyInstance;


  const mockUsersData: { data: UserModel[] } = {
    data: [
      { id: 1, username: 'admin', email: 'admin@devstore.com', role: 'Admin', status: 'Ativo' },
      { id: 2, username: 'joao', email: 'joao@email.com', role: 'Cliente', status: 'Inativo' },
    ]
  };


  const mockFallbackUsersData: UserModel[] = [
    { id: 1, username: 'admin', email: 'admin@devstore.com', role: 'Admin', status: 'Ativo' },
    { id: 2, username: 'joao', email: 'joao@email.com', role: 'Cliente', status: 'Inativo' }
  ];


  beforeEach(async () => {

    mockUsersService = {
      getAll: jest.fn(() => of(mockUsersData)),

    };


    confirmSpy = jest.spyOn(window, 'confirm');

    await TestBed.configureTestingModule({

      imports: [UsersListComponent, RouterTestingModule],
      providers: [

        { provide: UsersService, useValue: mockUsersService }
      ]
    }).compileComponents();
  });


  beforeEach(() => {
    fixture = TestBed.createComponent(UsersListComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  afterEach(() => {
    confirmSpy.mockRestore();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve carregar os usuários com sucesso e definir loading para false', () => {


    expect(component.loading).toBe(false);
    expect(component.users).toEqual(mockUsersData.data);
    expect(mockUsersService.getAll).toHaveBeenCalled();
  });

  it('deve usar os dados mockados no caso de uma falha na requisição e definir loading para false', () => {

    mockUsersService.getAll.mockReturnValue(throwError(() => new Error('API Error')));


    fixture = TestBed.createComponent(UsersListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();


    expect(component.loading).toBe(false);
    expect(component.users).toEqual(mockFallbackUsersData);
    expect(mockUsersService.getAll).toHaveBeenCalled();
  });

});
