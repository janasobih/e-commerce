import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { ProductService } from '../../core/service/product-service';
import { ActivatedRoute } from '@angular/router';
import { IProduct } from '../../core/model/product.model';
import { env } from '../../../env/env';
import { CartService } from '../../core/service/cart-service';

@Component({
  selector: 'app-product-details',
  imports: [ProductCard],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  constructor(
    private activeRoute: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef,
  ) {}

  products!: IProduct;
  relatedProducts!: IProduct[];

  staticUrlFiles = env.staticUrl;

  ngOnInit(): void {
    this.activeRoute.paramMap.subscribe({
      next: (params) => {
        const slug = params.get('slug');
        if (slug) {
          this.productService.getProductBySlug(slug).subscribe({
            next: (res) => {
              this.products = res.product;
              this.cdr.detectChanges();
            },
            error: (err) => {
              console.log(err);
            },
          });

          this.productService.getRelatedProduct(slug).subscribe({
            next: (res) => {
              this.relatedProducts = res.product;
              this.cdr.detectChanges();
            },
            error: (err) => {
              console.log(err);
            },
          });
        }
      },
      error: (err) => {},
    });
  }

  addToCart() {
    this.cartService.addToCart(this.products.slug, 1).subscribe({
      next: (res) => {
        console.log('Added Successfully', res);
        alert('Product added to cart');
      },
      error: (err) => {
        console.log(err);
        alert(err.error.message);
      },
    });
  }
}
