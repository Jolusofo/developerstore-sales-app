import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { ReactiveFormsModule, FormBuilder } from '@angular/forms';
import { ProductModel } from '../../core/models/product.model';
import { ProductService } from '../../core/services/products/products.service';
import { CartService } from '../../core/services/cart/cart.service';

const MOCK_PRODUCTS: ProductModel[] = [
  { id: 1, title: 'Notebook Gamer', category: 'Informática', price: 5999.99, image: 'notebook.webp' },
  { id: 2, title: 'Smartphone Pro', category: 'Celulares', price: 3999.50, image: 'smartphone.jpg' },
  { id: 3, title: 'Fone Bluetooth', category: 'Acessórios', price: 299.90, image: 'fone.jpg' },
  { id: 4, title: 'Monitor 4K', category: 'Informática', price: 1899.00, image: 'monitor.webp' },
  { id: 5, title: 'Câmera DSLR', category: 'Fotografia', price: 4500.00, image: 'camera.jpg' },
  { id: 6, title: 'Notebook Gamer', category: 'Informática', price: 5999.99, image: 'notebook.webp' },
  { id: 7, title: 'Smartphone Pro', category: 'Celulares', price: 3999.50, image: 'smartphone.jpg' },
  { id: 8, title: 'Fone Bluetooth', category: 'Acessórios', price: 299.90, image: 'fone.jpg' },
  { id: 9, title: 'Monitor 4K', category: 'Informática', price: 1899.00, image: 'monitor.webp' },
  { id: 10, title: 'Câmera DSLR', category: 'Fotografia', price: 4500.00, image: 'camera.jpg' },
];

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatPaginatorModule,
    ReactiveFormsModule
  ],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.scss']
})
export class ProductsComponent implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  products: ProductModel[] = [];
  totalItems = 0;
  pageSize = 12;
  currentPage = 1;
  loading = false;
  userCartId = 1;

  filterForm = this.fb.group({
    title: [''],
    category: [''],
    minPrice: [''],
    maxPrice: [''],
    order: ['']
  });

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts(page: number = this.currentPage) {
    const { title, category, minPrice, maxPrice, order } = this.filterForm.value;
    this.loading = true;

    this.productService.getProducts(
      page,
      this.pageSize,
      order || undefined,
      title || undefined,
      category || undefined,
      minPrice ? Number(minPrice) : undefined,
      maxPrice ? Number(maxPrice) : undefined
    ).subscribe(res => {
      this.products = res.data;
      this.totalItems = res.totalItems;
      this.currentPage = res.currentPage;
      this.loading = false;
    }, () => {
      this.products = MOCK_PRODUCTS;
      this.loading = false;
    });
  }

  onPageChange(event: PageEvent) {
    this.pageSize = event.pageSize;
    this.loadProducts(event.pageIndex + 1);
  }

  applyFilters() {
    this.loadProducts(1);
  }

  clearFilters() {
    this.filterForm.reset();
    this.loadProducts(1);
  }

addToCart(product: ProductModel) {
  this.cartService.addItem(this.userCartId, product.id, 1).subscribe({
    next: () => {
      alert(`${product.title} foi adicionado ao carrinho! 🛒`);
    },
    error: () => alert('Erro ao adicionar ao carrinho')
  });
}
}

