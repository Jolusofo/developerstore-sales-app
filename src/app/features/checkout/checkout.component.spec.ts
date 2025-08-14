import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { FormBuilder } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CheckoutComponent } from './checkout.component';
import { CartService } from '../../core/services/cart/cart.service';
import { CartModel } from '../../core/models/cart.model';

describe('CheckoutComponent', () => {
  let component: CheckoutComponent;
  let fixture: ComponentFixture<CheckoutComponent>;
  let cartServiceMock: jest.Mocked<CartService>;
  let snackBarMock: jest.Mocked<MatSnackBar>;

  const mockCart: CartModel = {
    id: 1,
    userId: 1,
    createdAt: new Date(),
    totalAmount: 5150,
    items: [
      { id: 1, productId: 101, title: 'Notebook Gamer', price: 4500, quantity: 1, total: 4500 },
      { id: 2, productId: 102, title: 'Mouse Sem Fio', price: 150, quantity: 2, total: 300 },
      { id: 3, productId: 103, title: 'Teclado Mecânico', price: 350, quantity: 1, total: 350 }
    ]
  };

  beforeEach(async () => {
    cartServiceMock = {
      getCart: jest.fn().mockReturnValue(of(mockCart)),
      clearCart: jest.fn()
    } as any;

    snackBarMock = {
      open: jest.fn()
    } as any;

    await TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [
        FormBuilder,
        { provide: CartService, useValue: cartServiceMock },
        { provide: MatSnackBar, useValue: snackBarMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutComponent);
    component = fixture.componentInstance;
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve carregar o carrinho no ngOnInit', () => {
    component.ngOnInit();
    expect(cartServiceMock.getCart).toHaveBeenCalledWith(1);
    expect(component.cart).toEqual(mockCart);
  });

  it('deve calcular corretamente o totalPrice', () => {
    component.cart = mockCart;
    expect(component.totalPrice).toBe(5150);
  });

  it('deve exibir alerta ao finalizarPedido', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation();
    component.finalizarPedido();
    expect(alertSpy).toHaveBeenCalledWith('✅ Pedido finalizado com sucesso!');
  });
});
