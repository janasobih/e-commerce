import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { env } from '../../../env/env';
import { ICartRes } from '../model/cart.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  constructor(private http: HttpClient) {}

  private apiUrl = env.apiUrl + 'cart';

  getCart() {
    return this.http.get<ICartRes>(this.apiUrl);
  }

  addToCart(slug: string, quantity: number = 1) {
    return this.http.post<ICartRes>(this.apiUrl, { slug, quantity });
  }

  increaseQuantity(productId: string) {
    return this.http.patch<ICartRes>(`${this.apiUrl}/increase/${productId}`, {});
  }

  decreaseQuantity(productId: string) {
    return this.http.patch<ICartRes>(`${this.apiUrl}/decrease/${productId}`, {});
  }

  removeItem(productId: string) {
    return this.http.delete<ICartRes>(`${this.apiUrl}/${productId}`);
  }

  clearCart() {
    return this.http.delete<ICartRes>(this.apiUrl);
  }
}
