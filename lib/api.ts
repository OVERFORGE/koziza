import axios from "axios";
import { AuthResponse } from "@/types/auth";
import { Product } from "@/types/product";
import { CartResponse } from "@/types/api";
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "";

export const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
});

// ---------- AUTH ----------
export const registerUser = (data: {
  name: string;
  email: string;
  password: string;
}) => api.post<AuthResponse>("/api/userRoute", { action: "register", ...data });

export const loginUser = (data: {
  email: string;
  password: string;
}) => api.post<AuthResponse>("/api/userRoute", { action: "login", ...data });

// ---------- PRODUCTS ----------
export const fetchProducts = () => api.get<Product[]>("/api/productRoute");

// ---------- CART ----------
export const addToCartApi = (itemId: string, token: string) =>
  api.post<CartResponse>(
    "/api/cartRoute",
    { action: "add", itemId },
    { headers: { token } }
  );

export const removeFromCartApi = (itemId: string, token: string) =>
  api.post<any>(
    "/api/cartRoute",
    { action: "remove", itemId },
    { headers: { token } }
  );

export const getCartApi = (token: string) =>
  api.post<CartResponse>(
    "/api/cartRoute",
    { action: "get" },
    { headers: { token } }
  );

// ---------- ORDERS ----------
export const placeOrderApi = (data: any, token: string) =>
  api.post<any>(
    "/api/orderRoute",
    { action: "place", ...data },
    { headers: { token } }
  );

export const getUserOrdersApi = (token: string) =>
  api.post<any>(
    "/api/orderRoute",
    { action: "userOrders" },
    { headers: { token } }
  );

export const getAllOrdersApi = (token: string) =>
  api.get<any>(
    "/api/orderRoute",
    { headers: { token } }
  );

export const updateOrderStatusApi = (orderId: string, status: string, token: string) =>
  api.post<any>(
    "/api/orderRoute",
    { action: "updateStatus", orderId, status },
    { headers: { token } }
  );

// ---------- REVIEWS ----------
export const fetchProductReviews = (productId: string) =>
  api.get<{ success: boolean; data: any[]; stats: { total: number; average: number; ratingCounts: Record<number, number> } }>(
    `/api/reviewRoute?productId=${productId}`
  );

export const createProductReview = (data: {
  productId: string;
  userName: string;
  userEmail?: string;
  rating: number;
  comment: string;
  image?: string;
}) => api.post<{ success: boolean; message: string; data: any }>("/api/reviewRoute", data);

export const likeProductReview = (reviewId: string, action: "like" | "unlike" = "like") =>
  api.patch<{ success: boolean; data: any }>("/api/reviewRoute", { reviewId, action });

export const deleteProductReview = (reviewId: string) =>
  api.delete<{ success: boolean; message: string }>(`/api/reviewRoute?id=${reviewId}`);

