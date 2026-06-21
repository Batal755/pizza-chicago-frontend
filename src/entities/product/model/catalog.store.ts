"use client";

import { create } from "zustand";
import type { Product } from "./types";

// Простой кэш товаров по id.
// Наполняется виджетом меню (menu-catalog) после загрузки каталога,
// а корзина (cart-drawer / селекторы суммы) читает отсюда данные товара,
// потому что в самой корзине хранятся только id -> количество.

interface CatalogState {
  // Словарь товаров: id -> Product.
  products: Record<string, Product>;
  // Сохранить список товаров в кэш (мерж с существующими).
  setProducts: (list: Product[]) => void;
  // Получить товар по id (или undefined).
  getProduct: (id: string) => Product | undefined;
}

export const useCatalogStore = create<CatalogState>((set, get) => ({
  products: {},
  setProducts: (list) =>
    set((state) => {
      const next = { ...state.products };
      for (const p of list) {
        next[p.id] = p;
      }
      return { products: next };
    }),
  getProduct: (id) => get().products[id],
}));
