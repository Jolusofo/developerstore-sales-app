import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CartModel } from '../../core/models/cart.model';
import { MatCard, MatCardModule } from "@angular/material/card";

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatCard, MatCardModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {

  cart!: CartModel;
  displayedColumns = ['title', 'price', 'quantity', 'actions'];

  ngOnInit(): void {
    this.loadMockCart();
  }


 loadMockCart() {
  this.cart = {
    id: 1,
    userId: 1,
    createdAt: new Date(),
    totalAmount: 5150,
    items: [
      { id: 1, productId: 101, title: 'Notebook Gamer', price: 4500, quantity: 1, total: 4500 },
      { id: 2, productId: 102, title: 'Mouse Sem Fio', price: 150, quantity: 2, total: 300 },
      { id: 3, productId: 103, title: 'Teclado Mecânico', price: 350, quantity: 1, total: 350 }
    ]
  };
}


  removeItem(itemId: number) {
    this.cart.items = this.cart.items.filter(i => i.id !== itemId);
  }

  increaseQuantity(itemId: number) {
    const item = this.cart.items.find(i => i.id === itemId);
    if (item) item.quantity++;
  }

  decreaseQuantity(itemId: number) {
    const item = this.cart.items.find(i => i.id === itemId);
    if (item && item.quantity > 1) item.quantity--;
  }
}
