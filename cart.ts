import { useEffect, useState, useCallback } from "react";
import type { CartItem } from "./types";

const KEY = "cravehub_cart";
const EVT = "cravehub:cart";

function read(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

function write(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(EVT));
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setItems(read());
    setReady(true);
    const handler = () => setItems(read());
    window.addEventListener(EVT, handler);
    window.addEventListener("storage", handler);
    return () => {
      window.removeEventListener(EVT, handler);
      window.removeEventListener("storage", handler);
    };
  }, []);

  const add = useCallback((item: Omit<CartItem, "quantity">, qty = 1) => {
    const current = read();
    const existing = current.find((c) => c.food_id === item.food_id);
    let next: CartItem[];
    if (existing) {
      next = current.map((c) =>
        c.food_id === item.food_id ? { ...c, quantity: c.quantity + qty } : c,
      );
    } else {
      next = [...current, { ...item, quantity: qty }];
    }
    write(next);
  }, []);

  const remove = useCallback((food_id: string) => {
    write(read().filter((c) => c.food_id !== food_id));
  }, []);

  const update = useCallback((food_id: string, quantity: number) => {
    if (quantity <= 0) return remove(food_id);
    write(read().map((c) => (c.food_id === food_id ? { ...c, quantity } : c)));
  }, [remove]);

  const clear = useCallback(() => write([]), []);

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const count = items.reduce((s, i) => s + i.quantity, 0);

  return { items, add, remove, update, clear, subtotal, count, ready };
}
