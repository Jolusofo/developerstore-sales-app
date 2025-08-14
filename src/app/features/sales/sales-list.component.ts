import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import {  MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SalesService } from '../../core/services/sale/sale.service';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-sales-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule, MatIconModule, MatProgressSpinnerModule, MatChipsModule,MatProgressSpinnerModule],
  templateUrl: './sales-list.component.html',
  styleUrls: ['./sales-list.component.scss']
})
export class SalesListComponent implements OnInit {
  sales: any[] = [];
  displayedColumns = ['id', 'number', 'date', 'customer', 'total', 'items'];
  loading = true;

  constructor(private saleService: SalesService) {}

  ngOnInit() {
    this.saleService.getAll().subscribe({
      next: (res: any) => {
        this.sales = res;
        this.loading = false;
      },
      error: () => {

        this.sales = [
          {
            id: 1,
            number: 'VEN-001',
            date: new Date(),
            customer: 'João da Silva',
            totalAmount: 1200.5,
            items: [
              { productId: 101, quantity: 1, unitPrice: 900 },
              { productId: 102, quantity: 2, unitPrice: 150 }
            ]
          },
          {
            id: 2,
            number: 'VEN-002',
            date: new Date(),
            customer: 'Maria Oliveira',
            totalAmount: 300,
            items: [
              { productId: 103, quantity: 1, unitPrice: 300 }
            ]
          }
        ];
        this.loading = false;
      }
    });
  }
}
