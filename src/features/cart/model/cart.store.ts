"use client";

import { create } from "zustand";
import type { Product } from "@/entities/product";

// Корзина хранит только соответствие id товара -> количество.
// Данные товаров (название, цена, фото) берутся из кэша каталога
// (entities/product/catalog.store) при отображении и расчёте суммы.

interface CartState {
  items: Record<string, number>;
  add: (id: string) => void;
  remove: (id: string) => void;
  changeQty: (id: string, qty: number) => void;
  clear: () => void;
}

export const useCartStore = create<CartState>((set) => ({
  items: {},

  add: (id) =>
    set((state) => ({
      items: { ...state.items, [id]: (state.items[id] ?? 0) + 1 },
    })),

  remove: (id) =>
    set((state) => {
      const next = { ...state.items };
      const current = next[id] ?? 0;
      if (current <= 1) {
        delete next[id];
      } else {
        next[id] = current - 1;
      }
      return { items: next };
    }),

  changeQty: (id, qty) =>
    set((state) => {
      const next = { ...state.items };
      if (qty <= 0) {
        delete next[id];
      } else {
        next[id] = qty;
      }
      return { items: next };
    }),

  clear: () => set({ items: {} }),
}));

// Селектор: общее количество позиций (сумма всех количеств).
export function selectCount(state: CartState): number {
  return Object.values(state.items).reduce((sum, qty) => sum + qty, 0);
}

// Селектор-фабрика: итоговая сумма по корзине на основе переданного
// словаря товаров (id -> Product). Товары без данных пропускаются.
export function selectTotalByProducts(
  items: Record<string, number>,
  products: Record<string, Product>,
): number {
  let total = 0;
  for (const [id, qty] of Object.entries(items)) {
    const product = products[id];
    if (product) {
      total += product.price * qty;
    }
  }
  return total;
}
