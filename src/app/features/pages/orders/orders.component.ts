import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import * as XLSX from 'xlsx';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzTableModule } from 'ng-zorro-antd/table';

import { OrdersService } from '../../../core/services/orders.service';
import { Order } from '../../../core/interfaces/order';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NzCardModule,
    NzButtonModule,
    NzInputModule,
    NzSelectModule,
    NzTableModule,
    NzIconModule,
  ],
  templateUrl: './orders.component.html',
})
export class OrdersComponent {
  // STATE
  orders = signal<Order[]>([]);
  isLoading = signal(false);

  searchTerm = signal('');
  statusFilter = signal<'all' | Order['status']>('all');

  constructor(private readonly ordersService: OrdersService) {
    this.loadOrders();
  }

  // LOAD (Angular 21 style)
  loadOrders() {
    this.isLoading.set(true);

    this.ordersService.getOrders().subscribe({
      next: (res) => {
        this.orders.set(res ?? []);
        this.isLoading.set(false);
      },
      error: () => {
        this.orders.set([]);
        this.isLoading.set(false);
      },
    });
  }

  // FILTERED ORDERS
  filteredOrders = computed(() => {
    let data = this.orders();

    const term = this.searchTerm().toLowerCase().trim();

    if (term) {
      data = data.filter(
        (o) =>
          o.orderId.toLowerCase().includes(term) || o.customerName.toLowerCase().includes(term),
      );
    }

    if (this.statusFilter() !== 'all') {
      data = data.filter((o) => o.status === this.statusFilter());
    }

    return data;
  });

  // KPI (REAL DATA FIX)
  totalRevenue = computed(() => this.filteredOrders().reduce((sum, o) => sum + o.total, 0));

  totalOrders = computed(() => this.filteredOrders().length);

  pendingOrders = computed(
    () => this.filteredOrders().filter((o) => o.status === 'pending').length,
  );

  deliveredOrders = computed(
    () => this.filteredOrders().filter((o) => o.status === 'delivered').length,
  );

  // ACTIONS
  exportOrders(): void {
    const data = this.filteredOrders().map((order) => ({
      'Order ID': order.orderId,
      Customer: order.customerName,
      Date: order.date,
      Status: order.status,
      Total: order.total,
    }));

    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(data);

    const workbook: XLSX.WorkBook = {
      Sheets: { Orders: worksheet },
      SheetNames: ['Orders'],
    };

    XLSX.writeFile(workbook, `orders-export-${new Date().toISOString().split('T')[0]}.xlsx`);
  }

  retryOrder(order: Order) {
    console.log('Retry order:', order.id);
  }

  cancelOrder(order: Order) {
    console.log('Cancel order:', order.id);
  }

  trackByFn = (_: number, order: Order) => order.id;
}
