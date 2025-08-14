import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { SaleModel, CreateSaleModel, UpdateSaleModel } from '../../models/sales.model';
import { environment } from '../../../../environments/environment';
import { SalesService } from './sale.service';

describe('SalesService', () => {
  let service: SalesService;
  let httpMock: jest.Mocked<HttpClient>;

  const mockSales: SaleModel[] = [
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

  beforeEach(() => {
    const httpSpy: Partial<jest.Mocked<HttpClient>> = {
      get: jest.fn(),
      post: jest.fn(),
      put: jest.fn(),
      delete: jest.fn()
    };

    TestBed.configureTestingModule({
      providers: [
        SalesService,
        { provide: HttpClient, useValue: httpSpy }
      ]
    });

    service = TestBed.inject(SalesService);
    httpMock = TestBed.inject(HttpClient) as jest.Mocked<HttpClient>;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('getAll', () => {
    it('deve retornar vendas da API', (done) => {
      httpMock.get.mockReturnValue(of(mockSales));

      service.getAll().subscribe((res) => {
        expect(res).toEqual(mockSales);
        expect(httpMock.get).toHaveBeenCalledWith(`${environment.apiBaseUrl}/sales`);
        done();
      });
    });

    it('deve retornar mock ao falhar', (done) => {
      httpMock.get.mockReturnValue(throwError(() => new Error('API Error')));

      service.getAll().subscribe((res) => {
        expect(res.length).toBeGreaterThan(0);
        done();
      });
    });
  });

  describe('getById', () => {
    it('deve retornar venda específica', (done) => {
      httpMock.get.mockReturnValue(of(mockSales[0]));

      service.getById(1).subscribe((res) => {
        expect(res).toEqual(mockSales[0]);
        expect(httpMock.get).toHaveBeenCalledWith(`${environment.apiBaseUrl}/sales/1`);
        done();
      });
    });

    it('deve retornar mock ao falhar', (done) => {
      httpMock.get.mockReturnValue(throwError(() => new Error('API Error')));

      service.getById(1).subscribe((res) => {
        expect(res.id).toBe(1);
        done();
      });
    });
  });

  describe('create', () => {
    const createDto: CreateSaleModel = {
      number: 'VENDA-003',
      date: new Date(),
      customer: 'Novo Cliente',
      branch: 'MG',
      items: [
        { productId: 30, quantity: 4, unitPrice: 100 }
      ]
    };

    it('deve criar venda via API', (done) => {
      const expected: SaleModel = { ...mockSales[0], id: 3 };
      httpMock.post.mockReturnValue(of(expected));

      service.create(createDto).subscribe((res) => {
        expect(res).toEqual(expected);
        expect(httpMock.post).toHaveBeenCalledWith(`${environment.apiBaseUrl}/sales`, createDto);
        done();
      });
    });


    describe('update', () => {
      const updateDto: UpdateSaleModel = { number: 'VENDA-UPDATE', customer: 'Atualizado' };

      it('deve atualizar venda via API', (done) => {
        const expected: SaleModel = { ...mockSales[0], number: 'VENDA-UPDATE' };
        httpMock.put.mockReturnValue(of(expected));

        service.update(1, updateDto).subscribe((res) => {
          expect(res).toEqual(expected);
          expect(httpMock.put).toHaveBeenCalledWith(`${environment.apiBaseUrl}/sales/1`, updateDto);
          done();
        });
      });

      it('deve retornar mock ao falhar', (done) => {
        httpMock.put.mockReturnValue(throwError(() => new Error('API Error')));

        service.update(1, updateDto).subscribe((res) => {
          expect(res.id).toBe(1);
          expect(res.number).toBe('VENDA-UPDATE');
          done();
        });
      });
    });

    describe('cancel', () => {
      it('deve cancelar venda via API', (done) => {
        const response = { message: 'Venda cancelada com sucesso' };
        httpMock.delete.mockReturnValue(of(response));

        service.cancel(1).subscribe((res) => {
          expect(res).toEqual(response);
          expect(httpMock.delete).toHaveBeenCalledWith(`${environment.apiBaseUrl}/sales/1`);
          done();
        });
      });

      it('deve retornar mock ao falhar', (done) => {
        httpMock.delete.mockReturnValue(throwError(() => new Error('API Error')));

        service.cancel(1).subscribe((res) => {
          expect(res.message).toContain('mock');
          done();
        });
      });
    });

    describe('cancelItem', () => {
      it('deve cancelar item via API', (done) => {
        const response = { message: 'Item cancelado com sucesso' };
        httpMock.delete.mockReturnValue(of(response));

        service.cancelItem(1, 10).subscribe((res) => {
          expect(res).toEqual(response);
          expect(httpMock.delete).toHaveBeenCalledWith(`${environment.apiBaseUrl}/sales/1/items/10`);
          done();
        });
      });

      it('deve retornar mock ao falhar', (done) => {
        httpMock.delete.mockReturnValue(throwError(() => new Error('API Error')));

        service.cancelItem(1, 10).subscribe((res) => {
          expect(res.message).toContain('mock');
          done();
        });
      });
    });
  })
});
