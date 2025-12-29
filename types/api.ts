import { Product } from "./product";

export interface ProductListResponse {
  success: boolean;
  products: Product[];
}

export interface CartResponse {
  cartData: Record<string, number>;
}
