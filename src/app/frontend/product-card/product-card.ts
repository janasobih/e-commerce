import { Component, Input } from '@angular/core';
import { IProduct } from '../../core/model/product.model';
import { env } from '../../../env/env';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/service/cart-service';

@Component({
  selector: 'app-product-card',
  imports: [RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  @Input() product!: IProduct;

  staticUrlFiles = env.staticUrl;

  constructor(private cartService: CartService) {}

  addToCart() {
    this.cartService.addToCart(this.product.slug).subscribe({
      next: () => {
        alert('Added successfully');
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
