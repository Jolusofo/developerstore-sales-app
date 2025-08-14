import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CartModel } from '../../core/models/cart.model';
import { CartService } from '../../core/services/cart/cart.service';
import { MatStepperModule } from '@angular/material/stepper';
import { MatRadioModule } from '@angular/material/radio';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [
    CommonModule, FormsModule, ReactiveFormsModule,
    MatCardModule, MatButtonModule, MatFormFieldModule, MatInputModule,
    MatTableModule, MatSnackBarModule, MatStepperModule, MatRadioModule
  ],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit {
  private fb = inject(FormBuilder);
  private cartService = inject(CartService);
  private snackBar = inject(MatSnackBar);

  checkoutForm = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    email: ['', [Validators.required, Validators.email]],
    address: ['', [Validators.required, Validators.minLength(5)]]
  });

  addressForm = this.fb.group({
    cep: ['', [Validators.required, Validators.pattern(/^\d{5}-?\d{3}$/)]],
    street: ['', Validators.required],
    number: ['', Validators.required],
    district: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required],
  });

  paymentForm = this.fb.group({
    paymentMethod: ['', Validators.required],
    cardNumber: [''],
    expiry: [''],
    cvv: ['']
  });

  mockCart = {
    totalAmount: 5150,
    items: [
      { title: 'Notebook Gamer', quantity: 1, total: 4500 },
      { title: 'Mouse Sem Fio', quantity: 2, total: 300 },
      { title: 'Teclado Mecânico', quantity: 1, total: 350 }
    ]
  };

  cart!: CartModel;
  displayedColumns = ['title', 'price', 'quantity', 'total'];

  ngOnInit(): void {
    this.cartService.getCart(1).subscribe(cart => this.cart = cart);
  }

  get totalPrice(): number {
    return this.cart?.items?.reduce((sum, i) => sum + (i.price * i.quantity), 0) ?? 0;
  }

  confirmPurchase() {
    if (this.checkoutForm.invalid) {
      this.snackBar.open('Preencha todos os campos corretamente!', 'Fechar', { duration: 3000, panelClass: ['snackbar-warn'] });
      return;
    }


    console.log('Compra confirmada', {
      customer: this.checkoutForm.value,
      items: this.cart.items,
      total: this.totalPrice
    });

    this.snackBar.open('Compra realizada com sucesso! 🎉', 'Fechar', { duration: 3000, panelClass: ['snackbar-success'] });

  }

  finalizarPedido() {
    alert('✅ Pedido finalizado com sucesso!');
  }
}
