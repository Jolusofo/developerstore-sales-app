import { CartComponent } from './cart.component';
import { CartModel } from '../../core/models/cart.model';

describe('CartComponent', () => {
  let component: CartComponent;

  beforeEach(() => {
    component = new CartComponent();
  });

  it('deve inicializar o carrinho com dados mock', () => {
    component.ngOnInit();

    expect(component.cart).toBeDefined();
    expect(component.cart.items.length).toBe(3);
    expect(component.cart.totalAmount).toBe(5150);
  });

  it('não deve diminuir a quantidade se já for 1', () => {
    component.loadMockCart();
    const itemId = 103;

    component.decreaseQuantity(itemId);

    const item = component.cart.items.find(i => i.productId === itemId);
    expect(item?.quantity).toBe(1);
  });
});
