import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { ProductsResultModel, ProductModel } from '../../models/product.model';
import { ProductService } from './products.service';

describe('ProductService', () => {
  let service: ProductService;
  let httpClientMock: jest.Mocked<HttpClient>;

  const mockProducts: ProductsResultModel = {
    data: [
      { id: 1, title: 'Notebook Gamer RTX', price: 7599.9, category: 'Eletrônicos' },
      { id: 2, title: 'Smartphone Pro Max', price: 4999.0, category: 'Eletrônicos' },
    ] as ProductModel[],
    totalItems: 2,
    currentPage: 1,
    totalPages: 1
  };

  beforeEach(() => {
    const httpClientSpy: Partial<jest.Mocked<HttpClient>> = {
      get: jest.fn()
    };

    TestBed.configureTestingModule({
      providers: [
        ProductService,
        { provide: HttpClient, useValue: httpClientSpy }
      ]
    });

    service = TestBed.inject(ProductService);
    httpClientMock = TestBed.inject(HttpClient) as jest.Mocked<HttpClient>;
  });

  describe('getProducts', () => {
    it('deve chamar HttpClient.get com os parâmetros corretos', (done) => {
      httpClientMock.get.mockReturnValue(of(mockProducts));

      service.getProducts(2, 20, 'asc', 'Notebook', 'Eletrônicos', 1000, 8000).subscribe((result :any) => {
        expect(result).toEqual(mockProducts);
        expect(httpClientMock.get).toHaveBeenCalledTimes(1);

        const calledUrl = httpClientMock.get.mock.calls[0][0];
        const calledOptions = httpClientMock.get.mock.calls[0][1] as any;

        expect(calledUrl).toBe('http://localhost:5000/api/products');
        expect(calledOptions.params.get('page')).toBe('2');
        expect(calledOptions.params.get('size')).toBe('20');
        expect(calledOptions.params.get('order')).toBe('asc');
        expect(calledOptions.params.get('title')).toBe('Notebook');
        expect(calledOptions.params.get('category')).toBe('Eletrônicos');
        expect(calledOptions.params.get('minPrice')).toBe('1000');
        expect(calledOptions.params.get('maxPrice')).toBe('8000');
        done();
      });
    });

    it('deve funcionar mesmo sem parâmetros opcionais', (done) => {
      httpClientMock.get.mockReturnValue(of(mockProducts));

      service.getProducts().subscribe((result:any) => {
        expect(result).toEqual(mockProducts);
        expect(httpClientMock.get).toHaveBeenCalledTimes(1);

        const calledOptions = httpClientMock.get.mock.calls[0][1] as any;
        expect(calledOptions.params.get('page')).toBe('1');
        expect(calledOptions.params.get('size')).toBe('12');
        done();
      });
    });
  });

  describe('getAll', () => {
    it('deve chamar HttpClient.get com os parâmetros corretos quando fornecidos', (done) => {
      httpClientMock.get.mockReturnValue(of(mockProducts));

      const opts = {
        _page: 1,
        _size: 10,
        _order: 'desc',
        title: 'Headset',
        category: 'Acessórios',
        _minPrice: 100,
        _maxPrice: 1000
      };

      service.getAll(opts).subscribe((result:any) => {
        expect(result).toEqual(mockProducts);
        expect(httpClientMock.get).toHaveBeenCalledTimes(1);

        const calledUrl = httpClientMock.get.mock.calls[0][0];
        const calledOptions = httpClientMock.get.mock.calls[0][1] as any;

        expect(calledUrl).toBe('http://localhost:5000/api/products/products');
        expect(calledOptions.params.get('_page')).toBe('1');
        expect(calledOptions.params.get('_size')).toBe('10');
        expect(calledOptions.params.get('_order')).toBe('desc');
        expect(calledOptions.params.get('title')).toBe('Headset');
        expect(calledOptions.params.get('category')).toBe('Acessórios');
        expect(calledOptions.params.get('_minPrice')).toBe('100');
        expect(calledOptions.params.get('_maxPrice')).toBe('1000');
        done();
      });
    });

    it('deve retornar mock quando ocorrer erro na API', (done) => {
      httpClientMock.get.mockReturnValue(throwError(() => new Error('API offline')));

      service.getAll().subscribe((result:any) => {
        expect(result.data.length).toBe(3); // mock interno do serviço
        expect(result.totalItems).toBe(3);
        expect(result.currentPage).toBe(1);
        expect(result.totalPages).toBe(1);
        done();
      });
    });

    it('não deve incluir parâmetros indefinidos ou vazios', (done) => {
      httpClientMock.get.mockReturnValue(of(mockProducts));

      service.getAll({ title: '', category: undefined }).subscribe(() => {
        const calledOptions = httpClientMock.get.mock.calls[0][1] as any;
        expect(calledOptions.params.get('title')).toBeNull();
        expect(calledOptions.params.get('category')).toBeNull();
        done();
      });
    });
  });
});
