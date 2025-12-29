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
  products: any[];
  cartProducts: Record<string, number>;
  addToCart: (id: string) => void;
  removeFromCart: (id: string) => void;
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
    fetchProducts().then((res) => setProducts(res.data));
  }, []);

  // ---------- LOAD CART ----------
  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    if (savedToken) {
      setToken(savedToken);
      getCartApi(savedToken).then((res) =>
        setCartProducts(res.data.cartData ?? {})
      );
    }
  }, []);

  // ---------- CART ----------
  const addToCart = async (itemId: string) => {
    setCartProducts((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }));

    if (token) await addToCartApi(itemId, token);
  };

  const removeFromCart = async (itemId: string) => {
    setCartProducts((prev) => ({
      ...prev,
      [itemId]: Math.max((prev[itemId] || 1) - 1, 0),
    }));

    if (token) await removeFromCartApi(itemId, token);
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