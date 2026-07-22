export interface IReview {
  user: {
    _id: string;
    name: string;
  };
  rating: number;
  comment: string;
  status: string;
  _id: string;
}

export interface IReviewListRes {
  message: string;
  review: IReview[];
}

export interface IReviewRes {
  message: string;
  review: IReview;
}
