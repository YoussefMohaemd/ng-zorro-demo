import { Order } from './../interfaces/order';
import { Observable } from 'rxjs';
export abstract class OrdersAPI {
  abstract getAllOrders(): Observable<Order[]>;
}
