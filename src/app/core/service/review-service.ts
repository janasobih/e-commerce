import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { env } from '../../../env/env';
import { IReviewListRes, IReviewRes } from '../model/review.model';

@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  private apiUrl = `${env.apiUrl}review`;

  constructor(private http: HttpClient) {}

  getAllReviews() {
    return this.http.get<IReviewListRes>(this.apiUrl);
  }

  getApprovedReviews() {
    return this.http.get<IReviewListRes>(`${this.apiUrl}/approved`);
  }

  getReview(id: string) {
    return this.http.get<IReviewRes>(`${this.apiUrl}/${id}`);
  }

  createReview(data: any) {
    return this.http.post<IReviewRes>(this.apiUrl, data);
  }

  updateReviewStatus(id: string, status: string) {
    return this.http.patch<IReviewRes>(`${this.apiUrl}/${id}`, {
      status,
    });
  }

  deleteReview(id: string): Observable<IReviewRes> {
    return this.http.delete<IReviewRes>(`${this.apiUrl}/${id}`);
  }
}
