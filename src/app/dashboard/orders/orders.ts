import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { env } from '../../../env/env';
import { HttpClient } from '@angular/common/http';
import { IOrder, IOrderListRes, IOrderRes } from '../../core/model/order.model';
import { OrderService } from '../../core/service/order-service';
import { DatePipe, SlicePipe } from '@angular/common';
import { OrdersCard } from './orders-card/orders-card';

@Component({
  selector: 'app-orders',
  imports: [OrdersCard],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit {
  staticUrl = env.staticUrl;

  pendingOrders: IOrder[] = [];
  shippedOrders: IOrder[] = [];
  deliveredOrders: IOrder[] = [];
  cancelledOrders: IOrder[] = [];

  constructor(
    private orderService: OrderService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getAllOrders().subscribe((res) => {
      this.pendingOrders = res.orders.filter((o) => o.status === 'pending');

      this.shippedOrders = res.orders.filter((o) => o.status === 'shipped');

      this.deliveredOrders = res.orders.filter((o) => o.status === 'delivered');

      this.cancelledOrders = res.orders.filter(
        (o) => o.status === 'cancelled' || o.status === 'refused by user',
      );
      this.cdr.detectChanges();
    });
  }

  updateStatus(id: string, status: string) {
    this.orderService.updateStatus(id, status).subscribe(() => {
      this.loadOrders();
    });
  }
}
