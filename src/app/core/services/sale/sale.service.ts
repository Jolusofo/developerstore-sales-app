import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { Observable, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { CreateSaleModel, SaleModel, UpdateSaleModel } from '../../models/sales.model';

@Injectable({ providedIn: 'root' })
export class SalesService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiBaseUrl;

  getAll(): Observable<SaleModel[]> {
    return this.http.get<SaleModel[]>(`${this.apiUrl}/sales`).pipe(
      catchError(err => {
        console.warn('Sales API falhou (GetAll), usando mock.', err);
        return of(this.mockSales());
      })
    );
  }

  getById(id: number): Observable<SaleModel> {
    return this.http.get<SaleModel>(`${this.apiUrl}/sales/${id}`).pipe(
      catchError(err => {
        console.warn('Sales API falhou (GetById), usando mock.', err);
        return of(this.mockSales().find(s => s.id === id) ?? this.mockSales()[0]);
      })
    );
  }

  create(dto: CreateSaleModel): Observable<SaleModel> {
    return this.http.post<SaleModel>(`${this.apiUrl}/sales`, dto).pipe(
      catchError(err => {
        console.warn('Sales API falhou (Create), usando mock.', err);
        const items = dto.items.map((i, idx) => ({
          id: idx + 1,
          productId: i.productId,
          quantity: i.quantity,
          unitPrice: i.unitPrice,
          discount: i.quantity >= 10 ? i.unitPrice * 0.2 : i.quantity >= 4 ? i.unitPrice * 0.1 : 0,
          total: (i.unitPrice - (i.quantity >= 10 ? i.unitPrice * 0.2 : i.quantity >= 4 ? i.unitPrice * 0.1 : 0)) * i.quantity
        }));
        const totalAmount = items.reduce((s, it) => s + it.total, 0);
        const mock: SaleModel = {
          id: 999,
          number: dto.number ?? 'VENDA-MOCK',
          date: dto.date ?? new Date(),
          customer: dto.customer ?? 'Cliente Mock',
          branch: dto.branch ?? 'SP',
          totalAmount,
          isCancelled: false,
          items
        };
        return of(mock);
      })
    );
  }

  update(id: number, dto: UpdateSaleModel): Observable<SaleModel> {
    return this.http.put<SaleModel>(`${this.apiUrl}/sales/${id}`, dto).pipe(
      catchError(err => {
        console.warn('Sales API falhou (Update), usando mock.', err);
        const base = this.mockSales()[0];
        return of({ ...base, id, number: dto.number ?? base.number, date: dto.date ?? base.date, customer: dto.customer ?? base.customer, branch: dto.branch ?? base.branch });
      })
    );
  }

  cancel(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/sales/${id}`).pipe(
      catchError(err => {
        console.warn('Sales API falhou (Cancel), usando mock.', err);
        return of({ message: 'Venda cancelada com sucesso (mock)' });
      })
    );
  }

  cancelItem(saleId: number, itemId: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/sales/${saleId}/items/${itemId}`).pipe(
      catchError(err => {
        console.warn('Sales API falhou (CancelItem), usando mock.', err);
        return of({ message: 'Item cancelado com sucesso (mock)' });
      })
    );
  }

  private mockSales(): SaleModel[] {
    return [
      {
        id: 1,
        number: 'VENDA-001',
        date: new Date(),
        customer: 'Lucas',
        branch: 'SP',
        totalAmount: 450,
        isCancelled: false,
        items: [
          { id: 1, productId: 10, quantity: 5, unitPrice: 100, discount: 10, total: 450 }
        ]
      },
      {
        id: 2,
        number: 'VENDA-002',
        date: new Date(),
        customer: 'Marina',
        branch: 'RJ',
        totalAmount: 999.9,
        isCancelled: false,
        items: [
          { id: 1, productId: 20, quantity: 3, unitPrice: 333.3, discount: 0, total: 999.9 }
        ]
      }
    ];
  }
}
