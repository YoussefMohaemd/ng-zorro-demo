﻿export interface Order {
  id: number;
  orderId: string;
  customerName: string;
  total: number;
  status: 'pending' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
}
