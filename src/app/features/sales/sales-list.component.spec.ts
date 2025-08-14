import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SalesListComponent } from './sales-list.component';
import { SalesService } from '../../core/services/sale/sale.service';
import { of, throwError } from 'rxjs';

describe('SalesListComponent', () => {
  let component: SalesListComponent;
  let fixture: ComponentFixture<SalesListComponent>;
  let mockSaleService: any;


  const mockSalesData = [
    {
      id: 1,
      number: 'VEN-001',
      date: new Date(),
      customer: 'João da Silva',
      totalAmount: 1200.5,
      items: [{ productId: 101, quantity: 1, unitPrice: 900 }]
    },
    {
      id: 2,
      number: 'VEN-002',
      date: new Date(),
      customer: 'Maria Oliveira',
      totalAmount: 300,
      items: [{ productId: 103, quantity: 1, unitPrice: 300 }]
    },
  ];


  beforeEach(async () => {

    mockSaleService = {
      getAll: jest.fn(() => of(mockSalesData))
    };

    await TestBed.configureTestingModule({

      imports: [SalesListComponent],
      providers: [

        { provide: SalesService, useValue: mockSaleService }
      ]
    }).compileComponents();
  });


  beforeEach(() => {
    fixture = TestBed.createComponent(SalesListComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve carregar as vendas com sucesso e definir loading para false', () => {



    expect(component.loading).toBe(false);
    expect(component.sales).toEqual(mockSalesData);
    expect(mockSaleService.getAll).toHaveBeenCalled();
  });

});
