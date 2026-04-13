import {
  AfterViewInit,
  Component,
  ElementRef,
  HostBinding,
  inject,
  ViewChild,
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { combineLatest, map, shareReplay } from 'rxjs';

import { Chart, ChartData, registerables } from 'chart.js';

import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzIconModule } from 'ng-zorro-antd/icon';

import { ProductsService } from '../../../core/services/products.service';
import { OrdersService } from '../../../core/services/orders.service';
import { UsersService } from '../../../core/services/users.service';

Chart.register(...registerables);

interface StatItem {
  title: string;
  value: number;
  icon: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    NzGridModule,
    NzCardModule,
    NzTableModule,
    NzProgressModule,
    NzIconModule,
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements AfterViewInit {
  readonly extraStats = [
    { label: 'Conversion Rate', value: '+24.8%', color: 'text-emerald-500' },
    { label: 'Bounce Rate', value: '12.3%', color: 'text-red-500' },
    { label: 'Avg Session', value: '4m 32s', color: 'text-blue-500' },
    { label: 'New Users', value: '1,240', color: 'text-purple-500' },
  ];
  readonly extraStatsList = [
    { label: 'Conversion Rate', value: '+24.8%', color: 'text-emerald-500' },
    { label: 'Bounce Rate', value: '12.3%', color: 'text-red-500' },
    { label: 'Avg Session', value: '4m 32s', color: 'text-blue-500' },
    { label: 'New Users', value: '1,240', color: 'text-purple-500' },
  ];
  @HostBinding('attr.data-page') page = 'dashboard';
  @ViewChild('salesCanvas') salesCanvas!: ElementRef<HTMLCanvasElement>;

  private chart?: Chart;

  private productsService = inject(ProductsService);
  private ordersService = inject(OrdersService);
  private usersService = inject(UsersService);

  readonly products$ = this.productsService.getProducts().pipe(shareReplay(1));
  readonly orders$ = this.ordersService.getOrders().pipe(shareReplay(1));
  readonly users$ = this.usersService.getUsers().pipe(shareReplay(1));

  // STATS FIXED ICONS
  readonly stats$ = combineLatest({
    orders: this.orders$,
    products: this.products$,
    users: this.users$,
  }).pipe(
    map(({ orders, products, users }) => [
      {
        title: 'Total Orders',
        value: orders.length,
        icon: 'shopping-cart',
      },
      {
        title: 'Products',
        value: products.length,
        icon: 'appstore',
      },
      {
        title: 'Customers',
        value: users.length,
        icon: 'user',
      },
      {
        title: 'Revenue',
        value: orders.reduce((t, o) => t + o.total, 0),
        icon: 'dollar',
      },
    ]),
    shareReplay(1),
  );

  readonly activeProducts$ = this.products$.pipe(
    map((p) => p.filter((x) => x.status === 'active')),
    shareReplay(1),
  );

  readonly activeUsers$ = this.users$.pipe(
    map((u) => u.filter((x) => x.status === 'active')),
    shareReplay(1),
  );

  readonly pendingOrders$ = this.orders$.pipe(
    map((o) => o.filter((x) => x.status === 'pending')),
    shareReplay(1),
  );

  readonly dashboardData$ = combineLatest({
    activeProducts: this.activeProducts$,
    activeUsers: this.activeUsers$,
    pendingOrders: this.pendingOrders$,
  }).pipe(shareReplay(1));

  readonly recentOrders$ = this.orders$.pipe(
    map((o) => (o || []).slice(0, 5)),
    shareReplay(1),
  );

  readonly chartData: ChartData<'line'> = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        data: [42, 52, 48, 65, 72, 84],
        label: 'Revenue',
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59,130,246,0.12)',
        fill: true,
        tension: 0.5,
      },
    ],
  };

  ngAfterViewInit(): void {
    if (this.salesCanvas?.nativeElement) {
      this.chart = new Chart(this.salesCanvas.nativeElement, {
        type: 'line',
        data: this.chartData,
      });
    }
  }

  trackByFn = (_: number, item: any) => item.orderId ?? item.id ?? _;
}
