import axios from "axios";
import { AuthResponse } from "@/types/auth";
import { Product } from "@/types/product";
import { CartResponse } from "@/types/api";
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";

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
