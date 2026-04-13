import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, shareReplay } from 'rxjs';
import { Order } from '../interfaces/order';

@Injectable({ providedIn: 'root' })
export class OrdersService {

  constructor(private http: HttpClient) {}

  getOrders(): Observable<Order[]> {
    return this.http.get<Order[]>('/assets/orders.json')
      .pipe(shareReplay(1));
  }
}