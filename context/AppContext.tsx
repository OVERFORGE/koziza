"use client";
import { createContext, useContext, useEffect, useState } from "react";
import {
  fetchProducts,
  addToCartApi,
  removeFromCartApi,
  getCartApi,
} from "@/lib/api";
import { Product } from "@/types/product";
interface AppContextType {
  token: string;
  setToken: (v: string) => void;
  products: Product[];
  cartProducts: Record<string, number>;
  addToCart: (id: string, color?: string) => void;
  removeFromCart: (cartKey: string) => void;
  totalCartProducts: number;
  showLogin: boolean;
  setShowLogin: (v: boolean) => void;
}


export const AppContext = createContext<AppContextType | null>(null);

export function AppContextProvider({ children }: { children: React.ReactNode }) {
    
  const [token, setToken] = useState("");
  const [products, setProducts] = useState<Product[]>([]);
  const [cartProducts, setCartProducts] = useState<Record<string, number>>({});
  const [showLogin, setShowLogin] = useState(false);
  // ---------- PRODUCTS ----------
  useEffect(() => {
    fetchProducts()
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Failed to fetch products:", err));
  }, []);

  // ---------- LOAD CART ----------
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      getCartApi(savedToken)
        .then((res) => setCartProducts(res.data.cartData ?? {}))
        .catch((err) => {
          console.error("Failed to load cart:", err);
          // If token is invalid/expired, remove it
          if (err.response?.status === 401 || err.response?.status === 403) {
            localStorage.removeItem("token");
            setToken("");
          }
        });
    }
  }, []);

  // ---------- CART ----------
  const addToCart = async (itemId: string, color?: string) => {
    const cartKey = color ? `${itemId}:::${color}` : itemId;
    setCartProducts((prev) => ({
      ...prev,
      [cartKey]: (prev[cartKey] || 0) + 1,
    }));

    if (token) await addToCartApi(cartKey, token);
  };

  const removeFromCart = async (cartKey: string) => {
    setCartProducts((prev) => {
      const updated = { ...prev };
      if ((updated[cartKey] || 0) > 1) {
        updated[cartKey] -= 1;
      } else {
        delete updated[cartKey];
      }
      return updated;
    });

    if (token) await removeFromCartApi(cartKey, token);
  };

  const totalCartProducts = Object.values(cartProducts).reduce(
    (a, b) => a + b,
    0
  );

  return (
    <AppContext.Provider
      value={{
        token,
        setToken,
        products,
        cartProducts,
        addToCart,
        removeFromCart,
        totalCartProducts,showLogin, setShowLogin
      }}
    >
      {children}
    </AppContext.Provider>
  );
}