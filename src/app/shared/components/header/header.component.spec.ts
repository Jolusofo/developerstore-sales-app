import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';
import { CartService } from '../../../core/services/cart/cart.service';
import { of } from 'rxjs';
import { RouterTestingModule } from '@angular/router/testing';

describe('HeaderComponent', () => {
  let component: HeaderComponent;
  let fixture: ComponentFixture<HeaderComponent>;
  let mockCartService: any;


  beforeEach(async () => {

    mockCartService = {
      cartCount$: of(5)
    };

    await TestBed.configureTestingModule({

      imports: [
        HeaderComponent,
        RouterTestingModule
      ],
      providers: [

        { provide: CartService, useValue: mockCartService }
      ]
    }).compileComponents();
  });


  beforeEach(() => {
    fixture = TestBed.createComponent(HeaderComponent);
    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve ter o cartCount$ definido a partir do CartService', (done) => {

    component.cartCount$.subscribe(count => {
      expect(count).toBe(5);
      done();
    });
  });
});
