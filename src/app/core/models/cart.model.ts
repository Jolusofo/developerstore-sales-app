export interface CartItemModel {
  id: number;
  productId: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
}

export interface CartModel {
  id: number;
  userId: number;
  createdAt: Date;
  items: CartItemModel[];
  totalAmount: number;
}

export interface CreateCartModel {
  userId: number;
  date?: Date;
  items?: CartItemModel[];
}

export interface UpdateCartModel {
  userId?: number;
  date?: Date;
  items?: CartItemModel[];
}
