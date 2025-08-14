import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { catchError, Observable, of } from 'rxjs';
import { ProductModel, ProductsResultModel } from '../../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5000/api/products';

  getProducts(page = 1, size = 12, order?: string, title?: string, category?: string, minPrice?: number, maxPrice?: number): Observable<ProductsResultModel> {
    let params = new HttpParams()
      .set('page', page)
      .set('size', size);

    if (order) params = params.set('order', order);
    if (title) params = params.set('title', title);
    if (category) params = params.set('category', category);
    if (minPrice) params = params.set('minPrice', minPrice);
    if (maxPrice) params = params.set('maxPrice', maxPrice);

    return this.http.get<ProductsResultModel>(this.apiUrl, { params });
  }

    getAll(opts: {
    _page?: number; _size?: number; _order?: string;
    title?: string; category?: string; _minPrice?: number; _maxPrice?: number;
  } = {}): Observable<ProductsResultModel> {
    let params = new HttpParams();
    Object.entries(opts).forEach(([k, v]) => {
      if (v !== undefined && v !== null && v !== '') params = params.set(k, String(v));
    });

    return this.http.get<ProductsResultModel>(`${this.apiUrl}/products`, { params }).pipe(
      catchError(err => {
        console.warn('Products API falhou, usando mock.', err);
        const mock: ProductsResultModel = {
          data: [
            { id: 1, title: 'Notebook Gamer RTX', price: 7599.9, category: 'Eletrônicos' },
            { id: 2, title: 'Smartphone Pro Max', price: 4999.0, category: 'Eletrônicos' },
            { id: 3, title: 'Headset Wireless', price: 699.9, category: 'Acessórios' },
          ] as ProductModel[],
          totalItems: 3,
          currentPage: 1,
          totalPages: 1
        };
        return of(mock);
      })
    );
  }
}
