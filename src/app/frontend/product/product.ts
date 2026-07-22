import { IProduct } from './../../core/model/product.model';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/service/product-service';
import { ProductCard } from '../product-card/product-card';

@Component({
  selector: 'app-product',
  imports: [ProductCard],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit {
  constructor(
    private productService: ProductService,
    private cdr: ChangeDetectorRef,
  ) {}

  products: IProduct[] = [];
  ngOnInit(): void {
    this.productService.getAllProduct().subscribe({
      next: (res) => {
        this.products = res.product;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
