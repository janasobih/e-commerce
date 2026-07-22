import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { env } from '../../../env/env';
import { IOrder, IOrderListRes, IOrderRes } from '../model/order.model';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private apiUrl = env.apiUrl + 'order';

  constructor(private http: HttpClient) {}

  createOrder(data: any) {
    return this.http.post<IOrderListRes>(this.apiUrl, data);
  }

  getAllOrders() {
    return this.http.get<IOrderListRes>(this.apiUrl);
  }

  getMyOrders() {
    return this.http.get<IOrder[]>(`${this.apiUrl}/my-orders`);
  }

  getOrderById(id: string) {
    return this.http.get<IOrder>(`${this.apiUrl}/${id}`);
  }

  updateStatus(id: string, status: string) {
    return this.http.patch<IOrderRes>(`${this.apiUrl}/${id}`, {
      status,
    });
  }

  cancelOrder(id: string) {
    return this.http.patch<IOrderRes>(`${this.apiUrl}/cancel/${id}`, {});
  }
}
