import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { HeroService } from '../../core/service/hero-service';
import { IHero } from '../../core/model/hero.model';
import { ProductService } from '../../core/service/product-service';
import { IProduct } from '../../core/model/product.model';
import { ProductCard } from '../product-card/product-card';
import { RouterLink } from '@angular/router';
import { ReviewService } from '../../core/service/review-service';
import { IReview } from '../../core/model/review.model';

@Component({
  selector: 'app-home',
  imports: [ProductCard, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  constructor(
    private heroService: HeroService,
    private productService: ProductService,
    private reviewService: ReviewService,
    private cdr: ChangeDetectorRef,
  ) {}

  hero!: IHero;

  bestSellerProducts: IProduct[] = [];

  newArrivalProducts: IProduct[] = [];

  review: IReview[] = [];

  ngOnInit(): void {
    this.heroService.getHero().subscribe((res) => {
      this.hero = res.hero;
    });

    this.productService.getBestSelarProduct().subscribe({
      next: (res) => {
        this.bestSellerProducts = res.product;
        this.cdr.detectChanges();
      },
      error: (err) => {},
    });

    this.productService.getNewArrivalProduct().subscribe({
      next: (res) => {
        this.newArrivalProducts = res.product;
        this.cdr.detectChanges();
      },
      error: (err) => {},
    });

    this.reviewService.getApprovedReviews().subscribe({
      next: (res) => {
        this.review = res.review;
        this.cdr.detectChanges();
      },
      error: (err) => {},
    });
  }
}
