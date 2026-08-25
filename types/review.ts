export interface ProductReview {
  _id: string;
  productId: string;
  userName: string;
  userEmail?: string;
  rating: number;
  comment: string;
  image?: string;
  likes: number;
  date: string | Date;
  createdAt?: string;
}

export interface ReviewStats {
  total: number;
  average: number;
  ratingCounts: { [key: number]: number };
}
