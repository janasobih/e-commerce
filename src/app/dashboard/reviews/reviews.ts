import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ReviewService } from '../../core/service/review-service';
import { IReview } from '../../core/model/review.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reviews',
  imports: [CommonModule],
  templateUrl: './reviews.html',
  styleUrl: './reviews.css',
})
export class Reviews implements OnInit {
  reviews: IReview[] = [];

  constructor(
    private reviewService: ReviewService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.loadReviews();
  }

  loadReviews() {
    this.reviewService.getAllReviews().subscribe((res) => {
      this.reviews = res.review;
      this.cdr.detectChanges();
    });
  }

  approve(id: string) {
    this.reviewService.updateReviewStatus(id, 'approved').subscribe(() => this.loadReviews());
  }

  reviewed(id: string) {
    this.reviewService.updateReviewStatus(id, 'reviewed').subscribe(() => this.loadReviews());
  }

  pending(id: string) {
    this.reviewService.updateReviewStatus(id, 'pending').subscribe(() => this.loadReviews());
  }

  delete(id: string) {
    if (!confirm('Delete review ?')) return;

    this.reviewService.deleteReview(id).subscribe(() => {
      this.loadReviews();
    });
  }
}
