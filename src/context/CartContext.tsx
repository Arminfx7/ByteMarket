"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { CartItem } from "@/models/cart-item.model";
import type { Product } from "@/models/product.model";

interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  total: number;
  addProduct: (product: Product) => void;
  increaseQuantity: (productId: number) => void;
  decreaseQuantity: (productId: number) => void;
  removeProduct: (productId: number) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem("bytemarket-cart");
    if (saved) { try { setItems(JSON.parse(saved) as CartItem[]); } catch { window.localStorage.removeItem("bytemarket-cart"); } }
    setHydrated(true);
  }, []);
  useEffect(() => { if (hydrated) window.localStorage.setItem("bytemarket-cart", JSON.stringify(items)); }, [items, hydrated]);

  const value = useMemo<CartContextValue>(() => ({
    items,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    total: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    addProduct: (product) => setItems((current) => { const existing = current.find((item) => item.product.id === product.id); return existing ? current.map((item) => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item) : [...current, { product, quantity: 1 }]; }),
    increaseQuantity: (id) => setItems((current) => current.map((item) => item.product.id === id ? { ...item, quantity: item.quantity + 1 } : item)),
    decreaseQuantity: (id) => setItems((current) => current.flatMap((item) => item.product.id === id ? (item.quantity > 1 ? [{ ...item, quantity: item.quantity - 1 }] : []) : [item])),
    removeProduct: (id) => setItems((current) => current.filter((item) => item.product.id !== id)),
    clearCart: () => setItems([])
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe utilizarse dentro de CartProvider");
  return context;
}
