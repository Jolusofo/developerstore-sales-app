import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CartService } from './cart.service';
import { CartModel, CreateCartDto } from '../../models/cart.model';

describe('CartService (Jest)', () => {
  let service: CartService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CartService]
    });

    service = TestBed.inject(CartService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('deve obter um carrinho por ID', () => {
    const mockCart: CartModel = { id: 1, userId: 1, createdAt: new Date(), items: [], totalAmount: 0 };

    service.getCart(1).subscribe(res => {
      expect(res).toEqual(mockCart);
    });

    const req = httpMock.expectOne('http://localhost:5000/api/carts/1');
    expect(req.request.method).toBe('GET');
    req.flush(mockCart);
  });

  it('deve atualizar quantidade de item', () => {
    const mockCart = { id: 1, userId: 1, createdAt: new Date(), items: [], totalAmount: 0 };

    service.updateItemQuantity(1, 2, 3).subscribe(res => {
      expect(res).toEqual(mockCart);
    });

    const req = httpMock.expectOne('http://localhost:5000/api/carts/1/items/2');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({ quantity: 3 });
    req.flush(mockCart);
  });

  it('deve remover item do carrinho', () => {
    const mockCart = { id: 1, userId: 1, createdAt: new Date(), items: [], totalAmount: 0 };

    service.removeItem(1, 2).subscribe(res => {
      expect(res).toEqual(mockCart);
    });

    const req = httpMock.expectOne('http://localhost:5000/api/carts/1/items/2');
    expect(req.request.method).toBe('DELETE');
    req.flush(mockCart);
  });

  it('deve limpar o carrinho', () => {
    service.clearCart(1).subscribe(res => {
      expect(res).toBeUndefined();
    });

    const req = httpMock.expectOne('http://localhost:5000/api/carts/1');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('deve adicionar item e atualizar contador', () => {
    const mockCart: CartModel = {
      id: 1,
      userId: 1,
      createdAt: new Date(),
      items: [{ id: 1, productId: 1, title: 'teste', price: 10, quantity: 1, total: 10 }],
      totalAmount: 10
    };

    let emittedCount = -1;
    service.cartCount$.subscribe(count => emittedCount = count);

    service.addItem(1, 1, 1).subscribe(res => {
      expect(res).toEqual(mockCart);
      expect(emittedCount).toBe(1);
    });

    const req = httpMock.expectOne('http://localhost:5000/api/carts/1/items');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ productId: 1, quantity: 1 });
    req.flush(mockCart);
  });

  it('deve atualizar manualmente o contador de carrinho', () => {
    let count = -1;
    service.cartCount$.subscribe(c => count = c);
    service.updateCartCount(5);
    expect(count).toBe(5);
  });

  it('deve tratar erro no update e retornar mock', () => {
    service.update(1, { userId: 1 }).subscribe(res => {
      expect(res.id).toBe(1);
      expect(res.items.length).toBeGreaterThan(0); // mock tem itens
    });

    const req = httpMock.expectOne('http://localhost:5000/api/carts/carts/1');
    req.error(new ErrorEvent('erro'));
  });

  it('deve tratar erro no delete e retornar mock', () => {
    service.delete(1).subscribe(res => {
      expect(res.message).toContain('mock');
    });

    const req = httpMock.expectOne('http://localhost:5000/api/carts/carts/1');
    req.error(new ErrorEvent('erro'));
  });

  it('deve tratar erro no getAll e retornar mock', () => {
    service.getAll().subscribe(res => {
      expect(res.data.length).toBe(1);
      expect(res.totalItems).toBe(1);
    });

    const req = httpMock.expectOne('http://localhost:5000/api/carts/carts');
    req.error(new ErrorEvent('erro'));
  });

  it('deve tratar erro no getById e retornar mock', () => {
    service.getById(1).subscribe(res => {
      expect(res.id).toBe(1);
    });

    const req = httpMock.expectOne('http://localhost:5000/api/carts/carts/1');
    req.error(new ErrorEvent('erro'));
  });

  it('deve tratar erro no create e retornar mock', () => {
    const dto: CreateCartDto = { userId: 5, date: new Date(), items: [] };
    service.create(dto).subscribe(res => {
      expect(res.id).toBe(999);
      expect(res.userId).toBe(5);
    });

    const req = httpMock.expectOne('http://localhost:5000/api/carts/carts');
    req.error(new ErrorEvent('erro'));
  });
});
