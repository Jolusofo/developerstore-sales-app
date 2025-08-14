import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, catchError, map, Observable, of } from 'rxjs';
import { CartModel, CreateCartModel, UpdateCartModel } from '../../models/cart.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private apiUrl = 'http://localhost:5000/api/carts';
  private cartCountSubject = new BehaviorSubject<number>(0);
  cartCount$ = this.cartCountSubject.asObservable();

  constructor(private http: HttpClient) { }

  getCart(cartId: number): Observable<CartModel> {
    return this.http.get<CartModel>(`${this.apiUrl}/${cartId}`);
  }

  getCartByUser(userId: number): Observable<CartModel> {
    return this.http.get<CartModel>(`${this.apiUrl}?userId=${userId}`);
  }

  updateItemQuantity(cartId: number, itemId: number, quantity: number): Observable<CartModel> {
    return this.http.put<CartModel>(`${this.apiUrl}/${cartId}/items/${itemId}`, { quantity });
  }

  removeItem(cartId: number, itemId: number): Observable<CartModel> {
    return this.http.delete<CartModel>(`${this.apiUrl}/${cartId}/items/${itemId}`);
  }

  clearCart(cartId: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${cartId}`);
  }

  addItem(cartId: number, productId: number, quantity: number): Observable<CartModel> {
    return new Observable((observer) => {
      this.http.post<CartModel>(`${this.apiUrl}/${cartId}/items`, { productId, quantity })
        .subscribe({
          next: (cart) => {
            this.cartCountSubject.next(cart.items.length);
            observer.next(cart);
            observer.complete();
          },
          error: (err) => observer.error(err)
        });
    });
  }

  updateCartCount(count: number) {
    this.cartCountSubject.next(count);
  }


  private adaptCart(c: any): CartModel {
    return {
      id: c.id,
      userId: c.userId,
      createdAt: c.date ? new Date(c.date) : new Date(),
      items: Array.isArray(c.items) ? c.items : [],
      totalAmount: c.totalAmount ?? (Array.isArray(c.items) ? c.items.reduce((acc: number, it: any) => acc + (it.total ?? (it.price ?? 0) * (it.quantity ?? 0)), 0) : 0)
    };
  }


  private mockCart(id = 1): CartModel {
    const items = [
      { id: 1, productId: 1, title: 'Notebook Gamer RTX', price: 7599.9, quantity: 1, total: 7599.9 },
      { id: 2, productId: 2, title: 'Headset Wireless', price: 699.9, quantity: 2, total: 1399.8 }
    ];
    return {
      id,
      userId: 1,
      createdAt: new Date(),
      items,
      totalAmount: items.reduce((s, it) => s + it.total, 0)
    };
  }


  update(id: number, dto: UpdateCartModel): Observable<CartModel> {
    return this.http.put<any>(`${this.apiUrl}/carts/${id}`, dto).pipe(
      map(c => this.adaptCart(c)),
      catchError(err => {
        console.warn('Carts API falhou (Update), usando mock.', err);
        const mock = this.mockCart(id);
        mock.userId = dto.userId ?? mock.userId;
        mock.createdAt = dto.date ?? mock.createdAt ?? new Date();
        return of(mock);
      })
    );
  }


  delete(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/carts/${id}`).pipe(
      catchError(err => {
        console.warn('Carts API falhou (Delete), usando mock.', err);
        return of({ message: 'Cart deleted successfully (mock)' });
      })
    );
  }


  getAll(opts: {
    _page?: number; _size?: number; _order?: string;
    userId?: number; _minDate?: string | Date; _maxDate?: string | Date;
  } = {}): Observable<{
    data: CartModel[]; totalItems: number; currentPage: number; totalPages: number;
  }> {
    let params = new HttpParams();
    Object.entries(opts).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') params = params.set(k, String(v));
    });

    return this.http.get<any>(`${this.apiUrl}/carts`, { params }).pipe(
      map(res => ({
        data: (res.data ?? []).map((c: any) => this.adaptCart(c)),
        totalItems: res.totalItems ?? 0,
        currentPage: res.currentPage ?? 1,
        totalPages: res.totalPages ?? 1
      })),
      catchError(err => {
        console.warn('Carts API falhou (GetAll), usando mock.', err);
        const mock = {
          data: [this.mockCart()],
          totalItems: 1,
          currentPage: 1,
          totalPages: 1
        };
        return of(mock);
      })
    );
  }


  getById(id: number): Observable<CartModel> {
    return this.http.get<any>(`${this.apiUrl}/carts/${id}`).pipe(
      map(c => this.adaptCart(c)),
      catchError(err => {
        console.warn('Carts API falhou (GetById), usando mock.', err);
        return of(this.mockCart(id));
      })
    );
  }


  create(dto: CreateCartModel): Observable<CartModel> {
    return this.http.post<any>(`${this.apiUrl}/carts`, dto).pipe(
      map(c => this.adaptCart(c)),
      catchError(err => {
        console.warn('Carts API falhou (Create), usando mock.', err);
        const mock = this.mockCart(999);
        mock.userId = dto.userId;
        mock.createdAt = dto.date ?? new Date();
        return of(mock);
      })
    );
  }
}
