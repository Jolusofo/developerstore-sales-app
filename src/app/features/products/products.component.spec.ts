import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductsComponent } from './products.component';
import { ProductService } from '../../core/services/products/products.service';
import { CartService } from '../../core/services/cart/cart.service';
import { of, throwError } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';
import { PageEvent } from '@angular/material/paginator';
import { ProductModel } from '../../core/models/product.model';
import { RouterTestingModule } from '@angular/router/testing';

describe('ProductsComponent', () => {
  let component: ProductsComponent;
  let fixture: ComponentFixture<ProductsComponent>;
  let mockProductService: jest.Mocked<ProductService>;
  let mockCartService: jest.Mocked<CartService>;

  const mockProducts: ProductModel[] = [
    { id: 1, title: 'Produto 1', category: 'Cat 1', price: 100, image: 'img1.jpg' },
    { id: 2, title: 'Produto 2', category: 'Cat 2', price: 200, image: 'img2.jpg' }
  ];

  beforeEach(async () => {
    mockProductService = {
      getProducts: jest.fn()
    } as any;

    mockCartService = {
      addItem: jest.fn()
    } as any;

    await TestBed.configureTestingModule({
      imports: [ProductsComponent, ReactiveFormsModule,RouterTestingModule],
      providers: [
        { provide: ProductService, useValue: mockProductService },
        { provide: CartService, useValue: mockCartService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsComponent);
    component = fixture.componentInstance;
  });

  it('deve carregar produtos com sucesso', () => {
    mockProductService.getProducts.mockReturnValue(of({
      data: mockProducts,
      totalItems: 2,
      currentPage: 1
    } as any));

    component.loadProducts();

    expect(component.loading).toBe(false);
    expect(component.products).toEqual(mockProducts);
    expect(component.totalItems).toBe(2);
    expect(component.currentPage).toBe(1);
    expect(mockProductService.getProducts).toHaveBeenCalled();
  });

  it('deve usar MOCK_PRODUCTS quando a API falhar', () => {
    mockProductService.getProducts.mockReturnValue(throwError(() => new Error('Erro')));

    component.loadProducts();

    expect(component.loading).toBe(false);
    expect(component.products.length).toBeGreaterThan(0);
  });

  it('deve mudar de página ao chamar onPageChange', () => {
    const event: PageEvent = { pageIndex: 2, pageSize: 20, length: 0 };
    jest.spyOn(component, 'loadProducts').mockImplementation();

    component.onPageChange(event);

    expect(component.pageSize).toBe(20);
    expect(component.loadProducts).toHaveBeenCalledWith(3);
  });

  it('deve aplicar filtros chamando loadProducts', () => {
    jest.spyOn(component, 'loadProducts').mockImplementation();
    component.applyFilters();
    expect(component.loadProducts).toHaveBeenCalledWith(1);
  });

  it('deve limpar filtros e recarregar produtos', () => {
    jest.spyOn(component.filterForm, 'reset');
    jest.spyOn(component, 'loadProducts').mockImplementation();

    component.clearFilters();

    expect(component.filterForm.reset).toHaveBeenCalled();
    expect(component.loadProducts).toHaveBeenCalledWith(1);
  });

  it('deve adicionar produto ao carrinho com sucesso', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation();
    mockCartService.addItem.mockReturnValue(of({}));

    component.addToCart(mockProducts[0]);

    expect(mockCartService.addItem).toHaveBeenCalledWith(1, mockProducts[0].id, 1);
    expect(alertSpy).toHaveBeenCalledWith(`${mockProducts[0].title} foi adicionado ao carrinho! 🛒`);
  });

  it('deve mostrar erro ao falhar ao adicionar ao carrinho', () => {
    const alertSpy = jest.spyOn(window, 'alert').mockImplementation();
    mockCartService.addItem.mockReturnValue(throwError(() => new Error('Erro')));

    component.addToCart(mockProducts[0]);

    expect(alertSpy).toHaveBeenCalledWith('Erro ao adicionar ao carrinho');
  });
});
