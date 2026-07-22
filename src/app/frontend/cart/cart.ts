import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../core/service/cart-service';
import { ICartRes } from '../../core/model/cart.model';
import { env } from '../../../env/env';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  constructor(
    private cartService: CartService,
    private cdr: ChangeDetectorRef,
    private router: Router,
  ) {}

  staticUrlFiles = env.staticUrl;

  cart!: ICartRes;

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartService.getCart().subscribe({
      next: (res) => {
        this.cart = res;
        this.cdr.detectChanges();
      },
    });
  }

  increase(productId: string) {
    this.cartService.increaseQuantity(productId).subscribe({
      next: (res) => {
        this.cart = res;
      },
    });
  }

  decrease(productId: string) {
    this.cartService.decreaseQuantity(productId).subscribe({
      next: (res) => {
        this.cart = res;
      },
    });
  }

  remove(productId: string) {
    this.cartService.removeItem(productId).subscribe({
      next: (res) => {
        this.cart = res;
      },
    });
  }

  clear() {
    this.cartService.clearCart().subscribe({
      next: (res) => {
        this.cart = res;
      },
    });
  }

  checkout() {
    const token = localStorage.getItem('token');

    if (!token) {
      alert('You must login first.');

      this.router.navigate(['/login']);

      return;
    }
  }
}
