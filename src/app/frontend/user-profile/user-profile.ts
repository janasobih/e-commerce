import { UserService } from './../../core/service/user-service';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/service/auth-service';
import { IUser } from '../../core/model/user.model';
import { OrderService } from '../../core/service/order-service';
import { IOrder } from '../../core/model/order.model';
import { CommonModule, DatePipe, SlicePipe } from '@angular/common';
import { env } from '../../../env/env';
import { ReviewService } from '../../core/service/review-service';

@Component({
  selector: 'app-user-profile',
  imports: [ReactiveFormsModule, CommonModule, DatePipe, SlicePipe],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css',
})
export class UserProfile implements OnInit {
  constructor(
    private authService: AuthService,
    private userService: UserService,
    private orderService: OrderService,
    private reviewService: ReviewService,
    private cdr: ChangeDetectorRef,
  ) {}
  name: string | null = null;
  user!: IUser;
  orders: IOrder[] = [];
  staticUrlFiles = env.staticUrl;
  rating = 0;

  ngOnInit(): void {
    this.authService.isLogedIn().subscribe((data) => {
      this.name = data;
      this.cdr.detectChanges();
    });

    this.userService.getProfile().subscribe((data) => {
      this.user = data.user;
      this.cdr.detectChanges();
    });

    this.orderService.getMyOrders().subscribe((data) => {
      this.orders = data;
      this.cdr.detectChanges();
    });
  }

  review = new FormGroup({
    rating: new FormControl(0, [Validators.required, Validators.min(1), Validators.max(5)]),
    comment: new FormControl('', [Validators.required, Validators.minLength(10)]),
  });

  onSubmit() {
    if (this.review.invalid) {
      this.review.markAllAsTouched();
      return;
    }

    this.reviewService.createReview(this.review.value).subscribe({
      next: (res) => {
        alert(res.message);

        this.review.reset({
          rating: 0,
          comment: '',
        });

        this.rating = 0;
      },
      error: (err) => {
        alert(err.error.message);
      },
    });
  }

  setRating(star: number) {
    this.rating = star;
    this.review.patchValue({
      rating: star,
    });
  }
}
